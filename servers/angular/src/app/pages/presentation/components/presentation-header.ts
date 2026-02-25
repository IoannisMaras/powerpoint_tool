import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Play, Download, ChevronLeft, Loader2, FileText, FileDown } from 'lucide-angular';
import { Router } from '@angular/router';
import { PresentationGenerationApi } from '../../../services/presentation-generation-api.service';

@Component({
  selector: 'app-presentation-header',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <header class="h-[72px] bg-white border-b border-gray-100 flex items-center justify-between px-6 shadow-sm z-30">
      <div class="flex items-center gap-4">
        <button
          (click)="goBack()"
          class="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
        >
          <lucide-icon name="chevron-left" [size]="20"></lucide-icon>
        </button>
        <div class="flex flex-col">
          <h1 class="text-sm font-bold text-gray-900 truncate max-w-[200px] md:max-w-xs">
            {{ presentationName || 'Untitled Presentation' }}
          </h1>
          <p class="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Editor Mode</p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <button
          class="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#5146E5] text-white text-sm font-bold hover:bg-[#5146E5]/90 transition-all shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50"
          [disabled]="isExporting()"
        >
          <lucide-icon name="play" [size]="16"></lucide-icon>
          <span>Present</span>
        </button>
        
        <div class="relative">
          <button
            (click)="toggleExportMenu($event)"
            [disabled]="isExporting()"
            class="flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-gray-100 text-gray-700 text-sm font-bold hover:bg-gray-50 transition-all active:scale-95 disabled:opacity-50"
          >
            <lucide-icon *ngIf="!isExporting()" name="download" [size]="16"></lucide-icon>
            <lucide-icon *ngIf="isExporting()" name="loader-2" class="animate-spin" [size]="16"></lucide-icon>
            <span>{{ isExporting() ? 'Exporting...' : 'Export' }}</span>
          </button>

          <!-- Export Dropdown -->
          <div *ngIf="showExportMenu()" class="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <button
              (click)="handleExport('pptx')"
              class="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
            >
              <div class="p-1.5 bg-orange-50 text-orange-600 rounded-lg">
                <lucide-icon name="file-down" [size]="16"></lucide-icon>
              </div>
              <div class="flex flex-col items-start">
                <span class="font-bold">PowerPoint</span>
                <span class="text-[10px] text-gray-400">Export as .pptx</span>
              </div>
            </button>
            
            <button
              (click)="handleExport('pdf')"
              class="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors border-t border-gray-50"
            >
              <div class="p-1.5 bg-red-50 text-red-600 rounded-lg">
                <lucide-icon name="file-text" [size]="16"></lucide-icon>
              </div>
              <div class="flex flex-col items-start">
                <span class="font-bold">PDF Document</span>
                <span class="text-[10px] text-gray-400">Export as .pdf</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
  `]
})
export class PresentationHeaderComponent {
  private router = inject(Router);
  private api = inject(PresentationGenerationApi);

  @Input() presentationName: string = '';
  @Input() presentationId: string = '';

  isExporting = signal(false);
  showExportMenu = signal(false);

  constructor() {
    // Close menu on click outside
    window.addEventListener('click', () => {
      if (this.showExportMenu()) this.showExportMenu.set(false);
    });
  }

  goBack() {
    this.router.navigate(['/upload']);
  }

  toggleExportMenu(event: Event) {
    event.stopPropagation();
    this.showExportMenu.update(prev => !prev);
  }

  async handleExport(format: 'pptx' | 'pdf') {
    this.showExportMenu.set(false);
    this.isExporting.set(true);

    try {
      const res = await this.api.exportPresentation(this.presentationId, format);
      if (res.path) {
        // Trigger download
        const link = document.createElement('a');
        link.href = res.path;
        link.download = `${this.presentationName || 'Presentation'}.${format}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export presentation. Please try again.');
    } finally {
      this.isExporting.set(false);
    }
  }
}
