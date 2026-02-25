import { Component, Input, Output, EventEmitter, HostListener, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PresentationConfig, LanguageType, ToneType, VerbosityType } from '../../../../models/upload.model';
import { LucideAngularModule, Check, ChevronsUpDown, SlidersHorizontal } from 'lucide-angular';

const SLIDE_OPTIONS = ['5', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'];

@Component({
    selector: 'app-configuration-selects',
    standalone: true,
    imports: [CommonModule, FormsModule, LucideAngularModule],
    template: `
    <div class="config-row">
      <!-- Slide Count Select -->
      <div class="select-wrapper" (clickOutside)="slidesOpen = false">
        <button class="select-trigger blue-bg" (click)="slidesOpen = !slidesOpen" data-testid="slides-select">
          <span>{{ config.slides ? config.slides + ' slides' : 'Select Slides' }}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        @if (slidesOpen) {
          <div class="dropdown slides-dropdown" (click)="$event.stopPropagation()">
            <div class="custom-input-row">
              <input
                type="text"
                inputmode="numeric"
                [value]="customSlideInput"
                (input)="onCustomSlideInput($event)"
                (keydown.enter)="applyCustomSlide()"
                (blur)="applyCustomSlide()"
                placeholder="--"
                class="custom-input"
              />
              <span class="custom-label">slides</span>
            </div>
            <div class="dropdown-divider"></div>
            @for (opt of slideOptions; track opt) {
              <button
                class="dropdown-item"
                [class.selected]="config.slides === opt"
                (click)="selectSlides(opt)"
              >
                {{ opt }} slides
              </button>
            }
          </div>
        }
      </div>

      <!-- Language Select -->
      <div class="select-wrapper">
        <button class="select-trigger blue-bg lang-trigger" (click)="langOpen = !langOpen" data-testid="language-select">
          <span class="lang-text">{{ config.language || 'Select language' }}</span>
          <i-lucide [img]="ChevronsUpDown" [size]="16" class="chevron-icon"></i-lucide>
        </button>
        @if (langOpen) {
          <div class="dropdown lang-dropdown" (click)="$event.stopPropagation()">
            <div class="search-container">
              <input
                type="text"
                [(ngModel)]="langSearch"
                placeholder="Search language..."
                class="search-input"
              />
            </div>
            <div class="dropdown-scroll">
              @for (lang of filteredLanguages; track lang) {
                <button
                  class="dropdown-item lang-item"
                  (click)="selectLanguage(lang)"
                >
                  <span class="check-mark" [class.visible]="config.language === lang">
                    <i-lucide [img]="Check" [size]="16"></i-lucide>
                  </span>
                  {{ lang }}
                </button>
              }
              @if (filteredLanguages.length === 0) {
                <div class="no-results">No language found.</div>
              }
            </div>
          </div>
        }
      </div>

      <!-- Advanced Settings Button -->
      <button class="advanced-btn blue-bg" (click)="advancedOpen = true" title="Advanced settings">
        <i-lucide [img]="SlidersHorizontal" [size]="16"></i-lucide>
      </button>
    </div>

    <!-- Advanced Settings Modal -->
    @if (advancedOpen) {
      <div class="modal-overlay" (click)="advancedOpen = false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Advanced settings</h2>
            <button class="modal-close" (click)="advancedOpen = false">&times;</button>
          </div>
          <div class="modal-body">
            <div class="settings-grid">
              <!-- Tone -->
              <div class="setting-group">
                <label class="setting-label">Tone</label>
                <p class="setting-hint">Controls the writing style (e.g., casual, professional, funny).</p>
                <select [(ngModel)]="advancedDraft.tone" class="setting-select">
                  @for (tone of toneOptions; track tone) {
                    <option [value]="tone">{{ tone }}</option>
                  }
                </select>
              </div>

              <!-- Verbosity -->
              <div class="setting-group">
                <label class="setting-label">Verbosity</label>
                <p class="setting-hint">Controls how detailed slide descriptions are: concise, standard, or text-heavy.</p>
                <select [(ngModel)]="advancedDraft.verbosity" class="setting-select">
                  @for (v of verbosityOptions; track v) {
                    <option [value]="v">{{ v }}</option>
                  }
                </select>
              </div>

              <!-- Table of Contents Toggle -->
              <div class="toggle-card">
                <div class="toggle-row">
                  <label class="setting-label">Include table of contents</label>
                  <label class="toggle-switch">
                    <input type="checkbox" [(ngModel)]="advancedDraft.includeTableOfContents" />
                    <span class="toggle-slider"></span>
                  </label>
                </div>
                <p class="toggle-hint">Add an index slide summarizing sections (requires 3+ slides).</p>
              </div>

              <!-- Title Slide Toggle -->
              <div class="toggle-card">
                <div class="toggle-row">
                  <label class="setting-label">Title slide</label>
                  <label class="toggle-switch">
                    <input type="checkbox" [(ngModel)]="advancedDraft.includeTitleSlide" />
                    <span class="toggle-slider"></span>
                  </label>
                </div>
                <p class="toggle-hint">Include a title slide as the first slide.</p>
              </div>

              <!-- Web Search Toggle -->
              <div class="toggle-card">
                <div class="toggle-row">
                  <label class="setting-label">Web search</label>
                  <label class="toggle-switch">
                    <input type="checkbox" [(ngModel)]="advancedDraft.webSearch" />
                    <span class="toggle-slider"></span>
                  </label>
                </div>
                <p class="toggle-hint">Allow the model to consult the web for fresher facts.</p>
              </div>

              <!-- Instructions -->
              <div class="setting-group full-width">
                <label class="setting-label">Instructions</label>
                <p class="setting-hint">Optional guidance for the AI. These override defaults except format constraints.</p>
                <textarea
                  [(ngModel)]="advancedDraft.instructions"
                  rows="4"
                  placeholder="Example: Focus on enterprise buyers, emphasize ROI and security compliance. Keep slides data-driven, avoid jargon, and include a short call-to-action on the final slide."
                  class="setting-textarea"
                ></textarea>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-outline" (click)="advancedOpen = false">Cancel</button>
            <button class="btn-primary" (click)="saveAdvanced()">Save</button>
          </div>
        </div>
      </div>
    }
  `,
    styles: [`
    .config-row {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: center;
      order: 1;
    }
    .select-wrapper { position: relative; }
    .select-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 6px;
      border: 1px solid #bfdbfe;
      background: #dbeafe;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      min-width: 160px;
      transition: all 0.15s;
    }
    .select-trigger:hover { background: #bfdbfe; }
    .blue-bg { background: #dbeafe; border-color: #bfdbfe; }
    .lang-trigger { min-width: 200px; overflow: hidden; }
    .lang-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .chevron-icon { opacity: 0.5; flex-shrink: 0; }
    .dropdown {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
      z-index: 60;
      min-width: 200px;
      overflow: hidden;
    }
    .slides-dropdown { min-width: 180px; }
    .lang-dropdown { min-width: 300px; right: 0; left: auto; }
    .custom-input-row {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-bottom: 1px solid #e5e7eb;
      position: sticky;
      top: 0;
      background: white;
      z-index: 1;
    }
    .custom-input {
      width: 64px;
      height: 32px;
      padding: 0 8px;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      font-size: 14px;
      outline: none;
    }
    .custom-input:focus {
      border-color: #5146E5;
      box-shadow: 0 0 0 2px rgba(81, 70, 229, 0.2);
    }
    .custom-label { font-size: 14px; font-weight: 500; }
    .dropdown-divider { height: 1px; background: #e5e7eb; }
    .dropdown-item {
      display: flex;
      align-items: center;
      width: 100%;
      padding: 8px 12px;
      border: none;
      background: transparent;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-align: left;
      transition: background-color 0.1s;
    }
    .dropdown-item:hover { background: #f3f4f6; }
    .dropdown-item.selected { background: #eff6ff; color: #1d4ed8; }
    .lang-item { gap: 8px; }
    .check-mark { opacity: 0; display: flex; }
    .check-mark.visible { opacity: 1; }
    .search-container { padding: 8px; border-bottom: 1px solid #e5e7eb; }
    .search-input {
      width: 100%;
      padding: 8px 10px;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-size: 14px;
      outline: none;
      box-sizing: border-box;
    }
    .search-input:focus { border-color: #5146E5; }
    .dropdown-scroll { max-height: 240px; overflow-y: auto; }
    .no-results { padding: 12px; text-align: center; color: #9ca3af; font-size: 14px; }
    .advanced-btn {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      transition: background-color 0.15s;
    }
    .advanced-btn:hover { background: #bfdbfe; }

    /* Modal */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
    }
    .modal-content {
      background: white;
      border-radius: 12px;
      max-width: 672px;
      width: 90%;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
    }
    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 24px;
      border-bottom: 1px solid #e5e7eb;
    }
    .modal-header h2 { margin: 0; font-size: 18px; font-weight: 600; }
    .modal-close {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #6b7280;
      padding: 4px 8px;
      line-height: 1;
    }
    .modal-body { padding: 24px; }
    .settings-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    @media (max-width: 640px) {
      .settings-grid { grid-template-columns: 1fr; }
    }
    .setting-group { display: flex; flex-direction: column; gap: 8px; }
    .full-width { grid-column: 1 / -1; }
    .setting-label { font-size: 14px; font-weight: 600; color: #374151; }
    .setting-hint { font-size: 12px; color: #6b7280; margin: 0; }
    .setting-select {
      width: 100%;
      padding: 8px 12px;
      border: 1px solid #bfdbfe;
      border-radius: 6px;
      background: #dbeafe;
      font-size: 14px;
      font-weight: 500;
      text-transform: capitalize;
      outline: none;
      cursor: pointer;
    }
    .setting-select:focus { border-color: #5146E5; box-shadow: 0 0 0 2px rgba(81, 70, 229, 0.2); }
    .setting-textarea {
      width: 100%;
      padding: 8px 12px;
      border: 2px solid #bfdbfe;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      min-height: 100px;
      max-height: 200px;
      resize: vertical;
      outline: none;
      font-family: inherit;
      box-sizing: border-box;
    }
    .setting-textarea:focus { border-color: #5146E5; box-shadow: 0 0 0 2px rgba(81, 70, 229, 0.2); }

    /* Toggle card */
    .toggle-card {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px;
      border-radius: 6px;
      background: #dbeafe;
      border: 1px solid #bfdbfe;
    }
    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .toggle-hint { font-size: 12px; color: #4b5563; margin: 0; }

    /* Toggle Switch */
    .toggle-switch {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
    }
    .toggle-switch input { opacity: 0; width: 0; height: 0; }
    .toggle-slider {
      position: absolute;
      cursor: pointer;
      inset: 0;
      background: #d1d5db;
      border-radius: 24px;
      transition: 0.3s;
    }
    .toggle-slider::before {
      content: '';
      position: absolute;
      height: 18px;
      width: 18px;
      left: 3px;
      bottom: 3px;
      background: white;
      border-radius: 50%;
      transition: 0.3s;
    }
    .toggle-switch input:checked + .toggle-slider { background: #5146E5; }
    .toggle-switch input:checked + .toggle-slider::before { transform: translateX(20px); }

    /* Footer */
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      padding: 16px 24px;
      border-top: 1px solid #e5e7eb;
    }
    .btn-outline {
      padding: 8px 20px;
      border: 1px solid #d1d5db;
      background: white;
      border-radius: 6px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.15s;
    }
    .btn-outline:hover { background: #f3f4f6; }
    .btn-primary {
      padding: 8px 20px;
      background: #5141e5;
      color: white;
      border: none;
      border-radius: 6px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.15s;
    }
    .btn-primary:hover { background: rgba(81, 65, 229, 0.9); }
  `]
})
export class ConfigurationSelectsComponent {
    @Input() config!: PresentationConfig;
    @Output() configChange = new EventEmitter<{ key: keyof PresentationConfig; value: any }>();

    readonly slideOptions = SLIDE_OPTIONS;
    readonly languages = Object.values(LanguageType);
    readonly toneOptions = Object.values(ToneType);
    readonly verbosityOptions = Object.values(VerbosityType);
    readonly Check = Check;
    readonly ChevronsUpDown = ChevronsUpDown;
    readonly SlidersHorizontal = SlidersHorizontal;

    slidesOpen = false;
    langOpen = false;
    advancedOpen = false;
    langSearch = '';
    customSlideInput = '';

    advancedDraft = {
        tone: ToneType.Default as ToneType,
        verbosity: VerbosityType.Standard as VerbosityType,
        instructions: '',
        includeTableOfContents: false,
        includeTitleSlide: false,
        webSearch: false,
    };

    get filteredLanguages() {
        if (!this.langSearch.trim()) return this.languages;
        const search = this.langSearch.toLowerCase();
        return this.languages.filter(l => l.toLowerCase().includes(search));
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: Event) {
        this.slidesOpen = false;
        this.langOpen = false;
    }

    onCustomSlideInput(event: Event) {
        const raw = (event.target as HTMLInputElement).value;
        this.customSlideInput = raw.replace(/\D+/g, '').replace(/^0+/, '');
    }

    applyCustomSlide() {
        if (this.customSlideInput && Number(this.customSlideInput) > 0) {
            this.configChange.emit({ key: 'slides', value: this.customSlideInput });
            this.slidesOpen = false;
        }
    }

    selectSlides(value: string) {
        this.configChange.emit({ key: 'slides', value });
        this.customSlideInput = '';
        this.slidesOpen = false;
    }

    selectLanguage(lang: LanguageType) {
        this.configChange.emit({ key: 'language', value: lang });
        this.langOpen = false;
        this.langSearch = '';
    }

    saveAdvanced() {
        this.configChange.emit({ key: 'tone', value: this.advancedDraft.tone });
        this.configChange.emit({ key: 'verbosity', value: this.advancedDraft.verbosity });
        this.configChange.emit({ key: 'instructions', value: this.advancedDraft.instructions });
        this.configChange.emit({ key: 'includeTableOfContents', value: this.advancedDraft.includeTableOfContents });
        this.configChange.emit({ key: 'includeTitleSlide', value: this.advancedDraft.includeTitleSlide });
        this.configChange.emit({ key: 'webSearch', value: this.advancedDraft.webSearch });
        this.advancedOpen = false;
    }

    ngOnChanges() {
        this.advancedDraft = {
            tone: this.config.tone,
            verbosity: this.config.verbosity,
            instructions: this.config.instructions,
            includeTableOfContents: this.config.includeTableOfContents,
            includeTitleSlide: this.config.includeTitleSlide,
            webSearch: this.config.webSearch,
        };
    }
}
