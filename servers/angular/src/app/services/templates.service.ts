import { Injectable } from '@angular/core';
import { templates, TemplateLayoutsWithSettings } from '../presentation-templates';

@Injectable({
    providedIn: 'root',
})
export class TemplatesService {
    getTemplates(): TemplateLayoutsWithSettings[] {
        return templates;
    }
}
