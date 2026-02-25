import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-general-numbered-bullets-slide-layout',
    standalone: true,
    imports: [CommonModule],
    template: `
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden" 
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

      <!-- Main Content Container -->
      <div class="px-8 sm:px-12 lg:px-20 pt-12 pb-8 h-full">
        <!-- Top Section - Title and Image -->
        <div class="flex items-start justify-between mb-8">
          <!-- Title Section -->
          <div class="flex-1 pr-8">
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4" 
                [style.color]="'var(--background-text, #111827)'">
              {{ data?.title || 'Market Validation' }}
            </h1>
            <div class="w-24 h-1 mb-6" [style.background]="'var(--primary-color, #9333ea)'"></div>
          </div>

          <!-- Image Section -->
          <div class="shrink-0 w-80 h-48">
            <img [src]="data?.image?.__image_url__ || ''" 
                 [alt]="data?.image?.__image_prompt__ || data?.title || ''" 
                 class="w-full h-full object-cover rounded-lg shadow-md" 
                 [style.background]="'var(--stroke, #e5e7eb)'" />
          </div>
        </div>

        <!-- Numbered Bullet Points -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div *ngFor="let bullet of data?.bulletPoints; let i = index" class="flex items-start space-x-4">
            <!-- Number -->
            <div class="shrink-0">
              <div class="text-4xl sm:text-5xl font-bold" [style.color]="'var(--background-text, #111827)'">
                {{ (i + 1).toString().padStart(2, '0') }}
              </div>
            </div>

            <!-- Content -->
            <div class="flex-1 pt-2">
              <h3 class="text-xl sm:text-2xl font-bold mb-3" [style.color]="'var(--background-text, #111827)'">
                {{ bullet.title }}
              </h3>
              <p class="text-base leading-relaxed" [style.color]="'var(--background-text, #4b5563)'">
                {{ bullet.description }}
              </p>
            </div>
          </div>
        </div>

        <!-- Decorative Wave Pattern at Bottom -->
        <div class="absolute bottom-0 left-0 right-0 h-20 overflow-hidden pointer-events-none">
          <svg class="w-full h-full opacity-20" viewBox="0 0 1200 200" fill="none">
            <path d="M0 100C300 150 600 50 900 100C1050 125 1125 100 1200 100V200H0V100Z" 
                  fill="url(#wave-gradient)" />
            <defs>
              <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" [attr.stop-color]="'var(--primary-color, #9333ea)'" />
                <stop offset="50%" [attr.stop-color]="'var(--primary-color, #9333ea)'" />
                <stop offset="100%" [attr.stop-color]="'var(--primary-color, #9333ea)'" />
              </linearGradient>
            </defs>
          </svg>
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
export class GeneralNumberedBulletsSlideLayoutComponent {
    @Input() data: any;
}
