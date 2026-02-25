import { Component, OnInit, inject, signal, computed, OnDestroy, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { ActivatedRoute, Router } from '@angular/router';
import { LucideAngularModule, AlertCircle, Loader2 } from 'lucide-angular';
import { PresentationHeaderComponent } from './components/presentation-header';
import { SidePanelComponent } from './components/side-panel';
import { SlideContentComponent } from './components/slide-content';
import { PresentationStreamingService } from '../../services/presentation-streaming.service';
import { PresentationDataService } from '../../services/presentation-data.service';
import { PresentationGenerationApi } from '../../services/presentation-generation-api.service';
import * as PresentationActions from '../../store/actions/presentation.actions';

@Component({
  selector: 'app-presentation-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    PresentationHeaderComponent,
    SidePanelComponent,
    SlideContentComponent,
  ],
  template: `
    <div class="h-screen flex flex-col font-instrument_sans bg-[#c8c7c9]">
      <app-presentation-header
        [presentationName]="presentationData()?.name"
        [presentationId]="presentationId()!"
      ></app-presentation-header>

      <div class="flex flex-1 relative overflow-hidden">
        <!-- Error State -->
        <div *ngIf="error()" class="absolute inset-0 z-50 flex items-center justify-center bg-gray-50/90 backdrop-blur-sm">
          <div class="bg-white p-12 rounded-3xl shadow-2xl border border-red-100 flex flex-col items-center text-center max-w-md">
            <lucide-icon name="alert-circle" class="text-red-500 mb-6" [size]="64"></lucide-icon>
            <h2 class="text-2xl font-bold text-gray-900 mb-3">Something went wrong</h2>
            <p class="text-gray-500 mb-8">We couldn't load your presentation. Please try refreshing the page.</p>
            <button
              (click)="retry()"
              class="px-10 py-3 bg-[#5146E5] text-white rounded-full font-bold shadow-lg hover:bg-[#5146E5]/90 transition-all active:scale-95"
            >
              Retry Loading
            </button>
          </div>
        </div>

        <app-side-panel
          [slides]="presentationData()?.slides || []"
          [selectedSlide]="selectedSlide()"
          [loading]="loading()"
          [isStreaming]="isStreaming()"
          (onSlideClick)="scrollToSlide($event)"
        ></app-side-panel>

        <main class="flex-1 overflow-y-auto custom_scrollbar bg-[#c8c7c9]" id="slides-viewport">
          <div class="max-w-[1280px] mx-auto px-6 py-10 flex flex-col items-center">
            
            <!-- Loading/Empty State (Only if no slides yet) -->
            <div *ngIf="loading() && !presentationData()?.slides?.length" class="w-full flex flex-col gap-12">
              <div *ngFor="let i of [1,2]" class="w-full aspect-video bg-white/30 animate-pulse rounded-2xl border border-white/10 shadow-inner"></div>
            </div>

            <!-- Slides List -->
            <app-slide-content
              *ngFor="let slide of presentationData()?.slides; let i = index"
              [slide]="slide"
              [index]="i"
              [isStreaming]="isStreaming() && i === (presentationData()?.slides?.length || 0) - 1"
              (onDelete)="handleDeleteSlide(i)"
            ></app-slide-content>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
    }
  `]
})
export class PresentationPage implements OnInit, OnDestroy {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private streamingService = inject(PresentationStreamingService);
  private dataService = inject(PresentationDataService);
  private api = inject(PresentationGenerationApi);

  // State
  presentationId = signal<string | null>(null);
  selectedSlide = signal(0);
  loading = signal(true);
  error = signal(false);

  // Selectors
  presentationData = this.store.selectSignal((state: any) => state.presentationGeneration.presentationData);
  isStreaming = this.store.selectSignal((state: any) => state.presentationGeneration.isStreaming);

  private autoSaveTimer: any;

  constructor() {
    // Effect to scroll to last slide during streaming
    effect(() => {
      const isStr = this.isStreaming();
      const slides = this.presentationData()?.slides;
      if (isStr && slides && slides.length > 0) {
        setTimeout(() => this.scrollToSlide(slides.length - 1), 100);
      }
    });

    // Auto-save effect
    effect(() => {
      const data = this.presentationData();
      const id = this.presentationId();
      if (!data || !id || this.isStreaming()) return;

      // Debounce the save
      if (this.autoSaveTimer) clearTimeout(this.autoSaveTimer);

      this.autoSaveTimer = setTimeout(() => {
        this.savePresentation(data);
      }, 2000); // 2 second debounce
    });
  }

  private async savePresentation(data: any) {
    const id = this.presentationId();
    if (!id) return;

    try {
      await this.api.updatePresentationContent({
        id: id,
        slides: data.slides
      });
      console.log('Presentation auto-saved');
    } catch (error: any) {
      console.error('Auto-save failed:', error);
    }
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const id = params['id'];
      const stream = params['stream'] === 'true';

      if (!id) {
        this.router.navigate(['/upload']);
        return;
      }

      this.presentationId.set(id);
      this.store.dispatch(PresentationActions.setPresentationId({ id }));

      if (stream) {
        this.startStream(id);
      } else {
        this.loadData(id);
      }
    });
  }

  ngOnDestroy() {
    this.streamingService.stopStreaming();
  }

  private startStream(id: string) {
    this.loading.set(true);
    this.streamingService.startStreaming(
      id,
      () => {
        this.loading.set(false);
        // Success
      },
      (err) => {
        this.error.set(true);
        this.loading.set(false);
      }
    );
  }

  private async loadData(id: string) {
    this.loading.set(true);
    try {
      await this.dataService.fetchPresentation(id);
      this.loading.set(false);
    } catch {
      this.error.set(true);
      this.loading.set(false);
    }
  }

  retry() {
    this.error.set(false);
    const id = this.presentationId();
    if (id) this.loadData(id);
  }

  scrollToSlide(index: number) {
    this.selectedSlide.set(index);
    const element = document.getElementById(`slide-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  handleDeleteSlide(index: number) {
    const id = this.presentationId();
    if (id) {
      this.dataService.deleteSlide(id, index);
    }
  }
}
