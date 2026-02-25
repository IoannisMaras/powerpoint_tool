import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Loader2, Trash2, WandSparkles, StickyNote, Plus } from 'lucide-angular';
import { SlideRendererComponent } from './slide-renderer';
import { EditableSlideWrapperComponent } from './editable-slide-wrapper';
import { AssetEditorDrawerComponent } from './asset-editor-drawer';
import { SlidePromptComponent } from './slide-prompt';
import { Store } from '@ngrx/store';
import { updateSlideImage, updateSlideIcon } from '../../../store/actions/presentation.actions';

@Component({
  selector: 'app-slide-content',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    SlideRendererComponent,
    EditableSlideWrapperComponent,
    AssetEditorDrawerComponent,
    SlidePromptComponent
  ],
  template: `
    <div
      [id]="'slide-' + slide.index"
      class="w-full max-w-[1280px] group relative mb-12"
    >
      <!-- Loading Overlay (Streaming) -->
      <div *ngIf="isStreaming" class="absolute top-4 right-4 z-30">
        <lucide-icon name="loader-2" class="animate-spin text-blue-600" [size]="24"></lucide-icon>
      </div>

      <!-- Slide Controls (Desktop) -->
      <div class="absolute -right-16 top-0 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-opacity z-20">
        <button
          (click)="onDelete.emit()"
          class="p-2 bg-white rounded-lg shadow-md border hover:border-red-500 hover:text-red-500 transition-all text-gray-400"
          title="Delete slide"
        >
          <lucide-icon name="trash-2" [size]="20"></lucide-icon>
        </button>
        
        <!-- AI Wand Component -->
        <app-slide-prompt [slideId]="slide.id" [slideIndex]="slide.index"></app-slide-prompt>

        <button *ngIf="slide.speaker_note"
          class="p-2 bg-white rounded-lg shadow-md border hover:border-yellow-500 hover:text-yellow-500 transition-all text-gray-400"
          title="Speaker notes"
        >
          <lucide-icon name="sticky-note" [size]="20"></lucide-icon>
        </button>
      </div>

      <!-- Main Slide with Editable Wrapper -->
      <app-editable-slide-wrapper 
        [slideIndex]="slide.index" 
        [slideData]="slide.content"
        (onAssetEdit)="handleAssetEdit($event)"
      >
        <app-slide-renderer [slide]="slide"></app-slide-renderer>
      </app-editable-slide-wrapper>

      <!-- Asset Editor Drawer -->
      <app-asset-editor-drawer
        [isOpen]="isDrawerOpen()"
        [type]="drawerType()"
        [initialPrompt]="drawerPrompt()"
        (onClose)="isDrawerOpen.set(false)"
        (onSelect)="handleAssetSelect($event)"
      ></app-asset-editor-drawer>

      <!-- Add New Slide Below -->
      <div class="mt-6 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          class="w-20 h-10 bg-white border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-all shadow-sm"
        >
          <lucide-icon name="plus" [size]="20"></lucide-icon>
        </button>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
  `]
})
export class SlideContentComponent {
  @Input() slide: any;
  @Input() index: number = 0;
  @Input() isStreaming: boolean = false;
  @Output() onDelete = new EventEmitter<void>();

  private store = inject(Store);

  isDrawerOpen = signal(false);
  drawerType = signal<'image' | 'icon'>('image');
  drawerPrompt = signal('');
  activeDataPath = '';

  handleAssetEdit(event: { type: 'image' | 'icon', dataPath: string, currentUrl: string, prompt?: string }) {
    this.drawerType.set(event.type);
    this.drawerPrompt.set(event.prompt || '');
    this.activeDataPath = event.dataPath;
    this.isDrawerOpen.set(true);
  }

  handleAssetSelect(event: { url: string, prompt?: string }) {
    if (this.drawerType() === 'image') {
      this.store.dispatch(updateSlideImage({
        slideIndex: this.slide.index,
        dataPath: this.activeDataPath,
        imageUrl: event.url,
        prompt: event.prompt
      }));
    } else {
      this.store.dispatch(updateSlideIcon({
        slideIndex: this.slide.index,
        dataPath: this.activeDataPath,
        iconUrl: event.url,
        query: event.prompt
      }));
    }
    this.isDrawerOpen.set(false);
  }
}
