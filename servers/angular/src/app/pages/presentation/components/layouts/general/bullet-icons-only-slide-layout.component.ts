import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RemoteSvgIconComponent } from '../../../../../components/shared/remote-svg-icon';

@Component({
    selector: 'app-general-bullet-icons-only-slide-layout',
    standalone: true,
    imports: [CommonModule, RemoteSvgIconComponent],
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

      <!-- Decorative Wave Patterns -->
      <div class="absolute top-0 left-0 w-32 h-full opacity-10 overflow-hidden">
        <svg class="w-full h-full" viewBox="0 0 100 400" fill="none">
          <path d="M0 100C25 150 50 50 75 100C87.5 125 100 100 100 100V0H0V100Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.4" />
          <path d="M0 200C37.5 250 62.5 150 100 200V150C75 175 50 150 25 175L0 200Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.3" />
        </svg>
      </div>

      <div class="absolute bottom-0 left-0 w-48 h-32 opacity-10 overflow-hidden">
        <svg class="w-full h-full" viewBox="0 0 200 100" fill="none">
          <path d="M0 50C50 25 100 75 150 50C175 37.5 200 50 200 50V100H0V50Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.2" />
        </svg>
      </div>

      <!-- Main Content -->
      <div class="relative z-10 flex h-full px-8 sm:px-12 lg:px-20 pt-12 pb-8">
        <!-- Left Section - Title and Bullet Points -->
        <div class="flex-1 flex flex-col pr-8">
          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-8" 
              [style.color]="'var(--background-text, #111827)'">
            {{ data?.title || 'Solutions' }}
          </h1>

          <div class="grid flex-1 content-center" 
               [ngClass]="getGridClasses(data?.bulletPoints?.length || 0)">
            <div *ngFor="let bullet of data?.bulletPoints" class="flex items-start space-x-4 p-4 rounded-lg">
              <!-- Icon -->
              <div class="shrink-0 w-12 h-12 rounded-full flex items-center justify-center" 
                   [style.backgroundColor]="'var(--primary-color, #9333ea)'">
                <app-remote-svg-icon *ngIf="bullet.icon?.__icon_url__"
                  [url]="bullet.icon.__icon_url__"
                  [strokeColor]="'currentColor'"
                  [className]="'w-6 h-6'"
                  [color]="'var(--primary-text, #ffffff)'"
                  [title]="bullet.icon.__icon_query__"
                ></app-remote-svg-icon>
              </div>

              <!-- Content -->
              <div class="flex-1">
                <h3 class="text-lg sm:text-xl font-semibold mb-1" 
                    [style.color]="'var(--background-text, #111827)'">
                  {{ bullet.title }}
                </h3>
                <p *ngIf="bullet.subtitle" class="text-sm leading-relaxed" 
                   [style.color]="'var(--background-text, #4b5563)'">
                  {{ bullet.subtitle }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Section - Image -->
        <div class="shrink-0 w-96 flex items-center justify-center relative">
          <!-- Decorative Elements -->
          <div class="absolute -top-8 -left-8 w-24 h-24 opacity-10 overflow-hidden">
            <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
              <path d="M0 50C25 25 75 25 100 50C75 75 25 75 0 50Z" 
                    [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.6" />
            </svg>
          </div>

          <div class="absolute top-8 right-8 opacity-60" 
               [style.color]="'var(--primary-color, #9333ea)'">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 0l4.12 8.38L28 12l-7.88 3.62L16 24l-4.12-8.38L4 12l7.88-3.62L16 0z" />
            </svg>
          </div>

          <div class="absolute top-16 left-8 opacity-20" 
               [style.color]="'var(--primary-color, #9333ea)'">
            <svg width="80" height="20" viewBox="0 0 80 20">
              <path d="M0 10 Q20 0 40 10 T80 10" stroke="currentColor" stroke-width="2" fill="none" />
            </svg>
          </div>

          <div class="absolute -bottom-8 -right-8 w-20 h-20 opacity-10">
            <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" 
                      [attr.stroke]="'var(--primary-color, #9333ea)'" stroke-width="8" opacity="0.5" />
            </svg>
          </div>

          <!-- Main Image -->
          <div class="w-full h-80 rounded-2xl overflow-hidden shadow-lg">
            <img [src]="data?.image?.__image_url__ || ''" 
                 [alt]="data?.image?.__image_prompt__ || data?.title || ''" 
                 class="w-full h-full object-cover" />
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
export class GeneralBulletIconsOnlySlideLayoutComponent {
    @Input() data: any;

    getGridClasses(count: number): string {
        if (count <= 2) {
            return 'grid-cols-1 gap-6';
        } else if (count <= 4) {
            return 'grid-cols-2 gap-6';
        } else {
            return 'grid-cols-2 lg:grid-cols-3 gap-6';
        }
    }
}
