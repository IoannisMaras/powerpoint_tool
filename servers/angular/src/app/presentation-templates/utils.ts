import * as z from "zod";

/**
 * Extracts default values from a Zod schema by parsing an empty object
 * This leverages Zod's built-in default handling
 */
export function getSchemaDefaults<T extends z.ZodTypeAny>(schema: T): z.infer<T> {
    try {
        // Try to parse an empty object - Zod will fill in defaults
        return schema.parse({});
    } catch {
        // If parsing fails, try with undefined
        try {
            return schema.parse(undefined);
        } catch {
            // Return empty object as fallback
            return {} as z.infer<T>;
        }
    }
}

import { zodToJsonSchema } from "zod-to-json-schema";

export function getSchemaJSON(schema: z.ZodTypeAny) {
    try {
        return zodToJsonSchema(schema)
    } catch (error) {
        console.error('Error converting schema to JSON:', error)
        throw error
    }
}

export interface TemplateMetadata {
    layoutId: string;
    layoutName: string;
    layoutDescription: string;
    templateName: string;
    fileName: string;
}

export interface TemplateWithData extends TemplateMetadata {
    sampleData: Record<string, unknown>;
    schema: z.ZodTypeAny;
    schemaJSON: any;
}

export interface TemplateGroupSettings {
    description: string;
    ordered: boolean;
    default: boolean;
}

export interface TemplateLayoutsWithSettings {
    id: string;
    name: string;
    description: string;
    settings: TemplateGroupSettings;
    layouts: TemplateWithData[];
}

export function createTemplateEntry(
    schema: any,
    layoutId: string,
    layoutName: string,
    layoutDescription: string,
    templateName: string,
    fileName: string
): TemplateWithData {
    const id = `${templateName}:${layoutId}`;
    return {
        schema,
        layoutId: id,
        layoutName,
        layoutDescription,
        templateName,
        fileName,
        sampleData: getSchemaDefaults(schema),
        schemaJSON: getSchemaJSON(schema),
    };
}
