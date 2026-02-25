import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-general-quote-slide-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden" 
         [style.fontFamily]="'var(--heading-font-family, Poppins)'" 
         [style.backgroundColor]="'var(--background-color, #ffffff)'">
      
      <!-- Top Header -->
      <div *ngIf="data?.__companyName__ || data?._logo_url__" 
           class="absolute top-0 left-0 right-0 px-8 sm:px-12 lg:px-20 pt-4 z-20">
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

      <!-- Background Image -->
      <div class="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat" 
           [style.backgroundImage]="'url(' + (data?.backgroundImage?.__image_url__ || '') + ')'">
      </div>

      <!-- Background Overlay -->
      <div class="absolute inset-0" 
           [style.backgroundColor]="'var(--background-color, #000000)'" 
           style="opacity: 0.5;">
      </div>

      <!-- Decorative Elements -->
      <div class="absolute top-0 left-0 w-32 h-32 bg-purple-600/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-0 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl"></div>
      <div class="absolute top-1/2 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>

      <!-- Main Content -->
      <div class="relative z-10 px-8 sm:px-12 lg:px-20 pt-14 py-12 flex flex-col justify-center h-full">
        <div class="text-center space-y-8 max-w-4xl mx-auto">
          <!-- Heading -->
          <div class="space-y-4">
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight" 
                [style.color]="'var(--background-text, #ffffff)'">
              {{ data?.heading || 'Words of Wisdom' }}
            </h1>
            <div class="w-20 h-1 mx-auto" [style.background]="'var(--primary-color, #9333ea)'"></div>
          </div>

          <!-- Quote Section -->
          <div class="space-y-6">
            <!-- Quote Icon -->
            <div class="flex justify-center">
              <svg class="w-12 h-12 opacity-80" 
                   [style.color]="'var(--primary-color, #9333ea)'" 
                   fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <!-- Quote Text -->
            <blockquote class="text-xl sm:text-2xl lg:text-3xl font-medium leading-relaxed italic" 
                        [style.color]="'var(--background-text, #ffffff)'">
              "{{ data?.quote || 'Success is not final, failure is not fatal: it is the courage to continue that counts. The future belongs to those who believe in the beauty of their dreams.' }}"
            </blockquote>

            <!-- Author -->
            <div class="flex justify-center items-center space-x-4">
              <div class="w-16 h-px" [style.background]="'var(--primary-color, #9333ea)'"></div>
              <cite class="text-base sm:text-lg font-semibold not-italic" 
                    [style.color]="'var(--background-text, #ffffff)'">
                {{ data?.author || 'Winston Churchill' }}
              </cite>
              <div class="w-16 h-px" [style.background]="'var(--primary-color, #9333ea)'"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Decorative Border -->
      <div class="absolute bottom-0 left-0 right-0 h-2" 
           [style.backgroundColor]="'var(--background-text, #111827)'"></div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
  `]
})
export class GeneralQuoteSlideLayoutComponent {
  @Input() data: any;
}
