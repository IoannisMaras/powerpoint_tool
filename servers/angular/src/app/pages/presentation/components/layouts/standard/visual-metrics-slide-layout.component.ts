import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-standard-visual-metrics-slide-layout',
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
                    class="text-[18px] font-bold" 
                    [style.color]="'var(--background-text, #111827)'">
                {{ data.__companyName__ || "Pitchdeck" }}
              </span>
            </div>
            <div class="h-[2px] w-[220px]" [style.backgroundColor]="'var(--background-text, #111827)'"></div>
          </div>
        </div>
      </div>

      <div class="px-12">
        <h1 class="text-[64px] leading-[1.05] tracking-tight font-bold mt-2" 
            [style.color]="'var(--background-text, #111827)'">
          {{ data?.title }}
        </h1>
        <p class="mt-5 text-[16px] leading-[1.6] max-w-[1020px]" 
           [style.color]="'var(--background-text, #6B7280)'">
          {{ data?.description }}
        </p>
      </div>

      <div class="px-10 mt-10">
        <div class="grid grid-cols-4 gap-8">
          <div *ngFor="let card of data?.cards; let idx = index" 
               class="rounded-xl border shadow-[0_24px_60px_rgba(0,0,0,0.08)]" 
               [style.backgroundColor]="'var(--card-color, #FFFFFF)'" 
               [style.borderColor]="'var(--stroke, #E5E7EB)'">
            <div class="px-8 pt-8 pb-7 flex flex-col items-center text-center">
              <h3 class="text-[24px] leading-tight font-bold" 
                  [style.color]="'var(--background-text, #111827)'">{{ card.title }}</h3>
              <div class="mt-6 relative w-[180px] h-[180px]">
                <svg viewBox="0 0 200 200" class="w-full h-full">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="var(--background-text, #E5E7EB)" strokeWidth="16"></circle>
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="var(--primary-color, #1B8C2D)"
                    strokeWidth="16"
                    strokeLinecap="round"
                    [attr.stroke-dasharray]="circumference"
                    [attr.stroke-dashoffset]="0"
                    transform="rotate(-90 100 100)"
                  ></circle>
                  <circle cx="100" cy="100" r="62" fill="none" stroke="var(--stroke, #E5E7EB)" strokeWidth="10"></circle>
                </svg>
                <div class="absolute inset-0 flex items-center justify-center">
                  <span class="text-[32px] font-extrabold" 
                        [style.color]="'var(--background-text, #111827)'">
                    {{ card.value }}{{ card.unit }}
                  </span>
                </div>
              </div>
              <p class="mt-6 text-[16px] leading-[1.6]" 
                 [style.color]="'var(--background-text, #6B7280)'">
                {{ card.description }}
              </p>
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
export class VisualMetricsSlideLayoutComponent {
    @Input() data: any;
    radius = 80;
    circumference = 2 * Math.PI * this.radius;
}
