import * as z from "zod";
import { createTemplateEntry } from "./utils";
import { ImageSchema, IconSchema } from "./default-schemes";

export const GeneralIntroSchema = z.object({
    title: z.string().min(3).max(40).default('Product Overview'),
    description: z.string().min(10).max(150).default('Our product offers customizable dashboards for real-time reporting and data-driven decisions. It integrates with third-party tools to enhance operations and scales with business growth for improved efficiency.'),
    presenterName: z.string().min(2).max(50).default('John Doe'),
    presentationDate: z.string().min(2).max(50).default('December 2025'),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        __image_prompt__: 'Business team in meeting room discussing product features and solutions'
    }),
});

export const TeamSlideSchema = z.object({
    title: z.string().min(3).max(40).default('Our Team Members'),
    companyDescription: z.string().min(10).max(150).default('Ginyard International Co. is a leading provider of innovative digital solutions tailored for businesses. Our mission is to empower organizations to achieve their goals through cutting-edge technology and strategic partnerships.'),
    teamMembers: z.array(z.object({
        name: z.string().min(2).max(50),
        position: z.string().min(2).max(50),
        description: z.string().max(150),
        image: ImageSchema
    })).min(2).max(4).default([
        {
            name: 'Juliana Silva',
            position: 'CEO',
            description: 'Strategic leader with 15+ years experience in digital transformation and business growth.',
            image: { __image_url__: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', __image_prompt__: 'Professional businesswoman CEO headshot' }
        },
        {
            name: 'Daniel Gallego',
            position: 'CTO',
            description: 'Technology expert specializing in scalable solutions and innovative software architecture.',
            image: { __image_url__: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', __image_prompt__: 'Professional businessman CTO headshot' }
        },
        {
            name: 'Ketut Susilo',
            position: 'COO',
            description: 'Operations leader focused on efficiency, process optimization, and team development.',
            image: { __image_url__: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', __image_prompt__: 'Professional businessman COO headshot' }
        },
        {
            name: 'Anna Robertson',
            position: 'CMO',
            description: 'Marketing strategist with expertise in brand development and customer engagement.',
            image: { __image_url__: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', __image_prompt__: 'Professional businesswoman CMO headshot' }
        }
    ]),
});

export const BasicInfoSchema = z.object({
    title: z.string().min(3).max(40).default('Product Overview'),
    description: z.string().min(10).max(150).default('Our product offers customizable dashboards for real-time reporting and data-driven decisions. It integrates with third-party tools to enhance operations and scales with business growth for improved efficiency.'),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        __image_prompt__: 'Business team in meeting room discussing product features and solutions'
    })
});

export const BulletIconsOnlySchema = z.object({
    title: z.string().min(3).max(40).default('Solutions'),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        __image_prompt__: 'Business professionals collaborating and discussing solutions'
    }),
    bulletPoints: z.array(z.object({
        title: z.string().min(2).max(80),
        subtitle: z.string().min(5).max(150).optional(),
        icon: IconSchema,
    })).min(2).max(4).default([
        {
            title: 'Custom Software',
            subtitle: 'We create tailored software to optimize processes and boost efficiency.',
            icon: {
                __icon_url__: 'https://presenton-public.s3.ap-southeast-1.amazonaws.com/static/icons/bold/code-bold.svg',
                __icon_query__: 'code software'
            }
        },
        {
            title: 'Digital Consulting',
            subtitle: 'Our consultants guide organizations in leveraging the latest technologies.',
            icon: {
                __icon_url__: 'https://presenton-public.s3.ap-southeast-1.amazonaws.com/static/icons/bold/users-four-bold.svg',
                __icon_query__: 'users team'
            }
        }
    ])
});

