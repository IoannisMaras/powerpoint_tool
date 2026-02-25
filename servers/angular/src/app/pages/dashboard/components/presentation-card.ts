import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, MoreVertical, Trash2, Download, FileText, Loader2, FileDown } from 'lucide-angular';
import { DashboardApiService, PresentationResponse } from '../../../services/dashboard-api.service';
import { PresentationGenerationApi } from '../../../services/presentation-generation-api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-presentation-card',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div
      (click)="onPreview()"
      class="bg-white rounded-xl cursor-pointer overflow-hidden p-4 border border-gray-200 shadow-sm hover:shadow-md transition-all group relative"
    >
      <div class="space-y-4">
        <!-- Date and Top Actions -->
        <div class="flex items-center justify-between">
          <p class="text-gray-400 text-xs font-medium">
            {{ presentation.created_at | date:'shortDate' }}
          </p>
          
          <div class="relative">
            <button 
              (click)="toggleMenu($event)"
              class="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors"
            >
              <lucide-icon *ngIf="!isExporting()" name="more-vertical" [size]="16"></lucide-icon>
              <lucide-icon *ngIf="isExporting()" name="loader-2" class="animate-spin text-indigo-500" [size]="16"></lucide-icon>
            </button>
            
            <!-- Simple Dropdown -->
            <div *ngIf="showMenu" class="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 py-1 min-w-[160px] overflow-hidden">
              <button
                (click)="handleExport($event, 'pptx')"
                class="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
              >
                <lucide-icon name="file-down" [size]="14"></lucide-icon>
                <span>Export PPTX</span>
              </button>
              
              <button
                (click)="handleExport($event, 'pdf')"
                class="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors border-b border-gray-50"
              >
                <lucide-icon name="file-text" [size]="14"></lucide-icon>
                <span>Export PDF</span>
              </button>

              <button
                (click)="onDelete($event)"
                class="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <lucide-icon name="trash-2" [size]="14"></lucide-icon>
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Thumbnail Placeholder -->
        <div class="bg-gray-50 border border-gray-100 aspect-video rounded-lg relative overflow-hidden flex items-center justify-center group-hover:bg-gray-100/50 transition-colors">
          <div *ngIf="!presentation.thumbnail" class="text-gray-300">
             <lucide-icon name="file-text" [size]="40"></lucide-icon>
          </div>
          <img *ngIf="presentation.thumbnail" [src]="presentation.thumbnail" class="w-full h-full object-cover" />
          
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
        </div>

        <!-- Title and Info -->
        <div class="flex items-start gap-3">
          <div class="mt-1 p-1 bg-indigo-50 text-indigo-600 rounded">
            <lucide-icon name="file-text" [size]="14"></lucide-icon>
          </div>
          <div class="flex-grow">
            <h4 class="text-sm font-semibold text-gray-800 line-clamp-2 leading-tight">
              {{ presentation.title || 'Untitled Presentation' }}
            </h4>
            <p class="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-bold">
              {{ presentation.n_slides }} Slides
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class PresentationCardComponent {
  @Input() presentation!: PresentationResponse;
  @Output() onDeleted = new EventEmitter<string>();

  private dashboardApi = inject(DashboardApiService);
  private presentationApi = inject(PresentationGenerationApi);
  private router = inject(Router);

  showMenu = false;
  isExporting = signal(false);

  toggleMenu(event: Event) {
    event.stopPropagation();
    this.showMenu = !this.showMenu;
  }

  onPreview() {
    this.router.navigate(['/presentation'], { queryParams: { id: this.presentation.id } });
  }

  async handleExport(event: Event, format: 'pptx' | 'pdf') {
    event.stopPropagation();
    this.showMenu = false;
    this.isExporting.set(true);

    try {
      const res = await this.presentationApi.exportPresentation(this.presentation.id, format);
      if (res.path) {
        const link = document.createElement('a');
        link.href = res.path;
        link.download = `${this.presentation.title || 'Presentation'}.${format}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export presentation.');
    } finally {
      this.isExporting.set(false);
    }
  }

  async onDelete(event: Event) {
    event.stopPropagation();
    this.showMenu = false;

    if (confirm('Are you sure you want to delete this presentation?')) {
      const res: any = await this.dashboardApi.deletePresentation(this.presentation.id);
      if (res.success) {
        this.onDeleted.emit(this.presentation.id);
      } else {
        alert(res.message);
      }
    }
  }

  constructor() {
    window.addEventListener('click', () => {
      this.showMenu = false;
    });
  }
}
