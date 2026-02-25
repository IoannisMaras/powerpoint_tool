import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-general-metrics-with-image-slide-layout',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden" 
         [style.fontFamily]="'var(--heading-font-family, Poppins)'" 
         [style.backgroundColor]="'var(--background-color, #ffffff)'">
      
      <!-- Top Header -->
      <div *ngIf="data?.__companyName__ || data?._logo_url__" 
           class="absolute top-0 left-0 right-0 px-8 sm:px-12 lg:px-20 pt-4">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-1">
            <img *ngIf="data?._logo_url__" [src]="data._logo_url__" alt="logo" class="w-6 h-6" />
            <span *ngIf="data?.__companyName__" 
                  class="text-sm sm:text-base font-semibold" 
                  [style.color]="'var(--background-text, #111827)'">
              {{ data.__companyName__ || "Company Name" }}
            </span>
          </div>
        </div>
      </div>

      <!-- Decorative Wave Patterns -->
      <div class="absolute bottom-0 left-0 w-48 h-48 opacity-10 overflow-hidden">
        <svg class="w-full h-full" viewBox="0 0 200 200" fill="none">
          <path d="M0 100C50 75 100 125 150 100C175 87.5 200 100 200 100V200H0V100Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.4" />
          <path d="M0 150C75 175 125 125 200 150V175C150 162.5 100 175 50 162.5L0 150Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.3" />
        </svg>
      </div>

      <div class="absolute top-0 right-0 w-64 h-64 opacity-10 overflow-hidden">
        <svg class="w-full h-full" viewBox="0 0 200 200" fill="none">
          <path d="M100 0C150 50 200 0 200 50C200 100 150 150 100 150C50 150 0 100 0 50C0 0 50 50 100 0Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.2" />
        </svg>
      </div>

      <!-- Main Content -->
      <div class="relative z-10 flex h-full px-8 sm:px-12 lg:px-20 pt-12 pb-8">
        <!-- Left Section - Image -->
        <div class="flex-1 flex items-center justify-center pr-8 shrink-0">
          <div class="w-full max-w-lg h-96 rounded-2xl overflow-hidden shadow-lg">
            <img [src]="data?.image?.__image_url__ || ''" 
                 [alt]="data?.image?.__image_prompt__ || data?.title || ''" 
                 class="w-full h-full object-cover" />
          </div>
        </div>

        <!-- Right Section - Content and Metrics -->
        <div class="flex-1 flex flex-col justify-center pl-8 space-y-6">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight" 
              [style.color]="'var(--background-text, #111827)'">
            {{ data?.title || 'Competitive Advantage' }}
          </h1>

          <p class="text-base sm:text-lg leading-relaxed" 
             [style.color]="'var(--background-text, #4b5563)'">
            {{ data?.description || 'Ginyard International Co. stands out by offering custom digital solutions tailored to client needs, alongside long-term support to ensure lasting relationships and continuous adaptation.' }}
          </p>

          <!-- Metrics Grid -->
          <div class="grid grid-cols-2 gap-6">
            <div *ngFor="let metric of data?.metrics" class="text-center space-y-2">
              <div class="text-sm font-medium" [style.color]="'var(--background-text, #4b5563)'">
                {{ metric.label }}
              </div>
              <div class="text-3xl sm:text-4xl lg:text-5xl font-bold" 
                   [style.color]="'var(--primary-color, #9333ea)'">
                {{ metric.value }}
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
export class GeneralMetricsWithImageSlideLayoutComponent {
    @Input() data: any;
}
