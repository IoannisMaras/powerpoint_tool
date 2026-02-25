import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RemoteSvgIconComponent } from '../../../../../components/shared/remote-svg-icon';

@Component({
    selector: 'app-general-bullet-with-icons-slide-layout',
    standalone: true,
    imports: [CommonModule, RemoteSvgIconComponent],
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

      <!-- Main Content -->
      <div class="flex flex-col h-full px-8 sm:px-12 lg:px-20 pt-12 pb-8">
        <!-- Title Section - Full Width -->
        <div class="mb-8">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold" 
              [style.color]="'var(--background-text, #111827)'">
            {{ data?.title || 'Problem' }}
          </h1>
        </div>

        <!-- Content Container -->
        <div class="flex flex-1">
          <!-- Left Section - Image with Grid Pattern -->
          <div class="flex-1 relative">
            <!-- Grid Pattern Background -->
            <div class="absolute top-0 left-0 w-full h-full">
              <svg class="w-full h-full opacity-30" viewBox="0 0 200 200">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" 
                          [attr.stroke]="'var(--primary-color, #9333ea)'" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            <!-- Image Container -->
            <div class="relative z-10 h-full flex items-center justify-center p-4">
              <div class="w-full max-w-md h-80 rounded-2xl overflow-hidden shadow-lg">
                <img [src]="data?.image?.__image_url__ || ''" 
                     [alt]="data?.image?.__image_prompt__ || data?.title || ''" 
                     class="w-full h-full object-cover" />
              </div>
            </div>

            <!-- Decorative Sparkle -->
            <div class="absolute top-20 right-8" [style.color]="'var(--primary-color, #9333ea)'">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0l3.09 6.26L22 9l-6.91 2.74L12 18l-3.09-6.26L2 9l6.91-2.74L12 0z" />
              </svg>
            </div>
          </div>

          <!-- Right Section - Content -->
          <div class="flex-1 flex flex-col justify-center pl-8 lg:pl-16">
            <!-- Description -->
            <p class="text-lg leading-relaxed mb-8" 
               [style.color]="'var(--background-text, #4b5563)'">
              {{ data?.description }}
            </p>

            <!-- Bullet Points -->
            <div class="space-y-6">
              <div *ngFor="let bullet of data?.bulletPoints" class="flex items-start space-x-4">
                <!-- Icon -->
                <div class="shrink-0 w-12 h-12 rounded-lg shadow-md flex items-center justify-center" 
                     [style.background]="'var(--primary-color, #9333ea)'">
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
                  <h3 class="text-xl font-semibold mb-2" 
                      [style.color]="'var(--background-text, #111827)'">
                    {{ bullet.title }}
                  </h3>
                  <div class="w-12 h-0.5 mb-3" 
                       [style.background]="'var(--primary-color, #9333ea)'"></div>
                  <p class="text-base leading-relaxed" 
                     [style.color]="'var(--background-text, #4b5563)'">
                    {{ bullet.description }}
                  </p>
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
export class GeneralBulletWithIconsSlideLayoutComponent {
    @Input() data: any;
}
