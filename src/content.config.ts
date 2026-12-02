import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every entry here is edited through Keystatic (see keystatic.config.ts).
// Keep the two files in step: when you add a field there, add it here too.

// Keystatic leaves empty fields out or saves them as '' / null, so most
// fields are optional here and pages fall back gracefully.
const text = z.string().nullish();
const image = z.string().nullish();

const cta = z
	.object({ heading: text, body: text, buttonLabel: text, buttonHref: text })
	.partial()
	.nullish();

const seo = z.object({ title: text, description: text }).partial().nullish();

// A singleton is a single file, so its collection has exactly one entry.
const single = (file: string) => glob({ pattern: file, base: './src/content/singletons' });

/* ---------------- Singletons ---------------- */

const settings = defineCollection({
	loader: single('settings.yaml'),
	schema: z.object({
		siteName: z.string(),
		tagline: text,
		description: text,
		bookingUrl: text,
		navigation: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
		contact: z.object({ email: text, phone: text, address: text }).partial().nullish(),
		social: z.array(z.object({ platform: z.string(), url: z.string() })).default([]),
		newsletter: z
			.object({ heading: text, body: text, formAction: text, consent: text })
			.partial()
			.nullish(),
	}),
});

const home = defineCollection({
	loader: single('home.yaml'),
	schema: z.object({
		seo,
		hero: z.object({
			heading: z.string(),
			subheading: text,
			image,
			primaryLabel: text,
			primaryHref: text,
			secondaryLabel: text,
			secondaryHref: text,
		}),
		intro: z.object({ heading: text, body: text }).partial().nullish(),
		highlights: z.array(z.object({ title: text, body: text })).default([]),
		servicesHeading: text,
		showTestimonials: z.boolean().default(true),
		cta,
	}),
});

const about = defineCollection({
	loader: single('about.mdoc'),
	schema: z.object({
		title: z.string(),
		seo,
		lead: text,
		image,
		valuesHeading: text,
		values: z.array(z.object({ title: text, description: text })).default([]),
		teamHeading: text,
		cta,
	}),
});

const contact = defineCollection({
	loader: single('contact.yaml'),
	schema: z.object({
		title: z.string(),
		seo,
		subheading: text,
		body: text,
		form: z
			.object({
				action: text,
				interestsLabel: text,
				interests: z.array(z.string()).default([]),
				messageLabel: text,
				consent: text,
				submitLabel: text,
			})
			.partial()
			.nullish(),
	}),
});

/* ---------------- Collections ---------------- */

const services = defineCollection({
	loader: glob({ pattern: '*.mdoc', base: './src/content/services' }),
	schema: z.object({
		title: z.string(),
		order: z.number().default(0),
		summary: z.string(),
		image,
		badge: text,
		offerings: z.array(z.object({ name: text, description: text })).default([]),
		features: z.array(z.object({ title: text, description: text })).default([]),
		cta,
		seo,
	}),
});

const caseStudies = defineCollection({
	loader: glob({ pattern: '*.mdoc', base: './src/content/case-studies' }),
	schema: z.object({
		title: z.string(),
		service: z.string(),
		client: text,
		cost: text,
		results: z.array(z.object({ value: text, label: text })).default([]),
		image,
	}),
});

const testimonials = defineCollection({
	loader: glob({ pattern: '*.yaml', base: './src/content/testimonials' }),
	schema: z.object({
		name: z.string(),
		role: text,
		quote: z.string(),
		rating: z.number().default(5),
		services: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
	}),
});

const faqs = defineCollection({
	loader: glob({ pattern: '*.mdoc', base: './src/content/faqs' }),
	schema: z.object({
		question: z.string(),
		category: z.string().default('services'),
		order: z.number().default(0),
	}),
});

const team = defineCollection({
	loader: glob({ pattern: '*.mdoc', base: './src/content/team' }),
	schema: z.object({
		name: z.string(),
		role: text,
		order: z.number().default(0),
		photo: image,
	}),
});

const pages = defineCollection({
	loader: glob({ pattern: '*.mdoc', base: './src/content/pages' }),
	schema: z.object({
		title: z.string(),
		lead: text,
		image,
		showNewsletter: z.boolean().default(false),
		seo,
	}),
});

export const collections = {
	settings,
	home,
	about,
	contact,
	services,
	caseStudies,
	testimonials,
	faqs,
	team,
	pages,
};
