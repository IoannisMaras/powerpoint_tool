import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Plus, Trash2 } from 'lucide-angular';
import { MarkdownRendererComponent } from '../../../components/markdown-renderer/markdown-renderer';

@Component({
  selector: 'app-outline-content',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, MarkdownRendererComponent],
  template: `
    <div class="flex flex-col gap-2 py-6 px-4 max-w-4xl mx-auto font-instrument_sans">
      <!-- Loading skeletons -->
      <div *ngIf="isLoading && (!outlines || outlines.length === 0)" class="space-y-4">
        <div *ngFor="let i of [1,2,3,4,5,6]" class="animate-pulse">
            <div class="flex items-start space-x-3 p-4 border rounded-lg bg-white">
                <div class="w-10 h-10 bg-gray-200 rounded-[8px] flex-shrink-0"></div>
                <div class="flex-1 space-y-2">
                    <div class="h-5 bg-gray-200 rounded w-3/4"></div>
                    <div class="space-y-1">
                        <div class="h-4 bg-gray-100 rounded w-full"></div>
                        <div class="h-4 bg-gray-100 rounded w-5/6"></div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <div
          *ngFor="let slide of outlines; let i = index"
          class="group relative flex items-start gap-2 md:gap-4 p-2 sm:pr-4 border border-black/10 bg-purple-100/10 rounded-[8px] transition-all hover:bg-purple-100/20"
          [class.ring-2]="activeSlideIndex === i"
          [class.ring-blue-500/30]="activeSlideIndex === i"
          [id]="'outline-item-' + (i + 1)"
        >
          <!-- Drag Handle -->
          <div class="min-w-8 sm:min-w-10 w-10 sm:w-14 h-10 sm:h-14 bg-blue-400/10 rounded-[8px] flex items-center justify-center relative cursor-grab">
            <div class="grid grid-cols-2 gap-[2px]">
              <div class="w-[3px] h-[3px] bg-black/80 rounded-full"></div>
              <div class="w-[3px] h-[3px] bg-black/80 rounded-full"></div>
              <div class="w-[3px] h-[3px] bg-black/80 rounded-full"></div>
              <div class="w-[3px] h-[3px] bg-black/80 rounded-full"></div>
            </div>
            <span class="text-black/80 text-md sm:text-lg font-medium ml-1">{{ i + 1 }}</span>
          </div>

          <!-- Content Editor -->
          <div class="flex-grow min-h-[40px] pt-1">
            <app-markdown-renderer 
              *ngIf="isStreaming && activeSlideIndex === i"
              [content]="slide.content"
            ></app-markdown-renderer>
            
            <textarea
              *ngIf="!isStreaming || activeSlideIndex !== i"
              [value]="slide.content"
              (input)="onContentChange(i, $event)"
              class="w-full bg-transparent border-none focus:ring-0 text-gray-800 font-normal text-sm sm:text-base outline-none resize-none min-h-[40px] leading-relaxed p-0"
              rows="1"
              placeholder="Enter slide content..."
              [disabled]="isStreaming"
            ></textarea>
          </div>

          <!-- Actions -->
          <div class="flex gap-1 items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              *ngIf="!isStreaming"
              (click)="onDeleteSlide(i)"
              class="p-1.5 sm:p-2 bg-gray-200/50 hover:bg-red-100 hover:text-red-600 rounded-lg transition-colors text-black/70"
              title="Delete Slide"
            >
              <lucide-icon name="trash-2" [size]="18"></lucide-icon>
            </button>
          </div>

          <!-- Streaming Indicator -->
          <div *ngIf="isStreaming && activeSlideIndex === i" class="absolute -left-1 top-2 bottom-2 w-1 bg-blue-500 rounded-full"></div>
        </div>

        <!-- Add Slide Button -->
        <button
          *ngIf="!isLoading && !isStreaming"
          (click)="onAddSlide.emit()"
          class="w-full my-4 flex items-center justify-center gap-2 py-3 border border-blue-200 bg-white rounded-lg text-blue-600 hover:bg-blue-50 transition-all font-medium border-dashed"
        >
          <lucide-icon name="plus" [size]="18"></lucide-icon>
          <span>Add Slide</span>
        </button>
      </div>

      <!-- Empty State -->
      <div *ngIf="!isLoading && !isStreaming && (!outlines || outlines.length === 0)" 
           class="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-200">
        <lucide-icon name="file-text" class="w-12 h-12 text-gray-400 mx-auto mb-4"></lucide-icon>
        <p class="text-gray-600 mb-4">No outlines available</p>
        <button
          (click)="onAddSlide.emit()"
          class="px-6 py-2 border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
        >
          + Add First Slide
        </button>
      </div>
    </div>
  `,
  styles: [`
    textarea:focus {
      outline: none;
    }
  `]
})
export class OutlineContentComponent {
  @Input() outlines: { content: string }[] = [];
  @Input() isLoading: boolean = false;
  @Input() isStreaming: boolean = false;
  @Input() activeSlideIndex: number | null = null;
  @Input() highestActiveIndex: number = -1;

  @Output() onAddSlide = new EventEmitter<void>();
  @Output() onOutlinesChange = new EventEmitter<{ content: string }[]>();

  onContentChange(index: number, event: any) {
    const newContent = event.target.value;
    const updated = [...this.outlines];
    updated[index] = { ...updated[index], content: newContent };
    this.onOutlinesChange.emit(updated);

    // Auto-resize textarea
    event.target.style.height = 'auto';
    event.target.style.height = event.target.scrollHeight + 'px';
  }

  onDeleteSlide(index: number) {
    const updated = this.outlines.filter((_, i) => i !== index);
    this.onOutlinesChange.emit(updated);
  }
}
