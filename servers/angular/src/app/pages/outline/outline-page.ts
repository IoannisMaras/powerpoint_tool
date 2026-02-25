import { Component, OnInit, inject, signal, computed, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { HeaderComponent } from '../../components/header/header';
import { OverlayLoaderComponent } from '../../components/overlay-loader/overlay-loader';
import { OutlineContentComponent } from './components/outline-content';
import { TemplateSelectionComponent } from './components/template-selection';
import { GenerateButtonComponent } from './components/generate-button';
import { EmptyStateComponent } from './components/empty-state';
import { OutlineStreamingService } from '../../services/outline-streaming.service';
import { PresentationGenerationApi } from '../../services/presentation-generation-api.service';
import { TemplateLayoutsWithSettings } from '../../presentation-templates';
import * as PresentationActions from '../../store/actions/presentation.actions';

@Component({
  selector: 'app-outline-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    HeaderComponent,
    OverlayLoaderComponent,
    OutlineContentComponent,
    TemplateSelectionComponent,
    GenerateButtonComponent,
    EmptyStateComponent,
  ],
  template: `
    <div class="min-h-screen bg-white font-instrument_sans">
      <app-overlay-loader
        [show]="loadingState().isLoading"
        [text]="loadingState().message"
        [showProgress]="loadingState().showProgress"
        [duration]="loadingState().duration"
      ></app-overlay-loader>

      <app-header></app-header>

      <div *ngIf="!presentationId()" class="h-full">
        <app-empty-state></app-empty-state>
      </div>

      <div *ngIf="presentationId()" class="h-[calc(100vh-72px)] flex flex-col">
        <div class="max-w-[1200px] mx-auto h-full flex flex-col w-full">
          <div class="flex-grow overflow-y-hidden w-full">
            <div class="h-full flex flex-col">
              <!-- Tabs Header -->
              <div class="grid w-[50%] mx-auto my-4 grid-cols-2 bg-gray-100/50 p-1 rounded-lg">
                <button
                  (click)="activeTab.set('outline')"
                  class="px-3 py-1.5 text-sm font-medium transition-all rounded-md"
                  [class.bg-white]="activeTab() === 'outline'"
                  [class.shadow-sm]="activeTab() === 'outline'"
                  [class.text-gray-900]="activeTab() === 'outline'"
                  [class.text-gray-500]="activeTab() !== 'outline'"
                >
                  Outline & Content
                </button>
                <button
                  (click)="activeTab.set('layouts')"
                  class="px-3 py-1.5 text-sm font-medium transition-all rounded-md"
                  [class.bg-white]="activeTab() === 'layouts'"
                  [class.shadow-sm]="activeTab() === 'layouts'"
                  [class.text-gray-900]="activeTab() === 'layouts'"
                  [class.text-gray-500]="activeTab() !== 'layouts'"
                >
                  Select Template
                </button>
              </div>

              <!-- Tabs Content -->
              <div class="flex-grow w-full mx-auto">
                <div 
                  [hidden]="activeTab() !== 'outline'"
                  class="h-[calc(100vh-16rem)] overflow-y-auto custom_scrollbar"
                >
                  <app-outline-content
                    [outlines]="outlinesState() || []"
                    [isLoading]="streamState().isLoading"
                    [isStreaming]="streamState().isStreaming"
                    [activeSlideIndex]="streamState().activeSlideIndex"
                    [highestActiveIndex]="streamState().highestActiveIndex"
                    (onAddSlide)="handleAddSlide()"
                    (onOutlinesChange)="onOutlinesChange($event)"
                  ></app-outline-content>
                </div>

                <div 
                  [hidden]="activeTab() !== 'layouts'"
                  class="h-[calc(100vh-16rem)] overflow-y-auto custom_scrollbar"
                >
                  <app-template-selection
                    [selectedTemplate]="selectedTemplate()"
                    (onSelectTemplate)="selectedTemplate.set($event)"
                  ></app-template-selection>
                </div>
              </div>
            </div>
          </div>

          <!-- Sticky Footer -->
          <div class="py-4 border-t border-gray-200">
            <div class="max-w-[1200px] mx-auto">
              <app-generate-button
                [outlineCount]="outlinesState()?.length || 0"
                [disabled]="!selectedTemplate()"
                [isGenerating]="loadingState().isLoading"
                (onSubmit)="handleSubmit()"
              ></app-generate-button>
            </div>
          </div>
        </div>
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
export class OutlinePage implements OnInit, OnDestroy {
  private store = inject(Store);
  private router = inject(Router);
  private streamingService = inject(OutlineStreamingService);
  private pptApi = inject(PresentationGenerationApi);

  // State
  activeTab = signal<'outline' | 'layouts'>('outline');
  selectedTemplate = signal<TemplateLayoutsWithSettings | null>(null);
  loadingState = signal({
    isLoading: false,
    message: '',
    showProgress: false,
    duration: 0
  });

  // Selectors
  presentationId = this.store.selectSignal((state: any) => state.presentationGeneration.presentation_id);
  outlinesState = this.store.selectSignal((state: any) => state.presentationGeneration.outlines);
  streamState = this.streamingService.streamState;

  ngOnInit() {
    const id = this.presentationId();
    if (id && (!this.outlinesState() || this.outlinesState().length === 0)) {
      this.streamingService.startStreaming(id);
    } else if (!id) {
      this.router.navigate(['/upload']);
    }
  }

  ngOnDestroy() {
    this.streamingService.stopStreaming();
  }

  onOutlinesChange(newOutlines: { content: string }[]) {
    this.store.dispatch(PresentationActions.setOutlines({ outlines: newOutlines }));
  }

  handleAddSlide() {
    const current = this.outlinesState() || [];
    const updated = [...current, { content: 'New Slide Title' }];
    this.store.dispatch(PresentationActions.setOutlines({ outlines: updated }));
  }

  async handleSubmit() {
    const template = this.selectedTemplate();
    const id = this.presentationId();
    const outlines = this.outlinesState();

    if (!template) {
      this.activeTab.set('layouts');
      return;
    }

    if (!outlines || outlines.length === 0) {
      alert('Please wait for outlines to load');
      return;
    }

    this.loadingState.set({
      isLoading: true,
      message: 'Generating presentation data...',
      showProgress: true,
      duration: 30
    });

    try {
      // Format layout for API
      const layout = {
        name: template.id,
        ordered: false,
        slides: template.layouts.map(l => ({
          id: l.layoutId,
          name: l.layoutName,
          description: l.layoutDescription,
          templateID: template.id,
          templateName: template.name,
          json_schema: l.schemaJSON || {}
        }))
      };

      await this.pptApi.presentationPrepare({
        presentation_id: id,
        outlines: outlines.map((o: any) => ({ content: o.content })),
        layout: layout
      });

      this.store.dispatch(PresentationActions.clearPresentationData());
      this.router.navigate(['/presentation'], {
        queryParams: { id: id, stream: 'true', type: 'standard' }
      });

    } catch (error) {
      console.error('Generation failed:', error);
      alert('Failed to generate presentation');
    } finally {
      this.loadingState.set({
        isLoading: false,
        message: '',
        showProgress: false,
        duration: 0
      });
    }
  }
}
