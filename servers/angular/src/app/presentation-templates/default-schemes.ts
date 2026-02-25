import * as z from "zod";

export const ImageSchema = z.object({
    __image_url__: z.string().url().describe("URL to image"),
    __image_prompt__: z.string().min(10).max(50).describe("Prompt used to generate the image"),
})

export const IconSchema = z.object({
    __icon_url__: z.string().describe("URL to icon"),
    __icon_query__: z.string().min(5).max(20).describe("Query used to search the icon"),
})
