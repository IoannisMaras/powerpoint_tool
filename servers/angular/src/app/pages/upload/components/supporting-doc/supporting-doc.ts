import { Component, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, File, X, Upload } from 'lucide-angular';

@Component({
    selector: 'app-supporting-doc',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="supporting-doc">
      <h2 class="doc-title">Supporting Documents</h2>
      <div
        class="drop-zone"
        [class.dragging]="isDragging"
        (click)="fileInput.click()"
        (dragover)="onDragOver($event)"
        (dragleave)="onDragLeave($event)"
        (drop)="onDrop($event)"
      >
        <div class="drop-content">
          <i-lucide [img]="UploadIcon" [size]="48" class="upload-icon" [class.dragging]="isDragging"></i-lucide>
          <p class="drop-text">
            {{ isDragging ? 'Drop your file here' : 'Drag and drop your file here or click below button' }}
          </p>
          <p class="drop-hint">Supports PDFs, Text files, PPTX, DOCX</p>
          <input
            #fileInput
            type="file"
            accept=".pdf,.txt,.pptx,.docx"
            (change)="onFileInput($event)"
            class="hidden-input"
            multiple
            data-testid="file-upload-input"
          />
          <button class="choose-btn" (click)="onChooseClick($event)">Choose Files</button>
        </div>

        @if (files.length > 0) {
          <div class="file-list-container">
            <div class="file-list-header">
              <h3>Selected Files ({{ files.length }})</h3>
            </div>
            <div class="file-grid" data-testid="file-list">
              @for (file of filesWithIds; track file.id) {
                <div class="file-card">
                  <div class="file-card-icon">
                    <i-lucide [img]="FileIcon" [size]="32" class="file-icon"></i-lucide>
                    <button class="remove-btn" (click)="removeFile($event, file.id)">
                      <i-lucide [img]="XIcon" [size]="16"></i-lucide>
                    </button>
                  </div>
                  <div class="file-card-info">
                    <p class="file-name">{{ file.name || 'Unnamed File' }}</p>
                    <p class="file-size">{{ formatFileSize(file.size) }}</p>
                  </div>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
    styles: [`
    .supporting-doc { width: 100%; }
    .doc-title {
      color: #444;
      padding-top: 16px;
      font-size: 18px;
      margin-bottom: 16px;
      font-weight: 500;
    }
    .drop-zone {
      width: 100%;
      border: 2px dashed #9ca3af;
      border-radius: 8px;
      transition: all 0.3s ease;
      background: white;
      min-height: 300px;
      display: flex;
      flex-direction: column;
      margin-bottom: 32px;
      cursor: pointer;
    }
    .drop-zone.dragging {
      border-color: #a855f7;
      background: #faf5ff;
    }
    .drop-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .upload-icon { color: #9ca3af; margin-bottom: 16px; }
    .upload-icon.dragging { color: #a855f7; }
    .drop-text { color: #4b5563; text-align: center; margin-bottom: 8px; }
    .drop-hint { color: #9ca3af; font-size: 14px; text-align: center; margin-bottom: 16px; }
    .hidden-input { display: none; }
    .choose-btn {
      padding: 8px 24px;
      background: #9333ea;
      color: white;
      border: none;
      border-radius: 99px;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .choose-btn:hover { background: #7e22ce; }
    .file-list-container {
      border-top: 1px solid #e5e7eb;
      background: #f9fafb;
      border-radius: 0 0 8px 8px;
    }
    .file-list-header {
      padding: 16px 16px 12px;
    }
    .file-list-header h3 {
      font-size: 14px;
      font-weight: 500;
      color: #374151;
      margin: 0;
    }
    .file-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      padding: 0 16px 16px;
    }
    @media (min-width: 768px) {
      .file-grid { grid-template-columns: repeat(3, 1fr); }
    }
    @media (min-width: 1024px) {
      .file-grid { grid-template-columns: repeat(5, 1fr); }
    }
    .file-card {
      background: white;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      overflow: hidden;
      transition: border-color 0.2s;
    }
    .file-card:hover { border-color: #e9d5ff; }
    .file-card-icon {
      padding: 16px;
      background: #faf5ff;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      transition: background-color 0.2s;
    }
    .file-card:hover .file-card-icon { background: #f3e8ff; }
    .file-icon { color: #9333ea; }
    .remove-btn {
      position: absolute;
      top: 4px;
      right: 8px;
      padding: 6px;
      background: rgba(255,255,255,0.8);
      backdrop-filter: blur(4px);
      border-radius: 50%;
      border: none;
      color: #6b7280;
      cursor: pointer;
      box-shadow: 0 1px 2px rgba(0,0,0,0.1);
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .remove-btn:hover { color: #ef4444; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    .file-card-info { padding: 12px; position: relative; }
    .file-name {
      font-size: 14px;
      font-weight: 500;
      color: #374151;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin: 0 0 4px;
      padding-right: 8px;
    }
    .file-size { font-size: 12px; color: #6b7280; margin: 0; }
  `]
})
export class SupportingDocComponent {
    @Input() files: File[] = [];
    @Output() filesChange = new EventEmitter<File[]>();
    @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

    isDragging = false;
    readonly UploadIcon = Upload;
    readonly FileIcon = File;
    readonly XIcon = X;

    private readonly validTypes = [
        'application/pdf',
        'text/plain',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    get filesWithIds(): (File & { id: string })[] {
        return this.files.map(file => {
            const f = file as File & { id: string };
            (f as any).id = `${file.name || 'unnamed'}-${file.lastModified || Date.now()}-${file.size || 0}`;
            return f;
        });
    }

    formatFileSize(bytes: number): string {
        if (!bytes || bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    onDragOver(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging = true;
    }

    onDragLeave(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging = false;
    }

    onDrop(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging = false;

        const droppedFiles = Array.from(event.dataTransfer?.files || []);
        const invalidFiles = droppedFiles.filter(f => !this.validTypes.includes(f.type));
        if (invalidFiles.length > 0) {
            alert('Please upload only PDF, TXT, PPTX, or DOCX files');
            return;
        }

        const hasPdf = this.files.some(f => f.type === 'application/pdf');
        if (hasPdf && droppedFiles.some(f => f.type === 'application/pdf')) {
            alert('Multiple PDF files are not allowed');
            return;
        }

        const validFiles = droppedFiles.filter(f => !(hasPdf && f.type === 'application/pdf'));
        if (validFiles.length > 0) {
            this.filesChange.emit([...this.files, ...validFiles]);
        }
    }

    onFileInput(event: Event) {
        const input = event.target as HTMLInputElement;
        const selectedFiles = Array.from(input.files || []);
        const hasPdf = this.files.some(f => f.type === 'application/pdf');
        const validFiles = selectedFiles.filter(f => !(hasPdf && f.type === 'application/pdf'));
        if (validFiles.length > 0) {
            this.filesChange.emit([...this.files, ...validFiles]);
        }
        input.value = '';
    }

    onChooseClick(event: Event) {
        event.stopPropagation();
        this.fileInput.nativeElement.click();
    }

    removeFile(event: Event, fileId: string) {
        event.stopPropagation();
        const updated = this.files.filter(file => {
            const id = `${file.name || 'unnamed'}-${file.lastModified || Date.now()}-${file.size || 0}`;
            return id !== fileId;
        });
        this.filesChange.emit(updated);
    }
}
