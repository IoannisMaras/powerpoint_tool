import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-general-table-of-contents-slide-layout',
    standalone: true,
    imports: [CommonModule],
    template: `
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg px-8 sm:px-12 lg:px-20 py-8 sm:py-12 lg:py-16 max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden" 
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

      <!-- Title Section -->
      <div class="text-center mb-8 sm:mb-12 mt-6">
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4" 
            [style.color]="'var(--background-text, #111827)'">
          Table of Contents
        </h1>
        <!-- Decorative Wave -->
        <div class="flex justify-center">
          <svg width="80" height="20" viewBox="0 0 80 20" 
               [style.color]="'var(--primary-color, #9333ea)'">
            <path d="M0 10 Q20 0 40 10 T80 10" stroke="currentColor" stroke-width="3" fill="none" />
          </svg>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 overflow-y-auto max-h-[400px]">
        <!-- Left Column -->
        <div class="space-y-4 sm:space-y-6">
          <div *ngFor="let section of leftSections" class="flex items-center justify-between group">
            <div class="flex items-center space-x-4">
              <!-- Number Box -->
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-bold text-lg sm:text-xl transition-colors" 
                   [style.backgroundColor]="'var(--primary-color, #9333ea)'" 
                   [style.color]="'var(--primary-text, #ffffff)'">
                {{ section.number }}
              </div>
              <!-- Title -->
              <span class="text-lg sm:text-xl font-medium transition-colors" 
                    [style.color]="'var(--background-text, #111827)'">
                {{ section.title }}
              </span>
            </div>
            <!-- Page Number -->
            <div class="text-right">
              <span class="text-lg sm:text-xl" [style.color]="'var(--background-text, #4b5563)'">
                {{ section.pageNumber }}
              </span>
              <div class="text-xs mt-1" [style.color]="'var(--background-text, #4b5563)'" style="opacity: 0.3;">.....</div>
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div class="space-y-4 sm:space-y-6">
          <div *ngFor="let section of rightSections" class="flex items-center justify-between group">
            <div class="flex items-center space-x-4">
              <!-- Number Box -->
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-bold text-lg sm:text-xl transition-colors" 
                   [style.backgroundColor]="'var(--primary-color, #9333ea)'" 
                   [style.color]="'var(--primary-text, #ffffff)'">
                {{ section.number }}
              </div>
              <!-- Title -->
              <span class="text-lg sm:text-xl font-medium transition-colors" 
                    [style.color]="'var(--background-text, #111827)'">
                {{ section.title }}
              </span>
            </div>
            <!-- Page Number -->
            <div class="text-right">
              <span class="text-lg sm:text-xl" [style.color]="'var(--background-text, #4b5563)'">
                {{ section.pageNumber }}
              </span>
              <div class="text-xs mt-1" [style.color]="'var(--background-text, #4b5563)'" style="opacity: 0.3;">.....</div>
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
export class GeneralTableOfContentsSlideLayoutComponent {
    @Input() data: any;

    get leftSections() {
        const sections = this.data?.sections || [];
        const midPoint = Math.ceil(sections.length / 2);
        return sections.slice(0, midPoint);
    }

    get rightSections() {
        const sections = this.data?.sections || [];
        const midPoint = Math.ceil(sections.length / 2);
        return sections.slice(midPoint);
    }
}
