import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RemoteSvgIconComponent } from '../../../../../components/shared/remote-svg-icon';

@Component({
  selector: 'app-general-chart-with-bullets-slide-layout',
  standalone: true,
  imports: [CommonModule, RemoteSvgIconComponent],
  template: `
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <div class="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden bg-white" 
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
      <div class="flex h-full px-8 sm:px-12 lg:px-20 pt-8 pb-8">
        <!-- Left Section - Title, Description, Chart -->
        <div class="flex-1 flex flex-col pr-8">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4" 
              [style.color]="'var(--background-text, #111827)'">
            {{ data?.title || 'Market Size' }}
          </h1>

          <p class="text-base leading-relaxed mb-8" 
             [style.color]="'var(--background-text, #4b5563)'">
            {{ data?.description || 'Businesses face challenges with outdated technology and rising costs, limiting efficiency and growth in competitive markets.' }}
          </p>

          <!-- Chart Container -->
          <div class="flex-1 rounded-lg border p-4 relative" 
               [style.borderColor]="'var(--stroke, #f8f9fa)'"
               [style.backgroundColor]="'var(--card-color, #ffffff)'">
            
            <div class="w-full h-full min-h-[300px] flex items-center justify-center">
                <ng-container [ngSwitch]="chartType">
                    <!-- Bar Chart -->
                    <svg *ngSwitchCase="'bar'" class="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                        <ng-container *ngFor="let line of [50, 100, 150, 200]">
                            <line x1="40" [attr.y1]="line" x2="380" [attr.y2]="line" stroke="#f1f5f9" stroke-width="1" />
                        </ng-container>
                        <line x1="40" y1="250" x2="380" y2="250" [attr.stroke]="'var(--background-text, #7f8491)'" stroke-width="2" />
                        
                        <ng-container *ngFor="let item of chartData; let i = index">
                            <rect [attr.x]="40 + i * (340 / chartData.length) + 10" 
                                  [attr.y]="250 - (item.value / maxChartValue) * 200" 
                                  [attr.width]="(340 / chartData.length) - 20" 
                                  [attr.height]="(item.value / maxChartValue) * 200" 
                                  [attr.fill]="'var(--graph-' + i + ', ' + chartColors[i % chartColors.length] + ')'" 
                                  rx="4" />
                            <text [attr.x]="40 + i * (340 / chartData.length) + (340 / chartData.length) / 2" 
                                  y="270" text-anchor="middle" class="text-[10px] font-semibold" [attr.fill]="'var(--background-text, #7f8491)'">
                                {{ item.name }}
                            </text>
                            <text [attr.x]="40 + i * (340 / chartData.length) + (340 / chartData.length) / 2" 
                                  [attr.y]="250 - (item.value / maxChartValue) * 200 - 5" text-anchor="middle" class="text-[10px] font-bold" [attr.fill]="'var(--background-text, #111827)'">
                                {{ item.value }}
                            </text>
                        </ng-container>
                    </svg>

                    <!-- Line Chart -->
                    <svg *ngSwitchCase="'line'" class="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                        <ng-container *ngFor="let line of [50, 100, 150, 200]">
                            <line x1="40" [attr.y1]="line" x2="380" [attr.y2]="line" stroke="#f1f5f9" stroke-width="1" />
                        </ng-container>
                        <line x1="40" y1="250" x2="380" y2="250" [attr.stroke]="'var(--background-text, #7f8491)'" stroke-width="2" />
                        
                        <polyline [attr.points]="linePoints" fill="none" [attr.stroke]="'var(--graph-0, ' + chartColors[0] + ')'" stroke-width="3" stroke-linejoin="round" />
                        
                        <ng-container *ngFor="let item of chartData; let i = index">
                            <circle [attr.cx]="40 + i * (340 / (chartData.length - 1 || 1))" 
                                    [attr.cy]="250 - (item.value / maxChartValue) * 200" 
                                    r="4" [attr.fill]="'var(--graph-0, ' + chartColors[0] + ')'" />
                            <text [attr.x]="40 + i * (340 / (chartData.length - 1 || 1))" 
                                  y="270" text-anchor="middle" class="text-[10px] font-semibold" [attr.fill]="'var(--background-text, #7f8491)'">
                                {{ item.name }}
                            </text>
                        </ng-container>
                    </svg>

                    <!-- Area Chart -->
                    <svg *ngSwitchCase="'area'" class="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                        <ng-container *ngFor="let line of [50, 100, 150, 200]">
                            <line x1="40" [attr.y1]="line" x2="380" [attr.y2]="line" stroke="#f1f5f9" stroke-width="1" />
                        </ng-container>
                        <line x1="40" y1="250" x2="380" y2="250" [attr.stroke]="'var(--background-text, #7f8491)'" stroke-width="2" />
                        
                        <polygon [attr.points]="areaPoints" [attr.fill]="'var(--graph-0, ' + chartColors[0] + ')'" fill-opacity="0.3" />
                        <polyline [attr.points]="linePoints" fill="none" [attr.stroke]="'var(--graph-0, ' + chartColors[0] + ')'" stroke-width="2" />
                        
                        <ng-container *ngFor="let item of chartData; let i = index">
                            <text [attr.x]="40 + i * (340 / (chartData.length - 1 || 1))" 
                                  y="270" text-anchor="middle" class="text-[10px] font-semibold" [attr.fill]="'var(--background-text, #7f8491)'">
                                {{ item.name }}
                            </text>
                        </ng-container>
                    </svg>

                    <!-- Pie Chart -->
                    <svg *ngSwitchCase="'pie'" class="w-full h-full" viewBox="0 0 300 300">
                        <g transform="translate(150, 150)">
                            <ng-container *ngFor="let slice of pieSlices; let i = index">
                                <path [attr.d]="slice.path" [attr.fill]="'var(--graph-' + i + ', ' + chartColors[i % chartColors.length] + ')'" />
                                <text [attr.x]="slice.labelX" [attr.y]="slice.labelY" text-anchor="middle" class="text-[8px] font-bold" fill="white">
                                    {{ slice.percent }}%
                                </text>
                            </ng-container>
                        </g>
                    </svg>

                    <!-- Scatter Chart -->
                    <svg *ngSwitchCase="'scatter'" class="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                        <ng-container *ngFor="let line of [50, 100, 150, 200]">
                            <line x1="40" [attr.y1]="line" x2="380" [attr.y2]="line" stroke="#f1f5f9" stroke-width="1" />
                        </ng-container>
                        <line x1="40" y1="250" x2="380" y2="250" [attr.stroke]="'var(--background-text, #7f8491)'" stroke-width="2" />
                        <line x1="40" y1="250" x2="40" y2="50" [attr.stroke]="'var(--background-text, #7f8491)'" stroke-width="2" />
                        
                        <ng-container *ngFor="let item of chartData; let i = index">
                            <circle [attr.cx]="40 + (item.x / maxScatterX) * 340" 
                                    [attr.cy]="250 - (item.y / maxScatterY) * 200" 
                                    r="5" [attr.fill]="'var(--graph-' + i + ', ' + chartColors[i % chartColors.length] + ')'" />
                        </ng-container>
                    </svg>

                    <div *ngSwitchDefault class="text-gray-400">Unsupported chart type</div>
                </ng-container>
            </div>

            <!-- Legend -->
            <div *ngIf="data?.showLegend" class="mt-4 flex flex-wrap justify-center gap-4">
                <div *ngFor="let item of chartData; let i = index" class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-sm" [style.backgroundColor]="'var(--graph-' + i + ', ' + chartColors[i % chartColors.length] + ')'"></div>
                    <span class="text-[10px] font-semibold" [style.color]="'var(--background-text, #7f8491)'">{{ item.name }}</span>
                </div>
            </div>
          </div>
        </div>

        <!-- Right Section - Bullet Point Boxes -->
        <div class="shrink-0 w-80 flex flex-col justify-center space-y-4">
          <div *ngFor="let bullet of data?.bulletPoints" 
               class="rounded-2xl p-6 text-white shadow-lg" 
               [style.backgroundColor]="'var(--primary-color, #9333ea)'">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-8 h-8 rounded-lg flex items-center justify-center bg-white/10">
                <app-remote-svg-icon *ngIf="bullet.icon?.__icon_url__"
                  [url]="bullet.icon.__icon_url__"
                  [strokeColor]="'currentColor'"
                  [className]="'w-5 h-5'"
                  [color]="'var(--primary-text, #ffffff)'"
                  [title]="bullet.icon.__icon_query__"
                ></app-remote-svg-icon>
              </div>
              <h3 class="text-lg font-semibold" [style.color]="'var(--primary-text, #ffffff)'">
                {{ bullet.title }}
              </h3>
            </div>
            <p class="text-sm leading-relaxed opacity-90" [style.color]="'var(--primary-text, #ffffff)'">
              {{ bullet.description }}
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
export class GeneralChartWithBulletsSlideLayoutComponent {
  @Input() data: any;

  chartColors = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
    '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1'
  ];

  get chartType(): string {
    return this.data?.chartData?.type || 'bar';
  }

  get chartData(): any[] {
    return this.data?.chartData?.data || [];
  }

  get maxChartValue() {
    const data = this.chartData;
    if (data.length === 0) return 100;
    return Math.max(...data.map((d: any) => d.value)) * 1.2 || 100;
  }

  get linePoints(): string {
    if (this.chartData.length === 0) return '';
    return this.chartData.map((item, i) => {
      const x = 40 + i * (340 / (this.chartData.length - 1 || 1));
      const y = 250 - (item.value / this.maxChartValue) * 200;
      return `${x},${y}`;
    }).join(' ');
  }

  get areaPoints(): string {
    if (this.chartData.length === 0) return '';
    const lp = this.linePoints;
    const lastX = 40 + (this.chartData.length - 1) * (340 / (this.chartData.length - 1 || 1));
    return `40,250 ${lp} ${lastX},250`;
  }

  get pieSlices(): any[] {
    const total = this.chartData.reduce((sum, item) => sum + item.value, 0);
    if (total === 0) return [];

    let currentAngle = -Math.PI / 2;
    return this.chartData.map((item) => {
      const sliceAngle = (item.value / total) * 2 * Math.PI;
      const x1 = Math.cos(currentAngle) * 100;
      const y1 = Math.sin(currentAngle) * 100;
      const x2 = Math.cos(currentAngle + sliceAngle) * 100;
      const y2 = Math.sin(currentAngle + sliceAngle) * 100;

      const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;
      const path = `M 0 0 L ${x1} ${y1} A 100 100 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

      const labelAngle = currentAngle + sliceAngle / 2;
      const labelX = Math.cos(labelAngle) * 70;
      const labelY = Math.sin(labelAngle) * 70;

      currentAngle += sliceAngle;
      return {
        path,
        labelX,
        labelY,
        percent: Math.round((item.value / total) * 100)
      };
    });
  }

  get maxScatterX(): number {
    const data = this.chartData;
    if (data.length === 0) return 100;
    return Math.max(...data.map((d: any) => d.x || 0)) * 1.2 || 100;
  }

  get maxScatterY(): number {
    const data = this.chartData;
    if (data.length === 0) return 100;
    return Math.max(...data.map((d: any) => d.y || 0)) * 1.2 || 100;
  }
}
