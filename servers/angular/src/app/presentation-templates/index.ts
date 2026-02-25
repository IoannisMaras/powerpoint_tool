import { standardTemplates } from "./standard-templates";
import { modernTemplates } from "./modern-templates";
import { generalTemplates } from "./general-templates";
import { TemplateLayoutsWithSettings } from "./utils";

export * from "./utils";

export const allLayouts = [
    ...standardTemplates,
    ...modernTemplates,
    ...generalTemplates,
];

export const templates: TemplateLayoutsWithSettings[] = [
    {
        id: "general",
        name: "General",
        description: "Professional multi-purpose templates",
        settings: {
            description: "Professional multi-purpose templates",
            ordered: false,
            default: false,
        },
        layouts: generalTemplates,
    },
    {
        id: "standard",
        name: "Standard",
        description: "Classic professional presentation style",
        settings: {
            description: "Classic professional presentation style",
            ordered: false,
            default: true,
        },
        layouts: standardTemplates,
    },
    {
        id: "modern",
        name: "Modern",
        description: "Clean, minimalist design for modern startups",
        settings: {
            description: "Clean, minimalist design for modern startups",
            ordered: false,
            default: false,
        },
        layouts: modernTemplates,
    },
];

export function getTemplatesByTemplateName(templateId: string) {
    const template = templates.find((t) => t.id === templateId);
    return template?.layouts || [];
}
