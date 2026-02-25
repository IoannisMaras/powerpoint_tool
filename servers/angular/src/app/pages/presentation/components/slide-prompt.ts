import { Component, Input, Output, EventEmitter, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, WandSparkles, SendHorizontal, Loader2, X } from 'lucide-angular';
import { FormsModule } from '@angular/forms';
import { PresentationGenerationApi } from '../../../services/presentation-generation-api.service';
import { Store } from '@ngrx/store';
import { updateSlide } from '../../../store/actions/presentation.actions';

@Component({
    selector: 'app-slide-prompt',
    standalone: true,
    imports: [CommonModule, LucideAngularModule, FormsModule],
    template: `
    <div class="relative inline-block">
      <!-- Trigger Button -->
      <button 
        (click)="toggleOpen()"
        class="p-2 transition-all duration-300 rounded-lg shadow-md hover:shadow-lg bg-blue-600 hover:bg-blue-700 text-white"
        title="Update slide with AI prompt"
      >
        <lucide-icon name="wand-sparkles" [size]="20"></lucide-icon>
      </button>

      <!-- Popover Menu -->
      <div 
        *ngIf="isOpen()" 
        class="absolute left-0 top-full mt-2 z-50 w-[350px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 transform origin-top-left transition-all duration-200"
      >
        <div class="flex items-center justify-between mb-3 px-1">
          <span class="text-xs font-bold text-gray-400 uppercase tracking-widest">AI Slide Editor</span>
          <button (click)="toggleOpen()" class="text-gray-400 hover:text-gray-600">
            <lucide-icon name="x" [size]="14"></lucide-icon>
          </button>
        </div>

        <form (submit)="handleSubmit($event)" class="space-y-4">
          <div class="relative">
            <textarea 
              [(ngModel)]="prompt"
              name="prompt"
              placeholder="E.g. 'Add a list of competitors', 'Summarize this in 3 bullets', 'Change layout to split view'..."
              class="w-full h-32 p-4 text-sm bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none hide-scrollbar"
              [disabled]="isUpdating()"
              (keydown.enter)="onEnter($event)"
            ></textarea>
          </div>

          <div class="flex justify-end pt-1">
            <button 
              type="submit"
              [disabled]="isUpdating() || !prompt.trim()"
              class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-md active:scale-95"
            >
              <lucide-icon *ngIf="isUpdating()" name="loader-2" class="animate-spin" [size]="16"></lucide-icon>
              <lucide-icon *ngIf="!isUpdating()" name="send-horizontal" [size]="16"></lucide-icon>
              {{ isUpdating() ? 'Updating...' : 'Update Slide' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .hide-scrollbar::-webkit-scrollbar { display: none; }
  `]
})
export class SlidePromptComponent {
    @Input() slideId!: string;
    @Input() slideIndex!: number;

    private api = inject(PresentationGenerationApi);
    private store = inject(Store);

    isOpen = signal(false);
    isUpdating = signal(false);
    prompt = '';

    toggleOpen() {
        this.isOpen.set(!this.isOpen());
        if (this.isOpen()) {
            this.prompt = '';
        }
    }

    onEnter(event: any) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.handleSubmit();
        }
    }

    async handleSubmit(event?: Event) {
        if (event) event.preventDefault();
        if (!this.prompt.trim() || this.isUpdating()) return;

        this.isUpdating.set(true);
        try {
            const updatedSlide = await this.api.editSlide(this.slideId, this.prompt);
            if (updatedSlide) {
                this.store.dispatch(updateSlide({ index: this.slideIndex, slide: updatedSlide }));
                this.isOpen.set(false);
            }
        } catch (e) {
            console.error('Slide update failed:', e);
            alert('Failed to update slide. Please try again.');
        } finally {
            this.isUpdating.set(false);
        }
    }
}
