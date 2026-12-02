import { getCollection } from 'astro:content';

// Singletons (settings, home, about, contact) are collections with one entry.
async function single<K extends 'settings' | 'home' | 'about' | 'contact'>(name: K) {
	const [entry] = await getCollection(name);
	if (!entry) throw new Error(`Missing content: src/content/singletons/${name}`);
	return entry;
}

export const getSettings = async () => (await single('settings')).data;
export const getHome = async () => (await single('home')).data;
export const getAbout = () => single('about');
export const getContact = async () => (await single('contact')).data;

// Sort helper for entries with an `order` field:
// (await getCollection('services')).sort(byOrder)
export const byOrder = <T extends { data: { order?: number | null } }>(a: T, b: T) =>
	(a.data.order ?? 0) - (b.data.order ?? 0);

/** Button links fall back to the booking link in Site settings, then /contact. */
export async function resolveHref(href?: string | null) {
	if (href) return href;
	return (await getSettings()).bookingUrl || '/contact';
}

export const isExternal = (href: string) => /^https?:\/\//.test(href);
