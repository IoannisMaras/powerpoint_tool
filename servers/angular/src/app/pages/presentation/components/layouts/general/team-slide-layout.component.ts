import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-general-team-slide-layout',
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

      <!-- Decorative Wave Pattern -->
      <div class="absolute bottom-0 left-0 w-80 h-40 opacity-10 overflow-hidden">
        <svg class="w-full h-full" viewBox="0 0 300 150" fill="none">
          <path d="M0 75C75 50 150 100 225 75C262.5 62.5 300 75 300 75V150H0V75Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.3" />
          <path d="M0 100C100 125 200 75 300 100V125C225 112.5 150 125 75 112.5L0 100Z" 
                [attr.fill]="'var(--primary-color, #9333ea)'" opacity="0.2" />
        </svg>
      </div>

      <!-- Main Content -->
      <div class="relative z-10 flex h-full px-8 sm:px-12 lg:px-20 pt-12 pb-8">
        <!-- Left Section - Title and Company Description -->
        <div class="flex-1 flex flex-col justify-center pr-8 space-y-6">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight" 
              [style.color]="'var(--background-text, #111827)'">
            {{ data?.title || 'Our Team Members' }}
          </h1>

          <div class="w-20 h-1" [style.background]="'var(--primary-color, #9333ea)'"></div>

          <p class="text-base sm:text-lg leading-relaxed" 
             [style.color]="'var(--background-text, #4b5563)'">
            {{ data?.companyDescription || 'Ginyard International Co. is a leading provider of innovative digital solutions tailored for businesses.' }}
          </p>
        </div>

        <!-- Right Section - Team Members Grid -->
        <div class="flex-1 flex items-center justify-center pl-8">
          <div class="grid w-full max-w-2xl" 
               [ngClass]="getGridClasses(data?.teamMembers?.length || 0)">
            <div *ngFor="let member of data?.teamMembers" class="text-center space-y-3">
              <!-- Member Photo -->
              <div class="w-32 h-32 mx-auto rounded-lg overflow-hidden shadow-md" 
                   [style.background]="'var(--card-color, #e5e7eb)'">
                <img [src]="member.image.__image_url__ || ''" 
                     [alt]="member.image.__image_prompt__ || member.name" 
                     class="w-full h-full object-cover" />
              </div>

              <!-- Member Info -->
              <div>
                <h3 class="text-lg font-semibold" [style.color]="'var(--background-text, #111827)'">
                  {{ member.name }}
                </h3>
                <p class="text-sm font-medium italic mb-2" [style.color]="'var(--background-text, #4b5563)'">
                  {{ member.position }}
                </p>
                <p class="text-xs leading-relaxed px-2" [style.color]="'var(--background-text, #4b5563)'">
                  {{ member.description }}
                </p>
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
export class TeamSlideLayoutComponent {
  @Input() data: any;

  getGridClasses(count: number): string {
    if (count <= 2) {
      return 'grid-cols-1 gap-6';
    } else if (count <= 4) {
      return 'grid-cols-2 gap-6';
    } else {
      return 'grid-cols-2 lg:grid-cols-3 gap-4';
    }
  }
}
