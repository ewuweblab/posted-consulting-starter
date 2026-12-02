import { config, fields, collection, singleton } from '@keystatic/core';

/* ------------------------------------------------------------------ */
/* Shared field groups                                                 */
/* ------------------------------------------------------------------ */

// A heading + text + button. Used for "Book a consultation" style banners.
const ctaFields = (label = 'Call to action') =>
	fields.object(
		{
			heading: fields.text({ label: 'Heading' }),
			body: fields.text({ label: 'Text', multiline: true }),
			buttonLabel: fields.text({ label: 'Button label' }),
			buttonHref: fields.text({
				label: 'Button link',
				description: 'Leave empty to use the booking link from Site settings.',
			}),
		},
		{ label }
	);

const seoFields = fields.object(
	{
		title: fields.text({
			label: 'SEO title',
			description: 'Shown in the browser tab and search results. Defaults to the page title.',
		}),
		description: fields.text({ label: 'SEO description', multiline: true }),
	},
	{ label: 'SEO' }
);

// Rich text with only the formatting the design styles (see .prose in global.css).
const richText = (label: string, extra: { description?: string } = {}) =>
	fields.markdoc({
		label,
		...extra,
		options: {
			heading: [2, 3],
			image: {
				directory: 'public/images/uploads',
				publicPath: '/images/uploads/',
			},
			codeBlock: false,
			table: false,
		},
	});

const imageField = (label: string, directory: string) =>
	fields.image({
		label,
		directory: `public/images/${directory}`,
		publicPath: `/images/${directory}/`,
	});

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