export const BulletWithIconsSchema = z.object({
    title: z.string().min(3).max(40).default('Problem'),
    description: z.string().max(150).default('Businesses face challenges with outdated technology and rising costs, limiting efficiency and growth in competitive markets.'),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        __image_prompt__: 'Business people analyzing documents and charts in office'
    }),
    bulletPoints: z.array(z.object({
        title: z.string().min(2).max(60),
        description: z.string().min(10).max(100),
        icon: IconSchema,
    })).min(1).max(3).default([
        {
            title: 'Inefficiency',
            description: 'Businesses struggle to find digital tools that meet their needs, causing operational slowdowns.',
            icon: {
                __icon_url__: 'https://presenton-public.s3.ap-southeast-1.amazonaws.com/static/icons/bold/checks-bold.svg',
                __icon_query__: 'warning alert'
            }
        }
    ])
});

export const MetricsSchema = z.object({
    title: z.string().min(3).max(100).default('Company Traction'),
    metrics: z.array(z.object({
        label: z.string().min(2).max(50),
        value: z.string().min(1).max(10),
        description: z.string().min(10).max(150),
    })).min(2).max(3).default([
        {
            value: '150+',
            label: 'Clients Onboarded',
            description: 'Larana Inc. has successfully built a diverse client base, gaining trust across industries.'
        },
        {
            value: '95%',
            label: 'Satisfaction Rate',
            description: 'With a strong focus on customer success, Larana Inc. has a 95% satisfaction rate.'
        }
    ])
});

export const MetricsWithImageSchema = z.object({
    title: z.string().min(3).max(40).default('Competitive Advantage'),
    description: z.string().min(10).max(150).default('Ginyard International Co. stands out by offering custom digital solutions tailored to client needs.'),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
        __image_prompt__: 'Person holding tablet with analytics dashboard'
    }),
    metrics: z.array(z.object({
        label: z.string().min(2).max(100),
        value: z.string().min(1).max(20),
    })).min(1).max(3).default([
        {
            label: 'Satisfied Clients',
            value: '200+'
        },
        {
            label: 'Retention Rate',
            value: '95%'
        }
    ])
});

export const NumberedBulletsSchema = z.object({
    title: z.string().min(3).max(40).default('Market Validation'),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        __image_prompt__: 'Business people analyzing charts and data on wall'
    }),
    bulletPoints: z.array(z.object({
        title: z.string().min(2).max(80),
        description: z.string().min(10).max(150),
    })).min(1).max(3).default([
        {
            title: 'Customer Insights',
            description: 'Surveys reveal that 78% of businesses are planning to invest in digital solutions.'
        }
    ])
});

export const QuoteSchema = z.object({
    heading: z.string().min(3).max(60).default('Words of Wisdom'),
    quote: z.string().min(10).max(200).default('Success is not final, failure is not fatal: it is the courage to continue that counts.'),
    author: z.string().min(2).max(50).default('Winston Churchill'),
    backgroundImage: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80',
        __image_prompt__: 'Inspirational mountain landscape'
    })
});

export const TableInfoSchema = z.object({
    title: z.string().min(3).max(40).default('Market Comparison'),
    tableData: z.object({
        headers: z.array(z.string().min(1).max(30)).min(2).max(5),
        rows: z.array(z.array(z.string().min(1).max(50))).min(2).max(6)
    }).default({
        headers: ['Company', 'Revenue', 'Growth', 'Market Share'],
        rows: [
            ['Company A', '$2.5M', '15%', '25%'],
            ['Company B', '$1.8M', '12%', '18%'],
            ['Company C', '$3.2M', '20%', '32%'],
            ['Our Company', '$1.2M', '35%', '12%']
        ]
    }),
    description: z.string().min(10).max(200).default('This comparison shows our competitive position in the market. While we currently have a smaller market share, our growth rate significantly exceeds competitors, indicating strong potential for future expansion.')
});

export const TableOfContentsSchema = z.object({
    sections: z.array(z.object({
        number: z.number().min(1),
        title: z.string().min(1).max(80),
        pageNumber: z.string().min(1).max(10)
    })).default([
        { number: 1, title: "Problem", pageNumber: "03" },
        { number: 2, title: "Solution", pageNumber: "04" },
        { number: 3, title: "Product Overview", pageNumber: "05" },
        { number: 4, title: "Market Size", pageNumber: "06" },
        { number: 5, title: "Market Validation", pageNumber: "07" },
        { number: 6, title: "Company Traction", pageNumber: "08" },
        { number: 7, title: "Product Performance", pageNumber: "09" },
        { number: 8, title: "Business Model", pageNumber: "10" },
        { number: 9, title: "Competitive Advantage", pageNumber: "11" },
        { number: 10, title: "Team Member", pageNumber: "12" }
    ])
});

