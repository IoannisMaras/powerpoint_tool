import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-general-table-info-slide-layout',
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
      <div class="relative z-10 px-8 sm:px-12 lg:px-20 pt-12 py-8 flex-1 flex flex-col justify-between h-full">
        <!-- Title Section -->
        <div class="text-center space-y-4">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold" 
              [style.color]="'var(--background-text, #111827)'">
            {{ data?.title || 'Market Comparison' }}
          </h1>
          <div class="w-20 h-1 mx-auto" [style.background]="'var(--primary-color, #9333ea)'"></div>
        </div>

        <!-- Table Section -->
        <div class="flex-1 flex items-center justify-center py-8">
          <div class="w-full max-w-4xl shadow-lg border overflow-hidden rounded-lg" 
               [style.backgroundColor]="'var(--card-color, #e5e7eb)'"
               [style.borderColor]="'var(--stroke, #e5e7eb)'">
            <!-- Table Header -->
            <div [style.backgroundColor]="'var(--primary-color, #9333ea)'">
              <div class="grid" [style.gridTemplateColumns]="'repeat(' + (data?.tableData?.headers?.length || 4) + ', 1fr)'">
                <div *ngFor="let header of data?.tableData?.headers" 
                     class="px-6 py-4 font-semibold text-center text-sm sm:text-base" 
                     [style.color]="'var(--primary-text, #111827)'">
                  {{ header }}
                </div>
              </div>
            </div>

            <!-- Table Body -->
            <div class="divide-y divide-gray-200">
              <div *ngFor="let row of data?.tableData?.rows" 
                   class="grid divide-x divide-gray-200" 
                   [style.gridTemplateColumns]="'repeat(' + (data?.tableData?.headers?.length || 4) + ', 1fr)'"
                   [style.borderColor]="'var(--stroke, #e5e7eb)'">
                <div *ngFor="let cell of row; let i = index" 
                     class="px-6 py-4 text-center text-sm sm:text-base" 
                     [style.color]="'var(--background-text, #4b5563)'" 
                     [style.backgroundColor]="i % 2 === 0 ? 'var(--card-color, #e5e7eb)' : 'var(--card-color, #f3f4f6)'">
                  {{ cell }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Description Section -->
        <div class="text-center space-y-4">
          <div class="max-w-4xl mx-auto">
            <p class="text-sm sm:text-base leading-relaxed" 
               [style.color]="'var(--background-text, #4b5563)'">
              {{ data?.description || 'This comparison shows our competitive position in the market. While we currently have a smaller market share, our growth rate significantly exceeds competitors, indicating strong potential for future expansion.' }}
            </p>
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
export class GeneralTableInfoSlideLayoutComponent {
  @Input() data: any;
}
