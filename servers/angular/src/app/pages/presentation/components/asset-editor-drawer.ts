import { Component, Input, Output, EventEmitter, inject, signal, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Wand2, Upload, Loader2, Trash2, X, Image as ImageIcon, Search } from 'lucide-angular';
import { PresentationGenerationApi } from '../../../services/presentation-generation-api.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-asset-editor-drawer',
    standalone: true,
    imports: [CommonModule, LucideAngularModule, FormsModule],
    template: `
    <div 
      class="fixed inset-0 z-[100] flex justify-end transition-opacity duration-300"
      [class.opacity-0]="!isOpen"
      [class.pointer-events-none]="!isOpen"
    >
      <!-- Backdrop -->
      <div 
        class="absolute inset-0 bg-black/20 backdrop-blur-sm"
        (click)="onClose.emit()"
      ></div>

      <!-- Drawer Content -->
      <div 
        class="relative w-[500px] bg-white h-full shadow-2xl flex flex-col transform transition-transform duration-300 ease-out"
        [class.translate-x-full]="!isOpen"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div class="px-6 py-4 border-b flex items-center justify-between bg-gray-50">
          <h2 class="text-lg font-bold flex items-center gap-2">
             <lucide-icon [name]="type === 'image' ? 'image' : 'search'" [size]="20"></lucide-icon>
             Update {{ type === 'image' ? 'Image' : 'Icon' }}
          </h2>
          <button (click)="onClose.emit()" class="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <lucide-icon name="x" [size]="20"></lucide-icon>
          </button>
        </div>

        <!-- Tabs -->
        <div class="flex border-b">
           <button 
             *ngFor="let tab of tabs"
             (click)="activeTab = tab.id"
             class="flex-1 py-3 text-sm font-medium transition-colors relative"
             [class.text-blue-600]="activeTab === tab.id"
             [class.text-gray-500]="activeTab !== tab.id"
           >
             {{ tab.label }}
             <div *ngIf="activeTab === tab.id" class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
           </button>
        </div>

        <!-- Content -->
        <div class="flex-grow overflow-y-auto p-6 custom_scrollbar">
          
          <!-- AI Generate Tab -->
          <div *ngIf="activeTab === 'generate'" class="space-y-6">
            <div class="space-y-2">
              <label class="text-sm font-semibold text-gray-700">Prompt Description</label>
              <textarea 
                [(ngModel)]="prompt"
                placeholder="Describe what you want to generate..." 
                class="w-full h-32 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none text-sm"
              ></textarea>
            </div>

            <button 
              (click)="generateImage()"
              [disabled]="isGenerating || !prompt"
              class="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <lucide-icon *ngIf="!isGenerating" name="wand-2" [size]="18"></lucide-icon>
              <lucide-icon *ngIf="isGenerating" name="loader-2" class="animate-spin" [size]="18"></lucide-icon>
              {{ isGenerating ? 'Generating...' : 'Generate with AI' }}
            </button>

            <!-- Results -->
            <div *ngIf="previewImage" class="space-y-3">
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">Preview Result</p>
              <div 
                (click)="selectImage(previewImage)"
                class="aspect-video bg-gray-100 rounded-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-blue-500 transition-all group relative"
              >
                <img [src]="previewImage" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                   <span class="bg-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">Use This Image</span>
                </div>
              </div>
            </div>

            <!-- History -->
            <div *ngIf="history.length > 0" class="space-y-4 pt-4 border-t">
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">Previous Generations</p>
              <div class="grid grid-cols-2 gap-4">
                <div 
                  *ngFor="let item of history"
                  (click)="selectImage(item.path)"
                  class="aspect-square bg-gray-50 rounded-lg overflow-hidden cursor-pointer border hover:border-blue-500 transition-all"
                >
                  <img [src]="item.path" class="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>

          <!-- Upload Tab -->
          <div *ngIf="activeTab === 'upload'" class="space-y-6">
            <div 
              class="border-2 border-dashed border-gray-200 rounded-2xl p-10 flex flex-col items-center justify-center gap-4 hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group"
              (click)="fileInput.click()"
            >
              <input #fileInput type="file" class="hidden" (change)="onFileChange($event)" accept="image/*" />
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                <lucide-icon name="upload" [size]="32"></lucide-icon>
              </div>
              <div class="text-center">
                <p class="font-bold text-gray-700">Click to upload</p>
                <p class="text-sm text-gray-400">or drag and drop an image here</p>
              </div>
            </div>
          </div>

          <!-- Icon Search Tab -->
          <div *ngIf="activeTab === 'search'" class="space-y-6">
             <div class="relative">
                <input 
                  [(ngModel)]="searchQuery"
                  (keyup.enter)="searchIcons()"
                  placeholder="Search for icons (e.g. 'rocket', 'brain')..." 
                  class="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
                <lucide-icon name="search" class="absolute left-3 top-3.5 text-gray-400" [size]="18"></lucide-icon>
             </div>

             <div *ngIf="isSearching" class="flex justify-center p-12">
               <lucide-icon name="loader-2" class="animate-spin text-blue-600" [size]="32"></lucide-icon>
             </div>

             <div class="grid grid-cols-4 gap-4">
               <div 
                 *ngFor="let iconUrl of iconResults"
                 (click)="selectIcon(iconUrl)"
                 class="aspect-square bg-gray-50 rounded-xl border flex items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all p-3"
               >
                 <img [src]="iconUrl" class="max-w-full max-h-full" />
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  `,
    styles: [`
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .custom_scrollbar::-webkit-scrollbar { width: 6px; }
    .custom_scrollbar::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 10px; }
  `]
})
export class AssetEditorDrawerComponent {
    @Input() isOpen = false;
    @Input() type: 'image' | 'icon' = 'image';
    @Input() initialPrompt = '';
    @Output() onClose = new EventEmitter<void>();
    @Output() onSelect = new EventEmitter<{ url: string, prompt?: string }>();

