import * as z from "zod";
import { createTemplateEntry } from "./utils";
import { ImageSchema } from "./default-schemes";

export const StandardIntroSchema = z.object({
    header: z.object({
        separatorIcon: IconSchema.default({
            __icon_url__: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='230' height='2' viewBox='0 0 230 2'%3E%3Crect width='230' height='2' fill='%2322863A'/%3E%3C/svg%3E",
            __icon_query__: "green line",
        }),
        counter: z.string().min(1).max(3).default("1"),
    }).default({
        separatorIcon: {
            __icon_url__: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='230' height='2' viewBox='0 0 230 2'%3E%3Crect width='230' height='2' fill='%2322863A'/%3E%3C/svg%3E",
            __icon_query__: "green line",
        },
        counter: "1",
    }),
    media: z.object({
        type: z.enum(["image"]).default("image"),
        image: ImageSchema.default({
            __image_url__: "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=1170&auto=format&fit=crop",
            __image_prompt__: "Abstract gradient image suitable for a presentation left panel",
        }),
    }).default({
        type: "image",
        image: {
            __image_url__: "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=1170&auto=format&fit=crop",
            __image_prompt__: "Abstract gradient image suitable for a presentation left panel",
        },
    }),
    title: z.string().min(12).max(30).default("Introduction Our Pitchdeck"),
    titleBreakAfter: z.number().min(1).max(25).default(12),
    paragraph: z.string().min(50).max(200).default("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."),
    introCard: z.object({
        enabled: z.boolean().default(false),
        initials: z.string().min(2).max(3).default("PDT"),
        name: z.string().min(3).max(40).default("Pitch Deck Team"),
        date: z.string().min(6).max(40).default("December 22, 2025"),
    }).default({
        enabled: true,
        initials: "PDT",
        name: "Pitch Deck Team",
        date: "December 22, 2025",
    }),
});

export const IconBulletDescriptionSchema = z.object({
    headerNumber: z.string().min(1).max(3).default("6"),
    rightTitle: z.string().min(24).max(72).default("Disrupting the\nIndustry"),
    rightDescription: z.string().min(120).max(240).default("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna"),
    cards: z.array(z.object({
        symbolText: z.string().min(1).max(1).default("i"),
        symbolIcon: IconSchema.default({
            __icon_url__: "https://presenton-public.s3.ap-southeast-1.amazonaws.com/static/icons/bold/fediverse-logo-bold.png",
            __icon_query__: "info icon",
        }),
        title: z.string().min(16).max(38).default("Visionary Leadership"),
        description: z.string().min(50).max(100).default("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor"),
    })).min(1).max(4).default([
        {
            symbolText: "i",
            symbolIcon: { __icon_url__: "https://presenton-public.s3.ap-southeast-1.amazonaws.com/static/icons/bold/fediverse-logo-bold.svg", __icon_query__: "info icon" },
            title: "Visionary Leadership",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
        },
        {
            symbolText: "i",
            symbolIcon: { __icon_url__: "https://presenton-public.s3.ap-southeast-1.amazonaws.com/static/icons/bold/video-bold.png", __icon_query__: "info icon" },
            title: "Innovation at the Core",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
        }
    ]),
});

export const StandardBulletsSchema = z.object({
    title: z.string().min(3).max(50).default('Key Features').describe("Main title of the slide"),
    bullets: z.array(z.string().min(5).max(100)).min(1).max(5).default([
        'Real-time data visualization',
        'Advanced security protocols',
        'Seamless API integration'
    ]).describe("List of main points")
})

export const StandardChartSchema = z.object({
    title: z.string().min(3).max(50).default('Performance Growth').describe("Main title of the slide"),
    chartData: z.array(z.object({
        label: z.string().describe("Label for the data point"),
        value: z.number().describe("Numeric value for the data point")
    })).min(2).max(6).default([
        { label: 'Q1', value: 30 },
        { label: 'Q2', value: 45 },
        { label: 'Q3', value: 60 },
        { label: 'Q4', value: 85 }
    ]).describe("Data points for the chart")
})

