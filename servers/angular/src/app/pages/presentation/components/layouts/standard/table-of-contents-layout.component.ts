import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-standard-table-of-contents-layout',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden" 
         [style.fontFamily]="'var(--heading-font-family, Playfair Display)'" 
         [style.backgroundColor]="'var(--background-color, #FFFFFF)'">
      <div class="px-12 pt-6 pb-2">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-6">
            <div class="flex items-center gap-1">
              <img *ngIf="data?._logo_url__" [src]="data._logo_url__" alt="logo" class="w-6 h-6" />
              <span *ngIf="data?.__companyName__" 
                    class="text-[18px] font-semibold" 
                    [style.color]="'var(--background-text, #111827)'">
                {{ data.__companyName__ || "Pitchdeck" }}
              </span>
            </div>
            <div class="h-[2px] w-[220px]" [style.backgroundColor]="'var(--background-text, #111827)'"></div>
          </div>
        </div>
      </div>

      <div class="px-12">
        <h1 class="text-[64px] leading-[1.05] tracking-tight font-semibold mt-2" 
            [style.color]="'var(--background-text, #111827)'">
          {{ data?.title }}
        </h1>
        <p *ngIf="data?.description" 
           class="mt-5 text-[16px] leading-[1.6] max-w-[1020px]" 
           [style.color]="'var(--background-text, #6B7280)'">
          {{ data?.description }}
        </p>
      </div>

      <div class="px-10 mt-10">
        <div class="grid grid-cols-2 gap-4">
          <div *ngFor="let item of data?.items; let idx = index" 
               class="rounded-sm border shadow-[0_8px_24px_rgba(0,0,0,0.06)] px-4 py-3 flex items-center gap-4" 
               [style.backgroundColor]="'var(--card-color, #FFFFFF)'" 
               [style.borderColor]="'var(--stroke, #E5E7EB)'">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-[16px] font-semibold" 
                 [style.border]="'2px solid var(--primary-color, #1B8C2D)'" 
                 [style.color]="'var(--background-text, #111827)'">
              {{ idx + 1 }}
            </div>
            <div class="flex-1 min-w-0">
              <div class="text-[18px] leading-tight font-semibold truncate" 
                   [style.color]="'var(--background-text, #111827)'">
                {{ item.title }}
              </div>
            </div>
          </div>
        </div>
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
export class TableOfContentsLayoutComponent {
    @Input() data: any;
}
