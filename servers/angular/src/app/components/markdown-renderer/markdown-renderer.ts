import { Component, Input, OnChanges, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { marked } from 'marked';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-markdown-renderer',
  standalone: true,
  template: `
    <div class="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-headings:my-2 dark:prose-invert" [innerHTML]="safeHtml"></div>
  `,
  styles: [],
  encapsulation: ViewEncapsulation.None
})
export class MarkdownRendererComponent implements OnChanges {
  @Input() content: string = '';
  safeHtml: SafeHtml | null = null;

  constructor(private sanitizer: DomSanitizer) { }

  async ngOnChanges(changes: SimpleChanges): Promise<void> {
    if (changes['content']) {
      const parsed = await marked.parse(this.content || '');
      this.safeHtml = this.sanitizer.bypassSecurityTrustHtml(parsed);
    }
  }
}
