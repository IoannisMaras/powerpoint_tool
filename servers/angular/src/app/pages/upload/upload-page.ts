import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { LucideAngularModule, ChevronRight } from 'lucide-angular';

import { HeaderComponent } from '../../components/header/header';
import { OverlayLoaderComponent } from '../../components/overlay-loader/overlay-loader';
import { PromptInputComponent } from './components/prompt-input/prompt-input';
import { SupportingDocComponent } from './components/supporting-doc/supporting-doc';
import { ConfigurationSelectsComponent } from './components/configuration-selects/configuration-selects';
import { PresentationGenerationApi } from '../../services/presentation-generation-api.service';
import { PresentationConfig, LanguageType, ToneType, VerbosityType } from '../../models/upload.model';
import * as PresentationActions from '../../store/actions/presentation.actions';

interface LoadingState {
  isLoading: boolean;
  message: string;
  duration?: number;
  showProgress?: boolean;
  extra_info?: string;
}

@Component({
  selector: 'app-upload-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    HeaderComponent,
    OverlayLoaderComponent,
    PromptInputComponent,
    SupportingDocComponent,
    ConfigurationSelectsComponent,
  ],
  template: `
    <div class="relative min-h-screen bg-white font-instrument_sans">
      <app-header></app-header>
      
      <div class="flex flex-col items-center justify-center py-8">
        <h1 class="text-3xl font-semibold font-instrument_sans">
          Create Presentation
        </h1>
      </div>

      <app-overlay-loader
        [show]="loadingState.isLoading"
        [text]="loadingState.message"
        [showProgress]="loadingState.showProgress ?? false"
        [duration]="loadingState.duration ?? 4"
        [extra_info]="loadingState.extra_info ?? ''"
      ></app-overlay-loader>

      <div class="max-w-[1200px] mx-auto px-4 pb-10 lg:max-w-[70%] xl:max-w-[65%]">
        <div class="flex flex-col gap-4 md:items-center md:flex-row justify-between py-4">
          <p></p>
          <app-configuration-selects
            [config]="config"
            (configChange)="handleConfigChange($event.key, $event.value)"
          ></app-configuration-selects>
        </div>

        <div class="relative">
          <app-prompt-input
            [value]="config.prompt"
            (valueChange)="handleConfigChange('prompt', $event)"
          ></app-prompt-input>
        </div>

        <app-supporting-doc
          [files]="files"
          (filesChange)="files = $event"
        ></app-supporting-doc>

        <button 
          (click)="handleGenerate()" 
          class="w-full rounded-[32px] flex items-center justify-center py-6 bg-[#5141e5] text-white font-instrument_sans font-semibold text-xl hover:bg-[#5141e5]/80 transition-colors duration-300 shadow-lg active:scale-[0.99]"
          data-testid="next-button"
        >
          <span>Next</span>
          <i-lucide [img]="ChevronRight" [size]="24" class="ml-2"></i-lucide>
        </button>
      </div>
    </div>
  `,
  styles: []
})
export class UploadPage {
  private router = inject(Router);
  private store = inject(Store);
  private api = inject(PresentationGenerationApi);

  readonly ChevronRight = ChevronRight;

  files: File[] = [];

  config: PresentationConfig = {
    slides: '8',
    language: LanguageType.English,
    prompt: '',
    tone: ToneType.Default,
    verbosity: VerbosityType.Standard,
    instructions: '',
    includeTableOfContents: false,
    includeTitleSlide: false,
    webSearch: false,
  };

  loadingState: LoadingState = {
    isLoading: false,
    message: '',
    duration: 4,
    showProgress: false,
    extra_info: '',
  };

  handleConfigChange(key: keyof PresentationConfig, value: any) {
    this.config = { ...this.config, [key]: value };
  }

  async handleGenerate() {
    if (!this.validateConfiguration()) return;

    try {
      if (this.files.length > 0) {
        await this.handleDocumentProcessing();
      } else {
        await this.handleDirectPresentationGeneration();
      }
    } catch (error: any) {
      this.handleGenerationError(error);
    }
  }

  private validateConfiguration(): boolean {
    if (!this.config.language || !this.config.slides) {
      alert('Please select number of Slides & Language');
      return false;
    }
    if (!this.config.prompt.trim() && this.files.length === 0) {
      alert('No Prompt or Document Provided');
      return false;
    }
    return true;
  }

  private async handleDocumentProcessing() {
    this.loadingState = {
      isLoading: true,
      message: 'Processing documents...',
      showProgress: true,
      duration: 90,
      extra_info: this.files.length > 0 ? 'It might take a few minutes for large documents.' : '',
    };

    let documents: any[] = [];
    if (this.files.length > 0) {
      const uploadResponse = await this.api.uploadDoc(this.files);
      documents = uploadResponse;
    }

    const promises: Promise<any>[] = [];
    if (documents.length > 0) {
      promises.push(this.api.decomposeDocuments(documents));
    }

    const responses = await Promise.all(promises);
    this.store.dispatch(PresentationActions.setPptGenUploadState({
      config: this.config,
      files: responses,
    }));
    this.store.dispatch(PresentationActions.clearOutlines());
    this.router.navigate(['/documents-preview']);
  }

  private async handleDirectPresentationGeneration() {
    this.loadingState = {
      isLoading: true,
      message: 'Generating outlines...',
      showProgress: true,
      duration: 30,
    };

    const createResponse = await this.api.createPresentation({
      content: this.config.prompt ?? '',
      n_slides: this.config.slides ? parseInt(this.config.slides) : null,
      file_paths: [],
      language: this.config.language ?? '',
      tone: this.config.tone,
      verbosity: this.config.verbosity,
      instructions: this.config.instructions || null,
      include_table_of_contents: !!this.config.includeTableOfContents,
      include_title_slide: !!this.config.includeTitleSlide,
      web_search: !!this.config.webSearch,
    });

    this.store.dispatch(PresentationActions.setPresentationId({ id: createResponse.id }));
    this.store.dispatch(PresentationActions.clearOutlines());
    this.router.navigate(['/outline']);
  }

  private handleGenerationError(error: any) {
    console.error('Error in upload page', error);
    this.loadingState = {
      isLoading: false,
      message: '',
      duration: 0,
      showProgress: false,
    };
    alert(error?.message || 'Error in upload page.');
  }
}
