import { Component, Input, Output, EventEmitter, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Layout, Loader2, Sparkles } from 'lucide-angular';
import { SlideRendererComponent } from './slide-renderer';

@Component({
  selector: 'app-side-panel',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, SlideRendererComponent],
  template: `
    <aside
      class="bg-[#F9FAFB] border-r border-gray-200 w-[240px] flex flex-col h-full transition-all duration-300 relative z-30"
      [class.max-md:-translate-x-full]="!isMobileOpen"
      [class.max-md:fixed]="true"
      [class.max-md:z-40]="true"
    >
      <!-- Header / Status -->
      <div class="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-white">
        <span class="text-xs font-bold text-gray-500 uppercase tracking-widest">Slides</span>
        <div *ngIf="isStreaming" class="flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-600 rounded-full animate-pulse">
           <lucide-icon name="sparkles" [size]="12"></lucide-icon>
           <span class="text-[10px] font-bold uppercase">Streaming</span>
        </div>
      </div>

      <div class="flex-grow overflow-y-auto custom_scrollbar py-4 px-3 flex flex-col gap-5">
        
        <!-- Only show skeleton placeholders if there are NO slides yet -->
        <div *ngIf="loading && slides.length === 0" class="flex flex-col gap-5">
          <div *ngFor="let i of [1,2,3,4,5]" class="aspect-video bg-gray-100 animate-pulse rounded-xl border border-gray-200"></div>
        </div>

        <div
          *ngFor="let slide of slides; let i = index"
          (click)="onSlideClick.emit(i)"
          class="group cursor-pointer relative"
        >
          <div class="flex items-center gap-2 mb-1.5 px-1 justify-between">
            <span class="text-[10px] font-extrabold text-gray-400 uppercase tracking-tighter">{{ i + 1 }}</span>
            <span class="text-[9px] font-medium text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity truncate max-w-[120px]">
              {{ slide.layout }}
            </span>
          </div>
          
          <div
            class="aspect-video bg-white border border-gray-200 rounded-lg overflow-hidden transition-all duration-300 shadow-sm relative group"
            [class.border-blue-500]="selectedSlide === i"
            [class.ring-2]="selectedSlide === i"
            [class.ring-blue-100]="selectedSlide === i"
            [class.hover:border-blue-400]="selectedSlide !== i"
          >
            <!-- Real Slide Preview (Scaled) -->
            <div class="absolute inset-0 bg-white overflow-hidden pointer-events-none">
              <div 
                class="w-[1280px] h-[720px] origin-top-left" 
                style="transform: scale(0.165);"
              >
                 <app-slide-renderer [slide]="slide"></app-slide-renderer>
              </div>
            </div>

            <!-- Overlay for selection and hover -->
            <div 
              class="absolute inset-0 transition-colors pointer-events-none"
              [class.bg-blue-600/5]="selectedSlide === i"
              [class.group-hover:bg-black/5]="selectedSlide !== i"
            ></div>
            
            <!-- Streaming indicator on individual slide -->
            <div *ngIf="isStreaming && i === slides.length - 1" class="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center z-10">
              <div class="p-2 bg-white rounded-full shadow-lg">
                <lucide-icon name="loader-2" class="animate-spin text-blue-600" [size]="16"></lucide-icon>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    :host {
      display: block;
      height: 100%;
    }
    .custom_scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    .custom_scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom_scrollbar::-webkit-scrollbar-thumb {
      background: #E5E7EB;
      border-radius: 10px;
    }
  `]
})
export class SidePanelComponent {
  @Input() slides: any[] = [];
  @Input() selectedSlide: number = 0;
  @Input() loading: boolean = false;
  @Input() isStreaming: boolean = false;
  @Input() isMobileOpen: boolean = false;
  @Output() onSlideClick = new EventEmitter<number>();
}
