import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TemplatesService } from '../../../services/templates.service';
import { TemplateLayoutsWithSettings } from '../../../presentation-templates';
import { LucideAngularModule, Check, Layout } from 'lucide-angular';

@Component({
  selector: 'app-template-selection',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="space-y-8 mb-4 max-w-6xl mx-auto py-6 px-4 font-instrument_sans">
      <!-- In Built Templates -->
      <div>
        <h3 class="text-lg font-semibold text-gray-900 mb-3">In Built Templates</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            *ngFor="let template of templates"
            (click)="onSelectTemplate.emit(template)"
            class="group relative bg-white border rounded-lg p-5 cursor-pointer transition-all duration-200 hover:shadow-lg overflow-hidden"
            [class.border-2]="selectedTemplate?.id === template.id"
            [class.border-blue-500]="selectedTemplate?.id === template.id"
          >
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-xl font-bold text-gray-900 capitalize">
                {{ template.name }}
              </h3>
            </div>

            <p class="text-sm text-gray-600 mb-4 line-clamp-2">
              {{ template.description }}
            </p>

            <!-- Mini Layout Previews Placeholder -->
            <div class="grid grid-cols-2 gap-2">
              <div *ngFor="let layout of template.layouts.slice(0, 4)" 
                   class="relative bg-gray-100 border border-gray-200 aspect-video rounded flex items-center justify-center overflow-hidden">
                <span class="text-[10px] text-gray-400 font-mono">{{ layout.layoutName }}</span>
              </div>
            </div>

            <div *ngIf="selectedTemplate?.id === template.id" 
                 class="absolute top-0 right-0 bg-blue-500 text-white px-2 py-1 rounded-bl-lg text-xs font-semibold">
              Selected
            </div>
          </div>
        </div>
      </div>

      <!-- Custom AI Templates Placeholder -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-lg font-semibold text-gray-900">Custom AI Templates</h3>
        </div>
        <div class="p-8 text-center bg-white border-2 border-dashed border-gray-200 rounded-xl">
          <p class="text-gray-500">No custom templates yet.</p>
          <p class="text-sm text-gray-400 mt-2">
            Custom templates you create will appear here.
          </p>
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
export class TemplateSelectionComponent {
  private templatesService = inject(TemplatesService);

  templates: TemplateLayoutsWithSettings[] = this.templatesService.getTemplates();

  @Input() selectedTemplate: TemplateLayoutsWithSettings | null = null;
  @Output() onSelectTemplate = new EventEmitter<TemplateLayoutsWithSettings>();
}
