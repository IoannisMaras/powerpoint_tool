import {
    Component,
    Input,
    Output,
    EventEmitter,
    ElementRef,
    ViewChild,
    AfterViewInit,
    OnDestroy,
    inject,
    NgZone,
    ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { updateSlideContent, updateSlideImage, updateSlideIcon } from '../../../store/actions/presentation.actions';

@Component({
    selector: 'app-editable-slide-wrapper',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div #container class="relative w-full h-full group">
      <ng-content></ng-content>
    </div>
  `,
    styles: [`
    :host { display: block; width: 100%; height: 100%; }
    .processed { outline: none; }
    .editable-focused { outline: 2px solid #3b82f6 !important; border-radius: 4px; background: rgba(59, 130, 246, 0.05); }
    .asset-hover { cursor: pointer; transition: all 0.2s; }
    .asset-hover:hover { opacity: 0.8; transform: scale(1.02); outline: 2px solid #3b82f6; }
  `]
})
export class EditableSlideWrapperComponent implements AfterViewInit, OnDestroy {
    @Input() slideIndex!: number;
    @Input() slideData: any;

    @Output() onAssetEdit = new EventEmitter<{ type: 'image' | 'icon', dataPath: string, currentUrl: string, prompt?: string }>();

    @ViewChild('container') container!: ElementRef<HTMLDivElement>;

    private store = inject(Store);
    private ngZone = inject(NgZone);
    private cdr = inject(ChangeDetectorRef);

    private observer!: MutationObserver;
    private clickListeners = new Map<Element, () => void>();
    private blurListeners = new Map<Element, () => void>();

    ngAfterViewInit() {
        this.processDOM();

        this.observer = new MutationObserver(() => {
            this.processDOM();
        });

        this.observer.observe(this.container.nativeElement, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    ngOnDestroy() {
        if (this.observer) this.observer.disconnect();
        this.cleanupListeners();
    }

    private processDOM() {
        if (!this.container?.nativeElement) return;

        const task = () => {
            // Find elements that are explicitly marked with data-path or are standard assets
            const elements = this.container.nativeElement.querySelectorAll('img:not(.processed), [data-path]:not(.processed)');

            elements.forEach((el) => {
                this.processAsset(el as HTMLElement);
            });

            // Also catch SVGs that might not have a data-path directly but are inside one
            const svgs = this.container.nativeElement.querySelectorAll('svg:not(.processed)');
            svgs.forEach((svg) => {
                const parentWithData = svg.closest('[data-path]');
                if (parentWithData) {
                    this.processAsset(parentWithData as HTMLElement);
                } else {
                    this.processAsset(svg as HTMLElement);
                }
            });

            // Find text nodes
            const textNodes = this.findTextElementCandidates(this.container.nativeElement);
            textNodes.forEach(node => this.processTextElement(node));
        };

        if (this.ngZone) {
            try { this.ngZone.runOutsideAngular(task); } catch (e) { task(); }
        } else {
            task();
        }
    }

    private processAsset(el: HTMLElement) {
        if (el.classList.contains('processed')) return;
        el.classList.add('processed', 'asset-hover');

        const clickHandler = (e: MouseEvent) => {
            e.stopPropagation();

            let src = '';
            if (el.tagName.toLowerCase() === 'img') {
                src = (el as HTMLImageElement).src;
            } else {
                src = el.getAttribute('data-path') || this.findIconUrl(el);
            }

            const dataPath = this.findDataPath(this.slideData, src);
            if (!dataPath) return;

            this.ngZone.run(() => {
                this.onAssetEdit.emit({
                    type: dataPath.type,
                    dataPath: dataPath.path,
                    currentUrl: src,
                    prompt: dataPath.prompt
                });
            });
        };

        el.addEventListener('click', clickHandler as any);
        this.clickListeners.set(el, () => el.removeEventListener('click', clickHandler as any));
    }

    private processTextElement(el: HTMLElement) {
        if (el.classList.contains('processed')) return;
        el.classList.add('processed');
        el.contentEditable = 'true';

        const originalText = el.innerText.trim();
        const dataPath = this.findDataPath(this.slideData, originalText);

        if (!dataPath) return;

        const blurHandler = () => {
            const newText = el.innerText.trim();
            if (newText !== originalText) {
                this.ngZone.run(() => {
                    this.store.dispatch(updateSlideContent({
                        slideIndex: this.slideIndex,
                        dataPath: dataPath.path,
                        content: newText
                    }));
                });
            }
            el.classList.remove('editable-focused');
        };

        const focusHandler = () => el.classList.add('editable-focused');

        el.addEventListener('blur', blurHandler);
        el.addEventListener('focus', focusHandler);
        this.blurListeners.set(el, () => {
            el.removeEventListener('blur', blurHandler);
            el.removeEventListener('focus', focusHandler);
        });
    }

    private findTextElementCandidates(root: HTMLElement): HTMLElement[] {
        const candidates: HTMLElement[] = [];
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);

        let node;
        while (node = walker.nextNode()) {
            const parent = node.parentElement;
            if (parent && this.isEligibleForEditing(parent)) {
                if (!candidates.includes(parent)) candidates.push(parent);
            }
        }
        return candidates;
    }

    private isEligibleForEditing(el: HTMLElement): boolean {
        const tagName = el.tagName.toLowerCase();
        const skipTags = ['script', 'style', 'img', 'svg', 'button', 'input', 'textarea'];
        if (skipTags.includes(tagName)) return false;

        const text = el.innerText.trim();
        return text.length > 2;
    }

    private findIconUrl(svg: HTMLElement): string {
        const parent = svg.closest('[data-path]');
        return parent?.getAttribute('data-path') || '';
    }

    private findDataPath(data: any, target: string, path = ''): { path: string, type: 'image' | 'icon', prompt?: string } | null {
        if (!data || typeof data !== 'object' || !target) return null;

        for (const [key, value] of Object.entries(data)) {
            const currentPath = path ? `${path}.${key}` : key;

            // Image match
            if (key === '__image_url__' && typeof value === 'string' && target.includes(value)) {
                return { path, type: 'image', prompt: data.__image_prompt__ };
            }
            // Icon match
            if (key === '__icon_url__' && typeof value === 'string' && target.includes(value)) {
                return { path, type: 'icon', prompt: data.__icon_query__ };
            }
            // Text match
            if (typeof value === 'string' && value.trim() === target.trim()) {
                return { path: currentPath, type: 'icon' }; // Fallback type for text
            }

            if (Array.isArray(value)) {
                for (let i = 0; i < value.length; i++) {
                    const result = this.findDataPath(value[i], target, `${currentPath}[${i}]`);
                    if (result) return result;
                }
            } else if (typeof value === 'object') {
                const result = this.findDataPath(value, target, currentPath);
                if (result) return result;
            }
        }
        return null;
    }

    private cleanupListeners() {
        this.clickListeners.forEach(cleanup => cleanup());
        this.blurListeners.forEach(cleanup => cleanup());
        this.clickListeners.clear();
        this.blurListeners.clear();
    }
}
