import { Component, Input, OnChanges, SimpleChanges, inject, HostBinding, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { firstValueFrom } from 'rxjs';
import { LucideAngularModule } from 'lucide-angular';

export type RemoteSvgOptions = {
    strokeColor?: string;
    fillColor?: string;
    className?: string;
    title?: string;
    color?: string;
};

@Component({
    selector: 'app-remote-svg-icon',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <span
      class="w-full h-full flex items-center justify-center transition-all duration-200"
      [style.color]="color"
      [attr.aria-label]="title"
      [attr.data-path]="url"
    >
      <lucide-icon
        *ngIf="lucideName; else svgTemplate"
        [name]="lucideName"
        [class]="className"
        [color]="strokeColor === 'currentColor' ? 'currentColor' : (strokeColor || 'currentColor')"
        [strokeWidth]="2.5"
        [style.width]="'100%'"
        [style.height]="'100%'"
      ></lucide-icon>
      
      <ng-template #svgTemplate>
        <div 
          *ngIf="svgMarkup"
          class="w-full h-full flex items-center justify-center"
          [innerHTML]="svgMarkup"
        ></div>
      </ng-template>
    </span>
  `,
    styles: [`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      overflow: hidden;
    }
    ::ng-deep svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    lucide-icon, .lucide {
      width: 100% !important;
      height: 100% !important;
      display: block;
    }
  `]
})
export class RemoteSvgIconComponent implements OnChanges {
    @Input() url?: string;
    @Input() strokeColor?: string;
    @Input() fillColor?: string;
    @Input() className?: string;
    @Input() title?: string;
    @Input() color?: string;

    @HostBinding('class') get hostClasses() {
        return this.className || '';
    }

    lucideName: string | null = null;
    svgMarkup: SafeHtml | null = null;
    private http = inject(HttpClient);
    private sanitizer = inject(DomSanitizer);
    private cdr = inject(ChangeDetectorRef);

    private static svgCache = new Map<string, string>();

    ngOnChanges(changes: SimpleChanges) {
        if (changes['url'] || changes['strokeColor'] || changes['fillColor'] || changes['className'] || changes['color']) {
            this.processIcon();
        }
    }

    private processIcon() {
        this.lucideName = this.mapToLucide(this.url || '', this.title || '');
        console.log(`[RemoteSvgIcon] url: ${this.url}, lucideName: ${this.lucideName}`);

        if (!this.lucideName) {
            this.loadSvg();
        } else {
            this.svgMarkup = null;
            this.cdr.markForCheck();
        }
    }

    private mapToLucide(url: string, query: string): string | null {
        if (!url && !query) return null;

        // Normalize URL to get icon name
        let iconKey = '';
        if (url) {
            const parts = url.split('/');
            const filename = parts[parts.length - 1];
            if (filename) {
                iconKey = filename.replace('-bold.svg', '').replace('.svg', '').toLowerCase();
            }
        }

        const q = (query || '').toLowerCase();

        // Comprehensive mapping
        const mapping: Record<string, string> = {
            'chart-line-up': 'trending-up',
            'chart-line-down': 'trending-down',
            'chart-bar': 'bar-chart',
            'chart-pie': 'pie-chart',
            'chart-donut': 'pie-chart',
            'users-four': 'users',
            'users-three': 'users',
            'users': 'users',
            'user': 'user',
            'headphones': 'headphones',
            'code': 'code',
            'clock': 'clock',
            'briefcase': 'briefcase',
            'map-pin': 'map-pin',
            'phone': 'phone',
            'envelope': 'mail',
            'globe': 'globe',
            'lightbulb': 'lightbulb',
            'rocket': 'rocket',
            'target': 'target',
            'shield': 'shield',
            'credit-card': 'credit-card',
            'bank': 'credit-card',
            'money': 'credit-card',
            'calendar': 'calendar',
            'star': 'star',
            'thumbs-up': 'thumbs-up',
            'thumbs-down': 'thumbs-down',
            'check-circle': 'check-circle-2',
            'check': 'check',
            'x-circle': 'x-circle',
            'x': 'x',
            'warning': 'alert-circle',
            'bell': 'bell',
            'gear': 'settings',
            'settings': 'settings',
            'magnifying-glass': 'search',
            'search': 'search',
            'paper-plane': 'send',
            'house': 'home',
            'home': 'home',
            'info': 'info',
            'question': 'help-circle',
            'plus': 'plus',
            'minus': 'minus',
            'trash': 'trash-2',
            'pencil': 'edit-2',
            'potted-plant': 'flower',
            'flower': 'flower',
            'leaf': 'leaf',
            'cloud': 'cloud',
            'zap': 'zap',
            'activity': 'activity',
            'heart': 'heart',
            'eye': 'eye',
            'share': 'share-2',
            'link': 'link',
            'lock': 'lock',
            'unlock': 'unlock',
            'key': 'key',
            'database': 'database',
            'cpu': 'cpu',
            'terminal': 'terminal',
            'video': 'video',
            'camera': 'camera',
            'microphone': 'mic',
            'music': 'music',
            'map': 'map',
            'flag': 'flag',
            'bookmark': 'bookmark',
            'tag': 'tag'
        };

        if (mapping[iconKey]) return mapping[iconKey];

        // Search in query
        if (q.includes('economy') || q.includes('growth') || q.includes('increase')) return 'trending-up';
        if (q.includes('decrease') || q.includes('fall')) return 'trending-down';
        if (q.includes('team') || q.includes('people') || q.includes('users')) return 'users';
        if (q.includes('support') || q.includes('customer') || q.includes('headset')) return 'headphones';
        if (q.includes('dev') || q.includes('code') || q.includes('software')) return 'code';
        if (q.includes('time') || q.includes('schedule') || q.includes('history')) return 'clock';
        if (q.includes('business') || q.includes('job') || q.includes('work')) return 'briefcase';
        if (q.includes('location') || q.includes('gps') || q.includes('place')) return 'map-pin';
        if (q.includes('phone') || q.includes('call') || q.includes('contact')) return 'phone';
        if (q.includes('email') || q.includes('mail') || q.includes('message')) return 'mail';
        if (q.includes('global') || q.includes('world') || q.includes('international')) return 'globe';
        if (q.includes('idea') || q.includes('light') || q.includes('innovation')) return 'lightbulb';
        if (q.includes('rocket') || q.includes('launch') || q.includes('start')) return 'rocket';
        if (q.includes('target') || q.includes('goal') || q.includes('mission')) return 'target';
        if (q.includes('security') || q.includes('safe') || q.includes('protect')) return 'shield';
        if (q.includes('money') || q.includes('finance') || q.includes('bank') || q.includes('payment')) return 'credit-card';
        if (q.includes('analysis') || q.includes('chart') || q.includes('graph')) return 'bar-chart';
        if (q.includes('success') || q.includes('win') || q.includes('trophy')) return 'award';

        return null;
    }

    private async loadSvg() {
        if (!this.url) {
            this.svgMarkup = this.getFallbackSvg();
            this.cdr.markForCheck();
            return;
        }

        const options: RemoteSvgOptions = {
            strokeColor: this.strokeColor,
            fillColor: this.fillColor,
            className: this.className,
            title: this.title,
            color: this.color
        };

        const cacheKey = `${this.url}|${this.strokeColor}|${this.fillColor}|${this.className}|${this.color}`;
        if (RemoteSvgIconComponent.svgCache.has(cacheKey)) {
            this.svgMarkup = this.sanitizer.bypassSecurityTrustHtml(RemoteSvgIconComponent.svgCache.get(cacheKey)!);
            this.cdr.markForCheck();
            return;
        }

        try {
            const text = await firstValueFrom(this.http.get(this.url, { responseType: 'text' }));
            const transformed = this.transformSvg(text, options);
            RemoteSvgIconComponent.svgCache.set(cacheKey, transformed);
            this.svgMarkup = this.sanitizer.bypassSecurityTrustHtml(transformed);
        } catch (error) {
            console.warn("RemoteSvgIcon load error", error, this.url);
            // If even remote fails, show a basic Lucide icon as last resort
            this.lucideName = 'info';
            this.svgMarkup = null;
        } finally {
            this.cdr.markForCheck();
        }
    }

    private transformSvg(svgText: string, options: RemoteSvgOptions): string {
        try {
            if (!svgText || !svgText.includes('<svg')) return svgText;
            const parser = new DOMParser();
            const doc = parser.parseFromString(svgText, "image/svg+xml");
            const svgEl = doc.querySelector("svg");
            if (!svgEl) return svgText;

            // Reset styles to ensure transparency and proper alignment
            svgEl.style.outline = "none";
            svgEl.style.border = "none";
            svgEl.style.margin = "0";
            svgEl.style.padding = "0";
            svgEl.style.display = "inline-block";
            svgEl.style.verticalAlign = "middle";
            svgEl.style.overflow = "visible";
            svgEl.style.position = "relative";

            if (options.className) svgEl.setAttribute("class", options.className);
            if (options.strokeColor) svgEl.setAttribute("stroke", options.strokeColor);
            // Don't override fill if not provided to keep icon multi-color if it is
            if (options.fillColor !== undefined) svgEl.setAttribute("fill", options.fillColor);

            // Add frame removal logic matching React implementation, but safer
            const viewBox = svgEl.getAttribute("viewBox");
            let vbW = 0, vbH = 0;
            if (viewBox) {
                const parts = viewBox.split(/\s+/).map((n) => Number(n));
                if (parts.length === 4) {
                    vbW = parts[2];
                    vbH = parts[3];
                }
            }

            const rects = Array.from(svgEl.querySelectorAll("rect")).filter((r) => r.parentNode === svgEl);
            rects.forEach((r) => {
                const wAttr = r.getAttribute("width") || "";
                const hAttr = r.getAttribute("height") || "";
                const fill = r.getAttribute("fill");
                const stroke = r.getAttribute("stroke");

                const w = Number(wAttr);
                const h = Number(hAttr);

                const isFullSize = (wAttr === "100%" || wAttr === "256" || (vbW > 0 && Math.abs(w - vbW) < 2));
                const isFullHeight = (hAttr === "100%" || hAttr === "256" || (vbH > 0 && Math.abs(h - vbH) < 2));

                const noFill = (!fill || fill === "none" || fill === "transparent");
                const noStroke = (!stroke || stroke === "none" || stroke === "transparent");

                if (noFill && noStroke && isFullSize && isFullHeight) {
                    r.parentElement?.removeChild(r);
                }
            });

            return svgEl.outerHTML;
        } catch {
            return svgText;
        }
    }

    private getFallbackSvg(): SafeHtml {
        const stroke = this.strokeColor || "currentColor";
        const fill = this.fillColor ?? "none";
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' stroke='${stroke}' fill='${fill}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10' opacity='0.2'></circle></svg>`;
        return this.sanitizer.bypassSecurityTrustHtml(svg);
    }
}