export const ChartWithBulletsSchema = z.object({
    title: z.string().min(3).max(40).default('Market Size'),
    description: z.string().min(10).max(150).default('Businesses face challenges with outdated technology and rising costs, limiting efficiency and growth in competitive markets.'),
    chartData: z.object({
        type: z.enum(['bar', 'pie', 'line', 'area', 'scatter']).default('bar'),
        data: z.array(z.object({
            name: z.string(),
            value: z.number(),
        })).default([
            { name: 'Q1', value: 30 },
            { name: 'Q2', value: 45 },
            { name: 'Q3', value: 60 },
            { name: 'Q4', value: 85 }
        ])
    }).default({
        type: 'bar',
        data: [
            { name: 'Q1', value: 30 },
            { name: 'Q2', value: 45 },
            { name: 'Q3', value: 60 },
            { name: 'Q4', value: 85 }
        ]
    }),
    showLegend: z.boolean().default(false),
    showTooltip: z.boolean().default(true),
    bulletPoints: z.array(z.object({
        title: z.string().min(2).max(80),
        description: z.string().min(10).max(150),
        icon: IconSchema,
    })).min(1).max(3).default([
        {
            title: 'Market Growth',
            description: 'Companies can use this data to plan future expansion.',
            icon: {
                __icon_url__: 'https://presenton-public.s3.ap-southeast-1.amazonaws.com/static/icons/bold/chart-line-up-bold.svg',
                __icon_query__: 'chart growth'
            }
        }
    ])
});

export const generalTemplates = [
    createTemplateEntry(GeneralIntroSchema, 'general-intro-slide', 'Intro Slide', 'Clean layout with title and description', 'general', 'general-intro-slide'),
    createTemplateEntry(BasicInfoSchema, 'basic-info-slide', 'Basic Info', 'Title, description and image', 'general', 'basic-info-slide'),
    createTemplateEntry(BulletIconsOnlySchema, 'bullet-icons-only-slide', 'Bullet Icons Only', 'Grid of bullets with icons', 'general', 'bullet-icons-only-slide'),
    createTemplateEntry(BulletWithIconsSchema, 'bullet-with-icons-slide', 'Bullet with Icons', 'Content with icon bullets and image', 'general', 'bullet-with-icons-slide'),
    createTemplateEntry(ChartWithBulletsSchema, 'chart-with-bullets-slide', 'Chart with Bullet Boxes', 'Chart with bullet boxes', 'general', 'chart-with-bullets-slide'),
    createTemplateEntry(MetricsSchema, 'metrics-slide', 'Metrics', 'Key business metrics', 'general', 'metrics-slide'),
    createTemplateEntry(MetricsWithImageSchema, 'metrics-with-image-slide', 'Metrics with Image', 'Metrics and supporting image', 'general', 'metrics-with-image-slide'),
    createTemplateEntry(NumberedBulletsSchema, 'numbered-bullets-slide', 'Numbered Bullets', 'Numbered list with image', 'general', 'numbered-bullets-slide'),
    createTemplateEntry(QuoteSchema, 'quote-slide', 'Quote', 'Inspirational quote slide', 'general', 'quote-slide'),
    createTemplateEntry(TableInfoSchema, 'table-info-slide', 'Table with Info', 'Structured data table', 'general', 'table-info-slide'),
    createTemplateEntry(TableOfContentsSchema, 'table-of-contents-slide', 'Table of Contents', 'Numbered sections overview', 'general', 'table-of-contents-slide'),
    createTemplateEntry(TeamSlideSchema, 'team-slide', 'Team Slide', 'Showcase team members', 'general', 'team-slide'),
]
