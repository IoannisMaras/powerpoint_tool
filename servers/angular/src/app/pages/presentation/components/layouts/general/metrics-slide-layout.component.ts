import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-general-metrics-slide-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden flex flex-col" 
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
      <div class="absolute top-0 left-0 w-64 h-full opacity-10 overflow-hidden">
        <svg class="w-full h-full" viewBox="0 0 200 400" fill="none">
          <path d="M0 100C50 150 100 50 150 100C175 125 200 100 200 100V0H0V100Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.3" />
          <path d="M0 200C75 250 125 150 200 200V150C150 175 100 150 50 175L0 200Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.2" />
          <path d="M0 300C100 350 150 250 200 300V250C125 275 75 250 25 275L0 300Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.1" />
        </svg>
      </div>

      <div class="absolute top-0 right-0 w-64 h-full opacity-10 overflow-hidden transform scale-x-[-1]">
        <svg class="w-full h-full" viewBox="0 0 200 400" fill="none">
          <path d="M0 100C50 150 100 50 150 100C175 125 200 100 200 100V0H0V100Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.3" />
          <path d="M0 200C75 250 125 150 200 200V150C150 175 100 150 50 175L0 200Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.2" />
          <path d="M0 300C100 350 150 250 200 300V250C125 275 75 250 25 275L0 300Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.1" />
        </svg>
      </div>

      <!-- Main Content -->
      <div class="relative z-10 px-8 sm:px-12 lg:px-20 pt-10 pb-12 flex-1 flex flex-col justify-center">
        <div class="space-y-12">
          <!-- Title -->
          <div class="text-center">
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold" 
                [style.color]="'var(--background-text, #111827)'">
              {{ data?.title || 'Company Traction' }}
            </h1>
          </div>

          <!-- Metrics Section -->
          <div class="flex justify-center">
            <div class="gap-6 lg:gap-8 place-content-center place-items-center" 
                 [ngClass]="getLayoutClasses(data?.metrics?.length || 0)">
              <div *ngFor="let metric of data?.metrics" class="text-center space-y-4">
                <!-- Label -->
                <div class="text-sm font-medium" [style.color]="'var(--background-text, #ffffff)'">
                  {{ metric.label }}
                </div>

                <!-- Large Metric Value -->
                <div class="text-4xl sm:text-5xl lg:text-6xl font-bold" 
                     [style.color]="'var(--primary-color, #9333ea)'">
                  {{ metric.value }}
                </div>

                <!-- Description Box -->
                <div class="rounded-lg p-4 lg:p-5 text-center mt-4" 
                     [style.backgroundColor]="'var(--primary-color, #9333ea)'">
                  <p class="text-xs sm:text-sm leading-relaxed" 
                     [style.color]="'var(--primary-text, #ffffff)'">
                    {{ metric.description }}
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
export class GeneralMetricsSlideLayoutComponent {
  @Input() data: any;

  getLayoutClasses(count: number): string {
    if (count === 1) return 'grid grid-cols-1';
    if (count === 2) return 'grid grid-cols-1 md:grid-cols-2';
    if (count === 3) return 'grid grid-cols-1 md:grid-cols-3';
    if (count === 4) return 'grid grid-cols-2 md:grid-cols-4';
    return 'grid grid-cols-2 md:grid-cols-3';
  }
}
