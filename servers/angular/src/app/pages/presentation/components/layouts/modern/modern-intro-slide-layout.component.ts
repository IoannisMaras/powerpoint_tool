import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-modern-intro-slide-layout',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="w-full max-w-[1280px] aspect-video mx-auto relative overflow-hidden rounded-md shadow-lg" 
         [style.fontFamily]="'var(--heading-font-family, Montserrat)'" 
         [style.backgroundColor]="'var(--background-color, #FFFFFF)'">
      
      <!-- Top Header -->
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

      <!-- Main Title and Description -->
      <div class="absolute left-10 right-[42%]" 
           [style.top]="'50%'" 
           [style.transform]="'translateY(-50%)'">
        <div *ngIf="data?.title" class="relative inline-block">
          <h1 class="text-5xl font-bold leading-none" 
              [style.color]="'var(--background-text, #1E4CD9)'">
            {{ data.title }}
          </h1>
          <span class="block h-[4px] absolute left-0" 
                [style.width]="'50%'" 
                [style.bottom]="'-0.5em'" 
                [style.backgroundColor]="'var(--primary-color, #1E4CD9)'">
          </span>
        </div>
        <p class="text-lg leading-relaxed font-normal mt-6 max-w-xl" 
           [style.color]="'var(--background-text, #234CD9)'">
          {{ data?.description }}
        </p>
        <div *ngIf="data?.introCard?.enabled" 
             class="mt-6 inline-flex items-center gap-4 rounded-lg px-5 py-4 shadow-sm min-w-[400px]" 
             [style.backgroundColor]="'var(--card-color, #FFFFFF)'" 
             [style.border]="'1px solid var(--stroke, #E5E7EB)'">
          <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" 
               [style.backgroundColor]="'var(--primary-color, #F5F8FE)'" 
               [style.color]="'var(--primary-text, #234CD9)'">
            {{ initials }}
          </div>
          <div class="flex flex-col">
            <div class="text-[16px] font-semibold" 
                 [style.color]="'var(--background-text, #234CD9)'">
              {{ data?.introCard?.name }}
            </div>
            <div class="text-[14px]" 
                 [style.color]="'var(--background-text, #234CD9)'">
              {{ data?.introCard?.date }}
            </div>
          </div>
        </div>
      </div>

      <!-- Right Image -->
      <div *ngIf="data?.image?.__image_url__" 
           class="absolute top-16 bottom-16 right-10 w-[42%] rounded-md overflow-hidden">
        <img [src]="data.image.__image_url__" 
             [alt]="data.image.__image_prompt__ || data.title || 'intro-image'" 
             class="w-full h-full object-cover" />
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
export class ModernIntroSlideLayoutComponent {
    @Input() data: any;

    get initials(): string {
        const name = this.data?.introCard?.name || "";
        return name.split(" ")
            .map((p: string) => p.charAt(0))
            .join("")
            .slice(0, 2)
            .toUpperCase();
    }
}