import { IconSchema } from "./default-schemes";

export const VisualMetricsSchema = z.object({
    title: z.string().min(20).max(68).default("Our Vision And Strategy For Excellence"),
    description: z.string().min(70).max(200).default("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation"),
    cards: z.array(z.object({
        title: z.string().min(6).max(18).default("Research"),
        value: z.number().min(0).max(9999).default(67),
        unit: z.string().min(0).max(2).default("K"),
        description: z.string().min(1).max(50).default("Lorem ipsum dolor sit amet, consectetur"),
    })).min(1).max(4).default([
        { title: "Research", value: 67, unit: "K", description: "Lorem ipsum dolor sit amet, consectetur" },
        { title: "Ops", value: 42, unit: "M", description: "Lorem ipsum dolor sit amet, consectetur" },
        { title: "Efficiency", value: 67, unit: "%", description: "Lorem ipsum dolor sit amet, consectetur" },
        { title: "Development", value: 80, unit: "K", description: "Lorem ipsum dolor sit amet, consectetur" },
    ]),
});

export const TableOfContentsSchema = z.object({
    title: z.string().min(12).max(68).default("Table Of Contents"),
    description: z.string().min(0).max(200).default("Use this as a quick guide to navigate the presentation sections."),
    items: z.array(z.object({
        title: z.string().min(4).max(50).default("Introduction"),
    })).min(3).max(10).default([
        { title: "Introduction" },
        { title: "Problem Statement" },
        { title: "Solution" },
        { title: "Market" },
        { title: "Business Model" },
        { title: "Roadmap" },
        { title: "Team" },
        { title: "Go-To-Market" },
        { title: "Financials" },
        { title: "Ask" },
    ]),
});

export const NumberedBulletSingleImageSchema = z.object({
    leftBullets: z.array(z.object({
        numberText: z.string().min(2).max(2).default("01"),
        title: z.string().min(10).max(36).default("Strategic Execution"),
        body: z.string().min(60).max(100).default("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."),
    })).min(1).max(4).default([
        { numberText: "01", title: "Strategic Execution", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { numberText: "02", title: "Building a Strong Team", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { numberText: "03", title: "Market Expansion Strategy", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { numberText: "04", title: "Innovation Pipeline", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." }
    ]),
    middleImage: ImageSchema.default({
        __image_url__: "https://images.unsplash.com/photo-1515623959088-7617915baa1e",
        __image_prompt__: "Professional business meeting scene for roadmap presentation image",
    }),
    rightHeader: z.object({
        heading: z.string().min(6).max(30).default("Our Journey"),
        paragraph: z.string().min(80).max(200).default("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore."),
    }).default({
        heading: "Our Journey",
        paragraph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    }),
});

export const standardTemplates = [
    createTemplateEntry(StandardIntroSchema, 'intro', 'Intro', 'Main title slide', 'standard', 'IntroSlideLayout'),
    createTemplateEntry(IconBulletDescriptionSchema, 'icon-bullets', 'Icon Bullets', 'List with icons and description', 'standard', 'IconBulletDescriptionLayout'),
    createTemplateEntry(VisualMetricsSchema, 'visual-metrics', 'Visual Metrics', 'Grid of visual metric cards', 'standard', 'VisualMetricsSlideLayout'),
    createTemplateEntry(TableOfContentsSchema, 'toc', 'Table of Contents', 'Presentation overview', 'standard', 'TableOfContentsLayout'),
    createTemplateEntry(NumberedBulletSingleImageSchema, 'numbered-bullets-image', 'Numbered Bullets with Image', 'List with numbers and a central image', 'standard', 'NumberedBulletSingleImageLayout'),
    createTemplateEntry(StandardBulletsSchema, 'bullets', 'Bullets', 'Content with bullet points', 'standard', 'BulletPointsLayout'),
    createTemplateEntry(StandardChartSchema, 'chart', 'Chart', 'Visual data presentation', 'standard', 'ChartLayout'),
]
