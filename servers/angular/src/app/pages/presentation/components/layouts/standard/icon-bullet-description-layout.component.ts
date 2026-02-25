import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RemoteSvgIconComponent } from '../../../../../components/shared/remote-svg-icon';

@Component({
    selector: 'app-standard-icon-bullet-description-layout',
    standalone: true,
    imports: [CommonModule, RemoteSvgIconComponent],
    template: `
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden" 
         [style.fontFamily]="'var(--heading-font-family, Playfair Display)'" 
         [style.backgroundColor]="'var(--background-color, #FFFFFF)'">

      <div class="relative z-10 flex items-center justify-between px-[40px] pt-[24px]">
        <div class="flex items-center gap-[24px]">
          <div class="flex items-center gap-1">
            <img *ngIf="data?._logo_url__" [src]="data._logo_url__" alt="logo" class="w-6 h-6" />
            <span *ngIf="data?.__companyName__" 
                  class="text-[18px] font-semibold" 
                  [style.color]="'var(--background-text, #111827)'">
              {{ data.__companyName__ || "Pitchdeck" }}
            </span>
          </div>
          <svg class="hidden md:block" width="220" height="2" viewBox="0 0 220 2" fill="none" aria-hidden="true">
            <rect width="220" height="2" rx="1" [style.fill]="'var(--background-text, #111827)'"></rect>
          </svg>
        </div>
      </div>

      <div class="relative z-10 grid grid-cols-[600px_1fr] gap-[64px] px-[80px] pt-[12px]">
        <div class="w-[600px]">
          <div class="rounded-[10px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] px-[36px] py-[28px]" 
               [style.backgroundColor]="'var(--card-color, #FFFFFF)'">
            <ul class="flex flex-col gap-[28px]">
              <li *ngFor="let item of data?.cards" class="flex items-start gap-[24px]">
                <div class="w-[88px] h-[88px] rounded-full flex items-center justify-center overflow-hidden select-none" 
                     [style.backgroundColor]="'var(--primary-color, #FFFFFF)'">
                  <app-remote-svg-icon *ngIf="item.symbolIcon?.__icon_url__"
                    [url]="item.symbolIcon.__icon_url__"
                    [strokeColor]="'currentColor'"
                    [className]="'w-14 h-14'"
                    [color]="'var(--primary-text, #111827)'"
                    [title]="item.symbolIcon.__icon_query__"
                  ></app-remote-svg-icon>
                  <span *ngIf="!item.symbolIcon?.__icon_url__" 
                        class="text-[34px] font-semibold" 
                        [style.color]="'var(--primary-color, #1B8C2D)'">
                    {{ item.symbolText }}
                  </span>
                </div>
                <div class="flex-1">
                  <h3 class="text-[24px] font-semibold leading-[1.15]" 
                      [style.color]="'var(--background-text, #111827)'">
                    {{ item.title }}
                  </h3>
                  <p class="text-[16px] leading-[1.55] mt-[8px]" 
                     [style.color]="'var(--background-text, #6B7280)'">
                    {{ item.description }}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div class="pt-[28px]">
          <h1 class="text-[64px] leading-[1.05] tracking-[-0.01em] max-w-[600px] font-semibold" 
              [style.color]="'var(--background-text, #111827)'" 
              [innerHTML]="transformedRightTitle">
          </h1>
          <div class="mt-[24px] inline-block rounded-md px-6 py-4" 
               [style.backgroundColor]="'var(--card-color, #F3F4F6)'">
            <p class="text-[16px] leading-[1.6] max-w-[620px]" 
               [style.color]="'var(--background-text, #6B7280)'">
              {{ data?.rightDescription || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna" }}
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
export class IconBulletDescriptionLayoutComponent {
    @Input() data: any;

    get transformedRightTitle(): string {
        const title = this.data?.rightTitle || "Disrupting the\nIndustry";
        return title.replace(/\n/g, "<br/>");
    }
}
