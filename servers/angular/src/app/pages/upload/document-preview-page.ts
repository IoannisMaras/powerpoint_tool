import { Component, OnInit, inject, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { LucideAngularModule, ChevronRight, PanelRightOpen, X } from 'lucide-angular';
import { HeaderComponent } from '../../components/header/header';
import { OverlayLoaderComponent } from '../../components/overlay-loader/overlay-loader';
import { MarkdownRendererComponent } from '../../components/markdown-renderer/markdown-renderer';
import { PresentationGenerationApi } from '../../services/presentation-generation-api.service';
import { ConfigApiService } from '../../services/config-api.service';
import { getIconFromFile } from '../../utils/others';
import * as PresentationActions from '../../store/actions/presentation.actions';

interface LoadingState {
    message: string;
    show: boolean;
    duration: number;
    progress: boolean;
}

interface TextContents {
    [key: string]: string;
}

@Component({
    selector: 'app-document-preview-page',
    standalone: true,
    imports: [
        CommonModule,
        LucideAngularModule,
        HeaderComponent,
        OverlayLoaderComponent,
        MarkdownRendererComponent,
    ],
    template: `
    <div class="bg-white/90 min-h-screen flex flex-col w-full">
      <app-overlay-loader
        [show]="showLoading().show"
        [text]="showLoading().message"
        [showProgress]="showLoading().progress"
        [duration]="showLoading().duration"
      ></app-overlay-loader>

      <app-header></app-header>

      <div class="flex mt-6 gap-4 font-instrument_sans px-4">
        <!-- Open Sidebar Button -->
        <div *ngIf="!isSidebarOpen()" class="fixed left-4 top-1/2 -translate-y-1/2 z-50">
          <button
            (click)="isSidebarOpen.set(true)"
            class="bg-[#5146E5] text-white p-3 shadow-lg rounded-md hover:bg-[#5146E5]/90 transition-colors"
          >
            <lucide-icon name="panel-right-open" class="text-white" [size]="20"></lucide-icon>
          </button>
        </div>

        <!-- Sidebar -->
        <aside
          *ngIf="isSidebarOpen()"
          class="border-r border-gray-200 fixed xl:relative w-full z-50 xl:z-auto
          transition-all duration-300 bg-white ease-in-out max-w-[200px] md:max-w-[300px] h-[85vh] rounded-md p-5 shadow-sm"
        >
          <div class="flex justify-between items-center mb-4">
            <p class="text-xs text-[#2E2E2E] opacity-70 font-semibold uppercase tracking-wider">Documents</p>
            <lucide-icon
              name="x"
              (click)="isSidebarOpen.set(false)"
              class="text-black cursor-pointer hover:text-gray-600"
              [size]="20"
            ></lucide-icon>
          </div>

          <div class="flex flex-col gap-2 mt-6 overflow-y-auto max-h-[70vh] custom_scrollbar">
            <div
              *ngFor="let docName of documentKeys()"
              (click)="selectDocument(docName)"
              class="flex p-3 rounded-md gap-3 items-center cursor-pointer transition-all border"
              [class.border-blue-500]="selectedDocument() === docName"
              [class.bg-blue-50]="selectedDocument() === docName"
              [class.border-transparent]="selectedDocument() !== docName"
              [class.hover:bg-gray-50]="selectedDocument() !== docName"
            >
              <img
                class="h-6 w-6 object-contain"
                [src]="getIconFromFile(docName)"
                alt="Doc icon"
              />
              <span class="text-sm text-[#2E2E2E] overflow-hidden text-ellipsis whitespace-nowrap">
                {{ docName.split('/').pop() }}
              </span>
            </div>
          </div>
        </aside>

        <!-- Content Area -->
        <main class="bg-white w-full mx-2 sm:mx-4 h-[calc(100vh-140px)] custom_scrollbar rounded-md shadow-sm overflow-y-auto py-8 px-10 border border-gray-100">
          <div *ngIf="selectedDocument()" class="max-w-4xl mx-auto">
            <h1 class="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Content Preview</h1>
            <div *ngIf="isDownloading(selectedDocument()!)" class="animate-pulse space-y-4">
              <div class="h-4 bg-gray-200 rounded w-3/4"></div>
              <div class="h-4 bg-gray-200 rounded"></div>
              <div class="h-4 bg-gray-200 rounded w-5/6"></div>
              <div class="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
            <app-markdown-renderer
              *ngIf="!isDownloading(selectedDocument()!)"
              [content]="textContents()[selectedDocument()!] || ''"
            ></app-markdown-renderer>
          </div>

          <div *ngIf="!selectedDocument()" class="flex flex-col items-center justify-center h-full text-gray-400">
            <p class="text-lg">Select a document to preview its content</p>
          </div>
        </main>

        <!-- Floating Next Button -->
        <div class="fixed bottom-8 right-8">
          <button
            (click)="handleNext()"
            class="flex items-center gap-3 px-10 py-4 rounded-full text-lg bg-[#5146E5] hover:bg-[#5146E5]/90 transition-all shadow-xl hover:scale-105"
          >
            <span class="text-white font-bold tracking-wide">Generate Presentation</span>
            <lucide-icon name="chevron-right" class="text-white" [size]="24"></lucide-icon>
          </button>
        </div>
      </div>
    </div>
  `,
    styles: [`
    :host {
      display: block;
    }
  `]
})
export class DocumentPreviewPage implements OnInit {
    private store = inject(Store);
    private router = inject(Router);
    private pptApi = inject(PresentationGenerationApi);
    private configApi = inject(ConfigApiService);

    // State
    isSidebarOpen = signal(true);
    showLoading = signal<LoadingState>({
        message: "",
        show: false,
        duration: 10,
        progress: false,
    });
    textContents = signal<TextContents>({});
    selectedDocument = signal<string | null>(null);
    downloadingDocuments = signal<string[]>([]);

    // Computed
    configState = this.store.selectSignal((state: any) => state.pptGenUpload.config);
    filesState = this.store.selectSignal((state: any) => state.pptGenUpload.files);

    fileItems = computed(() => {
        const files = this.filesState();
        if (!files || !Array.isArray(files) || files.length === 0) return [];
        return files.flat().filter((item: any) => item && item.name && item.file_path);
    });

    documentKeys = computed(() => this.fileItems().map(f => f.name));

    constructor() {
        // Initial content loading effect
        effect(() => {
            const keys = this.documentKeys();
            if (keys.length > 0 && !this.selectedDocument()) {
                this.selectedDocument.set(keys[0]);
                this.loadMissingTexts();
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit() {
        // Already handled by effect above
    }

    getIconFromFile(name: string) {
        return getIconFromFile(name);
    }

    selectDocument(key: string) {
        this.selectedDocument.set(key);
        this.loadMissingTexts();
    }

    isDownloading(key: string) {
        return this.downloadingDocuments().includes(key);
    }

    private async loadMissingTexts() {
        const keys = this.documentKeys();
        const currentTexts = this.textContents();
        const newDocsToFetch: string[] = [];
        const promises: Promise<any>[] = [];

        keys.forEach(key => {
            if (!currentTexts[key]) {
                const item = this.fileItems().find(f => f.name === key);
                if (item) {
                    newDocsToFetch.push(key);
                    promises.push(this.configApi.readFile(item.file_path));
                }
            }
        });

        if (promises.length > 0) {
            this.downloadingDocuments.update(prev => [...prev, ...newDocsToFetch]);
            try {
                const results = await Promise.all(promises);
                this.textContents.update(prev => {
                    const updated = { ...prev };
                    newDocsToFetch.forEach((key, i) => {
                        updated[key] = results[i].content || '';
                    });
                    return updated;
                });
            } catch (error) {
                console.error('Error reading files:', error);
            } finally {
                this.downloadingDocuments.update(prev =>
                    prev.filter(d => !newDocsToFetch.includes(d))
                );
            }
        }
    }

    async handleNext() {
        const config = this.configState();
        const items = this.fileItems();

        this.showLoading.set({
            message: "Generating presentation outline...",
            show: true,
            duration: 40,
            progress: true,
        });

        try {
            const filePaths = items.map(f => f.file_path);
            const response = await this.pptApi.createPresentation({
                content: config?.prompt ?? "",
                n_slides: config?.slides ? parseInt(config.slides) : null,
                file_paths: filePaths,
                language: config?.language ?? "",
                tone: config?.tone,
                verbosity: config?.verbosity,
                instructions: config?.instructions || null,
                include_table_of_contents: !!config?.includeTableOfContents,
                include_title_slide: !!config?.includeTitleSlide,
                web_search: !!config?.webSearch,
            });

            this.store.dispatch(PresentationActions.setPresentationId({ id: response.id }));
            this.router.navigate(['/outline']);
        } catch (error) {
            console.error('Presentation creation failed:', error);
            this.showLoading.set({
                message: "Failed to create presentation. Please try again.",
                show: true,
                duration: 5,
                progress: false,
            });
        } finally {
            setTimeout(() => {
                this.showLoading.update(prev => ({ ...prev, show: false }));
            }, 3000);
        }
    }
}
