import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-standard-numbered-bullet-single-image-layout',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden" 
         [style.fontFamily]="'var(--heading-font-family, Playfair Display)'" 
         [style.backgroundColor]="'var(--background-color, #FFFFFF)'">
      <div class="flex items-center justify-between px-10 pt-6">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-1">
            <img *ngIf="data?._logo_url__" [src]="data._logo_url__" alt="logo" class="w-6 h-6" />
            <span *ngIf="data?.__companyName__" 
                  class="text-[18px] font-semibold" 
                  [style.color]="'var(--background-text, #111827)'">
              {{ data.__companyName__ || "Pitchdeck" }}
            </span>
          </div>
          <svg class="shrink-0" width="220" height="2" viewBox="0 0 220 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 1H220" [attr.stroke]="'var(--background-text, #111827)'" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div class="grid grid-cols-[34%_33%_33%] h-[calc(100%-64px)] mt-1">
        <div class="pl-10 pr-5 pt-8">
          <ul class="flex flex-col gap-5">
            <li *ngFor="let b of data?.leftBullets; let i = index" class="flex items-center justify-between">
              <div class="w-[85%]">
                <h3 class="text-[24px] leading-tight font-semibold" 
                    [style.color]="'var(--background-text, #111827)'">
                  {{ b.title }}
                </h3>
                <p class="mt-2 text-[16px] leading-relaxed" 
                   [style.color]="'var(--background-text, #6B7280)'">
                  {{ b.body }}
                </p>
              </div>
              <div class="w-12 h-12 rounded-full text-white flex items-center justify-center text-[16px] shadow-[0_12px_30px_rgba(0,0,0,0.12)]" 
                   [style.backgroundColor]="'var(--primary-color, #1B8C2D)'" 
                   [style.color]="'var(--primary-text, #FFFFFF)'">
                {{ b.numberText }}
              </div>
            </li>
          </ul>
        </div>

        <div class="relative" [style.backgroundColor]="'var(--background-text, #E5E7EB)'">
          <img [src]="data?.middleImage?.__image_url__ || ''"
               [alt]="data?.middleImage?.__image_prompt__ || 'image'"
               class="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div class="pl-10 pr-12 pt-16">
          <div class="max-w-[560px] mx-auto">
            <h1 class="text-[64px] leading-[0.95] font-semibold" 
                [style.color]="'var(--background-text, #111827)'">
              <span class="block">{{ data?.rightHeader?.heading || "Our Journey" }}</span>
            </h1>
            <p class="mt-6 text-[16px] leading-relaxed" 
               [style.color]="'var(--background-text, #6B7280)'">
              {{ data?.rightHeader?.paragraph || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore." }}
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
export class NumberedBulletSingleImageLayoutComponent {
    @Input() data: any;
}
