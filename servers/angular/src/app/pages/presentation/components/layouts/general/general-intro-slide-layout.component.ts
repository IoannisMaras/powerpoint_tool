import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-general-intro-slide-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden" 
         [style.fontFamily]="'var(--heading-font-family, Poppins)'" 
         [style.backgroundColor]="'var(--background-color, #ffffff)'">
      
      <div *ngIf="data?.__companyName__ || data?._logo_url__" 
           class="absolute top-0 left-0 right-0 px-8 sm:px-12 lg:px-20 pt-4">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-1">
            <img *ngIf="data?._logo_url__" [src]="data._logo_url__" alt="logo" class="w-6 h-6" />
            <span *ngIf="data?.__companyName__" 
                  class="text-sm sm:text-base font-semibold" 
                  [style.color]="'var(--background-text, #111827)'">
              {{ data.__companyName__ || 'Company Name' }}
            </span>
          </div>
        </div>
      </div>

      <div class="relative z-10 flex h-full px-8 sm:px-12 lg:px-20 pt-12 pb-8">
        <!-- Left Section - Image -->
        <div class="flex-1 flex items-center justify-center pr-8">
          <div class="w-full max-w-lg h-80 rounded-2xl overflow-hidden shadow-lg">
            <img [src]="data?.image?.__image_url__ || ''" 
                 [alt]="data?.image?.__image_prompt__ || data?.title || ''" 
                 class="w-full h-full object-cover" />
          </div>
        </div>

        <!-- Right Section - Content -->
        <div class="flex-1 flex flex-col justify-center pl-8 space-y-6">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight" 
              [style.color]="'var(--background-text, #111827)'">
            {{ data?.title || 'Product Overview' }}
          </h1>

          <div class="w-20 h-1" [style.background]="'var(--background-text, #9333ea)'"></div>

          <p class="text-base sm:text-lg leading-relaxed" 
             [style.color]="'var(--background-text, #4b5563)'">
            {{ data?.description || 'Our product offers customizable dashboards for real-time reporting and data-driven decisions. It integrates with third-party tools to enhance operations and scales with business growth for improved efficiency.' }}
          </p>

          <div class="bg-white/50 backdrop-blur-sm rounded-lg p-4 lg:p-6 border shadow-sm" 
               [style.backgroundColor]="'var(--card-color, #ffffff)'" 
               [style.borderColor]="'var(--stroke, #e5e7eb)'">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center" 
                   [style.background]="'var(--primary-color, #9333ea)'">
                <span class="font-bold text-sm lg:text-base" [style.color]="'var(--primary-text, #FFFFFF)'">
                  {{ presenterInitials }}
                </span>
              </div>

              <div class="flex flex-col">
                <span class="text-lg lg:text-xl font-bold" [style.color]="'var(--background-text, #111827)'">
                  {{ data?.presenterName || 'John Doe' }}
                </span>
                <span class="text-sm lg:text-base font-medium" [style.color]="'var(--background-text, #4b5563)'">
                  {{ data?.presentationDate || 'December 2025' }}
                </span>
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
export class GeneralIntroSlideLayoutComponent {
  @Input() data: any;

  get presenterInitials(): string {
    const name = this.data?.presenterName || 'John Doe';
    return name.split(' ').map((word: string) => word.charAt(0).toUpperCase()).join('');
  }
}
