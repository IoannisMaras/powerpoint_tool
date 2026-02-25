import { Component, Input, inject, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../../../services/layout.service';

@Component({
  selector: 'app-slide-renderer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full aspect-video bg-white shadow-xl rounded-sm overflow-hidden relative font-sans border border-gray-100">
      <ng-container *ngIf="layoutComponent; else fallback">
        <ng-container *ngComponentOutlet="layoutComponent; inputs: { data: slide.content }"></ng-container>
      </ng-container>

      <ng-template #fallback>
        <div class="h-full w-full p-12 flex flex-col justify-center items-center text-center" 
             [style.backgroundColor]="'var(--background-color, #ffffff)'" 
             [style.color]="'var(--background-text, #111827)'">
          <h2 class="text-4xl font-bold mb-4">{{ slide.content?.title || slide.content?.heading || 'Untitled Slide' }}</h2>
          <p class="text-xl text-gray-500 max-w-2xl">{{ slide.content?.paragraph || slide.content?.description || 'No content available for this layout yet.' }}</p>
          <div class="mt-8 px-4 py-2 bg-gray-100 rounded text-xs font-mono text-gray-400">
            Layout: {{ slide.layout }}
          </div>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
  `]
})
export class SlideRendererComponent {
  @Input() slide: any;

  private layoutService = inject(LayoutService);

  get layoutComponent(): Type<any> | null {
    return this.layoutService.getComponent(this.slide.layout);
  }
}
