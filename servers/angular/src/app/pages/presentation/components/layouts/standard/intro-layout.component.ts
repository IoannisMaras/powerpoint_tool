import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-standard-intro-layout',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden" 
         [style.fontFamily]="'var(--heading-font-family, Playfair Display)'" 
         [style.backgroundColor]="'var(--background-color, #FFFFFF)'">
      
      <div class="w-full flex items-center justify-between px-10 pt-6">
        <div *ngIf="data?.__companyName__ || data?._logo_url__" class="flex items-center gap-4">
          <div class="flex items-center gap-1">
            <img *ngIf="data?._logo_url__" [src]="data._logo_url__" alt="logo" class="w-6 h-6" />
            <span *ngIf="data?.__companyName__" 
                  class="text-[18px] font-semibold" 
                  [style.color]="'var(--background-text, #111827)'">
              {{ data.__companyName__ || "Pitchdeck" }}
            </span>
          </div>
          <svg class="w-[220px] h-[2px]" viewBox="0 0 220 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="220" height="2" [style.fill]="'var(--background-text, #111827)'"></rect>
          </svg>
        </div>
      </div>

      <div class="grid grid-cols-2 h-[calc(100%-64px)]">
        <div class="relative h-full overflow-hidden" [style.backgroundColor]="'var(--background-text, #E5E7EB)'">
          <img *ngIf="data?.media?.type === 'image'"
               [src]="data?.media?.image?.__image_url__ || ''"
               [alt]="data?.media?.image?.__image_prompt__ || 'left media'"
               class="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div class="h-full" [style.backgroundColor]="'var(--card-color, #FFFFFF)'">
          <div class="px-14 pt-16 max-w-[640px]">
            <h1 class="text-[64px] leading-[1.06] font-semibold" [style.color]="'var(--background-text, #111827)'">
              {{ titleFirst }}
              <br />
              {{ titleSecond }}
            </h1>

            <p class="mt-8 text-[16px] leading-[28px]" [style.color]="'var(--background-text, #6B7280)'">
              {{ data?.paragraph || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." }}
            </p>

            <div *ngIf="data?.introCard?.enabled" 
                 class="mt-10 inline-flex items-center gap-4 border px-5 py-3 shadow-[0_10px_24px_rgba(0,0,0,0.08)] min-w-[400px]" 
                 [style.backgroundColor]="'var(--card-color, #FFFFFF)'" 
                 [style.borderColor]="'var(--stroke, #E5E7EB)'">
              <div class="w-16 h-16 rounded-full flex items-center justify-center" 
                   [style.backgroundColor]="'var(--primary-color, #1B8C2D)'">
                <span class="text-white text-[22px] font-bold tracking-wide" 
                      [style.color]="'var(--primary-text, #FFFFFF)'">
                  {{ data?.introCard?.initials }}
                </span>
              </div>
              <div class="leading-tight">
                <div class="text-[22px] font-semibold" 
                     [style.fontFamily]="'Playfair Display'" 
                     [style.color]="'var(--background-text, #111827)'">
                  {{ data?.introCard?.name }}
                </div>
                <div class="text-[15px]" 
                     [style.fontFamily]="'Playfair Display'" 
                     [style.color]="'var(--background-text, #1B8C2D)'">
                  {{ data?.introCard?.date }}
                </div>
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
export class StandardIntroLayoutComponent {
    @Input() data: any;

    get titleFirst(): string {
        const title = this.data?.title || "Introduction Our Pitchdeck";
        const brIndex = typeof this.data?.titleBreakAfter === "number" ? this.data?.titleBreakAfter : 12;
        return title.slice(0, brIndex);
    }

    get titleSecond(): string {
        const title = this.data?.title || "Introduction Our Pitchdeck";
        const brIndex = typeof this.data?.titleBreakAfter === "number" ? this.data?.titleBreakAfter : 12;
        return title.slice(brIndex);
    }
}