    private api = inject(PresentationGenerationApi);
    private cdr = inject(ChangeDetectorRef);

    activeTab = 'generate';
    prompt = '';
    searchQuery = '';
    previewImage: string | null = null;
    history: any[] = [];
    iconResults: any[] = [];

    isGenerating = false;
    isSearching = false;

    get tabs() {
        if (this.type === 'image') {
            return [
                { id: 'generate', label: 'AI Generate' },
                { id: 'upload', label: 'Upload' }
            ];
        }
        return [
            { id: 'search', label: 'Search' }
        ];
    }

    ngOnChanges() {
        if (this.isOpen) {
            this.prompt = this.initialPrompt;
            this.searchQuery = this.initialPrompt;
            this.activeTab = this.type === 'image' ? 'generate' : 'search';

            if (this.type === 'icon' && this.searchQuery) {
                this.searchIcons();
            }
            if (this.type === 'image') {
                this.loadHistory();
            }
            this.cdr.detectChanges();
        }
    }

    async loadHistory() {
        try {
            this.history = await this.api.getPreviousGeneratedImages();
            this.cdr.detectChanges();
        } catch (e) {
            console.error('History failed:', e);
        }
    }

    async generateImage() {
        if (!this.prompt) return;
        this.previewImage = null;
        this.isGenerating = true;
        this.cdr.detectChanges();
        try {
            this.previewImage = await this.api.generateImage({ prompt: this.prompt });
        } catch (e) {
            console.error('Generation failed:', e);
        } finally {
            this.isGenerating = false;
            this.cdr.detectChanges();
        }
    }

    async searchIcons() {
        const query = (this.searchQuery || this.prompt || 'business').trim();
        this.iconResults = [];
        this.isSearching = true;
        this.cdr.detectChanges();
        try {
            const res = await this.api.searchIcons({ query, limit: 20 });
            this.iconResults = res || [];
        } catch (e) {
            console.error('Search failed:', e);
        } finally {
            this.isSearching = false;
            this.cdr.detectChanges();
        }
    }

    async onFileChange(event: any) {
        const file = event.target.files?.[0];
        if (!file) return;

        // In a real app we'd upload this file via API
        // For now let's just use it as a local URL or implement upload if API exists
        const url = URL.createObjectURL(file);
        this.selectImage(url);
    }

    selectImage(url: string) {
        this.onSelect.emit({ url, prompt: this.prompt });
        this.onClose.emit();
    }

    selectIcon(url: string) {
        this.onSelect.emit({ url, prompt: this.searchQuery });
        this.onClose.emit();
    }
}
