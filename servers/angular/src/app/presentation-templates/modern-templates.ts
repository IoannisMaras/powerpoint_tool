import * as z from "zod";
import { createTemplateEntry } from "./utils";
import { ImageSchema } from "./default-schemes";

export const ModernIntroSchema = z.object({
    title: z.string().min(2).max(15).default("Pitch Deck"),
    description: z.string().min(1).max(200).default("Add a short subtitle or description here. Add a short subtitle or description here. Add a short subtitle or description here. Add a short subtitle or description here."),
    introCard: z.object({
        enabled: z.boolean().default(true),
        name: z.string().min(1).max(60).default("John Doe"),
        date: z.string().min(1).max(60).default("December 2025"),
    }).default({ enabled: true, name: "John Doe", date: "December 2025" }),
    image: ImageSchema.default({
        __image_url__: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
        __image_prompt__: "Abstract business background",
    }),
});

export const ModernBulletWithIconsSchema = z.object({
    title: z.string().min(3).max(50).default('Features & Benefits').describe("Main title of the slide"),
    points: z.array(z.object({
        title: z.string().min(2).max(30),
        description: z.string().min(5).max(100),
        icon: z.string().default('Star')
    })).min(1).max(4).default([
        { title: 'Innovation', description: 'Driving future trends', icon: 'Zap' },
        { title: 'Quality', description: 'Uncompromising standards', icon: 'Award' }
    ]).describe("List of points with icons")
});

export const modernTemplates = [
    createTemplateEntry(ModernIntroSchema, 'intro', 'Intro Pitch Deck', 'Visually appealing intro slide', 'modern', 'intro-pitchdeck-slide'),
    createTemplateEntry(ModernBulletWithIconsSchema, 'bullet-icons', 'Bullet Icons', 'Feature list with icons', 'modern', 'BulletWithIconsSlideLayout'),
]