export default config({
	// Under `astro dev`, edits are saved straight to files in this repo.
	// On the deployed site, editors sign in with Keystatic Cloud and each save
	// is committed to GitHub, which triggers a new Cloudflare build.
	storage: import.meta.env.DEV ? { kind: 'local' } : { kind: 'cloud' },
	cloud: {
		// TODO: replace with your Keystatic Cloud "team/project" slug
		project: 'TEAM/PROJECT',
	},

	ui: {
		brand: { name: 'Posted Consulting' },
		navigation: {
			Pages: ['home', 'about', 'contact', 'pages'],
			Content: ['services', 'caseStudies', 'testimonials', 'faqs', 'team'],
			Settings: ['settings'],
		},
	},

	singletons: {
		/* ---------------- Site settings ---------------- */
		settings: singleton({
			label: 'Site settings',
			path: 'src/content/singletons/settings',
			format: { data: 'yaml' },
			schema: {
				siteName: fields.text({ label: 'Site name', validation: { isRequired: true } }),
				tagline: fields.text({ label: 'Tagline' }),
				description: fields.text({
					label: 'Default meta description',
					multiline: true,
				}),
				bookingUrl: fields.url({
					label: 'Booking link',
					description: 'Used by every "Book now" button that has no link of its own.',
				}),
				navigation: fields.array(
					fields.object({
						label: fields.text({ label: 'Label', validation: { isRequired: true } }),
						href: fields.text({ label: 'Link', validation: { isRequired: true } }),
					}),
					{
						label: 'Main navigation',
						itemLabel: (props) => props.fields.label.value || 'Link',
					}
				),
				contact: fields.object(
					{
						email: fields.text({ label: 'Email' }),
						phone: fields.text({ label: 'Phone' }),
						address: fields.text({ label: 'Address', multiline: true }),
					},
					{ label: 'Contact details' }
				),
				social: fields.array(
					fields.object({
						platform: fields.select({
							label: 'Platform',
							options: [
								{ label: 'Facebook', value: 'facebook' },
								{ label: 'Instagram', value: 'instagram' },
								{ label: 'LinkedIn', value: 'linkedin' },
								{ label: 'X / Twitter', value: 'x' },
								{ label: 'TikTok', value: 'tiktok' },
								{ label: 'YouTube', value: 'youtube' },
							],
							defaultValue: 'facebook',
						}),
						url: fields.url({ label: 'URL', validation: { isRequired: true } }),
					}),
					{
						label: 'Social links',
						itemLabel: (props) => props.fields.platform.value,
					}
				),
				newsletter: fields.object(
					{
						heading: fields.text({ label: 'Heading' }),
						body: fields.text({ label: 'Text', multiline: true }),
						formAction: fields.url({
							label: 'Signup form action URL',
							description:
								'Where the email form posts (e.g. your Mailchimp or Buttondown form URL). The signup form is hidden until this is set.',
						}),
						consent: fields.text({ label: 'Consent note' }),
					},
					{ label: 'Newsletter signup' }
				),
			},
		}),

		/* ---------------- Home ---------------- */
		home: singleton({
			label: 'Home page',
			path: 'src/content/singletons/home',
			format: { data: 'yaml' },
			schema: {
				seo: seoFields,
				hero: fields.object(
					{
						heading: fields.text({ label: 'Heading', validation: { isRequired: true } }),
						subheading: fields.text({ label: 'Subheading' }),
						image: imageField('Image (optional)', 'home'),
						primaryLabel: fields.text({ label: 'Primary button label' }),
						primaryHref: fields.text({
							label: 'Primary button link',
							description: 'Leave empty to use the booking link.',
						}),
						secondaryLabel: fields.text({ label: 'Secondary button label' }),
						secondaryHref: fields.text({ label: 'Secondary button link' }),
					},
					{ label: 'Hero' }
				),
				intro: fields.object(
					{
						heading: fields.text({ label: 'Heading' }),
						body: fields.text({ label: 'Text', multiline: true }),
					},
					{ label: 'Intro' }
				),
				highlights: fields.array(
					fields.object({
						title: fields.text({ label: 'Title' }),
						body: fields.text({ label: 'Text', multiline: true }),
					}),
					{
						label: 'Highlights',
						description: 'Short points shown in a row under the intro.',
						itemLabel: (props) => props.fields.title.value || 'Highlight',
					}
				),
				servicesHeading: fields.text({ label: 'Services section heading' }),
				showTestimonials: fields.checkbox({
					label: 'Show featured testimonials',
					defaultValue: true,
				}),
				cta: ctaFields('Closing call to action'),
			},
		}),

		/* ---------------- About ---------------- */
		about: singleton({
			label: 'About page',
			path: 'src/content/singletons/about',
			format: { data: 'yaml', contentField: 'body' },
			schema: {
				title: fields.text({ label: 'Page title', validation: { isRequired: true } }),
				seo: seoFields,
				lead: fields.text({ label: 'Lead', multiline: true }),
				image: imageField('Image (optional)', 'about'),
				body: richText('Body'),
				valuesHeading: fields.text({ label: 'Values heading' }),
				values: fields.array(
					fields.object({
						title: fields.text({ label: 'Value' }),
						description: fields.text({ label: 'Description', multiline: true }),
					}),
					{ label: 'Values', itemLabel: (props) => props.fields.title.value || 'Value' }
				),
				teamHeading: fields.text({ label: 'Team heading' }),
				cta: ctaFields(),
			},
		}),

		/* ---------------- Contact ---------------- */
		contact: singleton({
			label: 'Contact page',
			path: 'src/content/singletons/contact',
			format: { data: 'yaml' },
			schema: {
				title: fields.text({ label: 'Page title', validation: { isRequired: true } }),
				seo: seoFields,
				subheading: fields.text({ label: 'Subheading' }),
				body: fields.text({ label: 'Text', multiline: true }),
				form: fields.object(
					{
						action: fields.url({
							label: 'Form action URL',
							description:
								'Where the form posts (e.g. a Formspree, Basin or Netlify Forms endpoint). Without it, visitors see an email button instead of the form.',
						}),
						interestsLabel: fields.text({ label: 'Interests question' }),
						interests: fields.array(fields.text({ label: 'Option' }), {
							label: 'Interest options',
							itemLabel: (props) => props.value || 'Option',
						}),
						messageLabel: fields.text({ label: 'Message field label' }),
						consent: fields.text({ label: 'Consent note', multiline: true }),
						submitLabel: fields.text({ label: 'Submit button label' }),
					},
					{ label: 'Contact form' }
				),
			},
		}),
	},

	collections: {
		/* ---------------- Services ---------------- */
		services: collection({
			label: 'Services',
			slugField: 'title',
			path: 'src/content/services/*',
			format: { contentField: 'body' },
			columns: ['title', 'order'],
			schema: {
				title: fields.slug({ name: { label: 'Title' } }),
				order: fields.integer({ label: 'Sort order', defaultValue: 0 }),
				summary: fields.text({
					label: 'Summary',
					description: 'One or two sentences shown on service cards.',
					multiline: true,
					validation: { isRequired: true },
				}),
				image: imageField('Image (optional)', 'services'),
				badge: fields.text({
					label: 'Badge',
					description: 'Short highlight under the page title, e.g. an award.',
				}),
				offerings: fields.array(
					fields.object({
						name: fields.text({ label: 'Name' }),
						description: fields.text({ label: 'Description', multiline: true }),
					}),
					{
						label: 'Offerings',
						itemLabel: (props) => props.fields.name.value || 'Offering',
					}
				),
				features: fields.array(
					fields.object({
						title: fields.text({ label: 'Title' }),
						description: fields.text({ label: 'Description', multiline: true }),
					}),
					{
						label: 'Why choose us',
						description: 'Optional list of reasons shown on the service page.',
						itemLabel: (props) => props.fields.title.value || 'Reason',
					}
				),
				body: richText('Body'),
				cta: ctaFields(),
				seo: seoFields,
			},
		}),

		/* ---------------- Case studies ---------------- */
		caseStudies: collection({
			label: 'Case studies',
			slugField: 'title',
			path: 'src/content/case-studies/*',
			format: { contentField: 'body' },
			columns: ['title', 'client'],
			schema: {
				title: fields.slug({ name: { label: 'Title' } }),
				service: fields.relationship({
					label: 'Service',
					collection: 'services',
					validation: { isRequired: true },
				}),
				client: fields.text({ label: 'Client' }),
				cost: fields.text({ label: 'Cost' }),
				results: fields.array(
					fields.object({
						value: fields.text({ label: 'Value', description: 'e.g. +100%' }),
						label: fields.text({ label: 'Label', description: 'e.g. Instagram reach' }),
					}),
					{
						label: 'Key results',
						itemLabel: (props) =>
							`${props.fields.value.value} ${props.fields.label.value}`.trim() || 'Result',
					}
				),
				image: imageField('Image (optional)', 'case-studies'),
				body: richText('Details'),
			},
		}),

		/* ---------------- Testimonials ---------------- */
		testimonials: collection({
			label: 'Testimonials',
			slugField: 'name',
			path: 'src/content/testimonials/*',
			format: { data: 'yaml' },
			columns: ['name', 'featured'],
			schema: {
				name: fields.slug({ name: { label: 'Name' } }),
				role: fields.text({ label: 'Role or company' }),
				quote: fields.text({ label: 'Quote', multiline: true, validation: { isRequired: true } }),
				rating: fields.integer({
					label: 'Star rating',
					defaultValue: 5,
					validation: { min: 0, max: 5 },
				}),
				services: fields.multiRelationship({
					label: 'Show on these service pages',
					collection: 'services',
				}),
				featured: fields.checkbox({ label: 'Feature on home page', defaultValue: false }),
			},
		}),

		/* ---------------- FAQs ---------------- */
		faqs: collection({
			label: 'FAQs',
			slugField: 'question',
			path: 'src/content/faqs/*',
			format: { contentField: 'answer' },
			columns: ['question', 'category'],
			schema: {
				question: fields.slug({ name: { label: 'Question' } }),
				category: fields.select({
					label: 'Category',
					options: [
						{ label: 'Services', value: 'services' },
						{ label: 'Pricing & billing', value: 'pricing' },
						{ label: 'About us', value: 'about' },
					],
					defaultValue: 'services',
				}),
				order: fields.integer({ label: 'Sort order', defaultValue: 0 }),
				answer: fields.markdoc({
					label: 'Answer',
					options: { heading: false, image: false, table: false, codeBlock: false },
				}),
			},
		}),

		/* ---------------- Team ---------------- */
		team: collection({
			label: 'Team',
			slugField: 'name',
			path: 'src/content/team/*',
			format: { contentField: 'bio' },
			columns: ['name', 'role'],
			schema: {
				name: fields.slug({ name: { label: 'Name' } }),
				role: fields.text({ label: 'Role' }),
				order: fields.integer({ label: 'Sort order', defaultValue: 0 }),
				photo: imageField('Photo', 'team'),
				bio: fields.markdoc({
					label: 'Bio',
					options: { heading: false, image: false, table: false, codeBlock: false },
				}),
			},
		}),

		/* ---------------- Generic pages ---------------- */
		pages: collection({
			label: 'Other pages',
			slugField: 'title',
			path: 'src/content/pages/*',
			format: { contentField: 'body' },
			columns: ['title'],
			schema: {
				title: fields.slug({
					name: { label: 'Title' },
					slug: { description: 'The page URL, e.g. "privacy-policy" → /privacy-policy' },
				}),
				lead: fields.text({ label: 'Lead', multiline: true }),
				image: imageField('Image (optional)', 'pages'),
				showNewsletter: fields.checkbox({
					label: 'Show newsletter signup',
					defaultValue: false,
				}),
				body: richText('Body'),
				seo: seoFields,
			},
		}),
	},
});
