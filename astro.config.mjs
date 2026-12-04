import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

// lastmod only where a real date exists: essays (updatedDate, else pubDate) and tool pages (checked date).
const lastmod = new Map();
for (const f of readdirSync('./src/content/writing')) {
	if (!f.endsWith('.md') || f.startsWith('_')) continue;
	const fm = readFileSync(`./src/content/writing/${f}`, 'utf8').split('---')[1] ?? '';
	const d = /^updatedDate:\s*(\S+)/m.exec(fm)?.[1] ?? /^pubDate:\s*(\S+)/m.exec(fm)?.[1];
	if (d) lastmod.set(`/writing/${f.replace(/\.md$/, '')}`, d);
}
const toolsSrc = readFileSync('./src/lib/tools.ts', 'utf8');
const toolsDate = /export const MODIFIED = '([\d-]+)'/.exec(toolsSrc)?.[1];
// A tool entry's own `modified` (newer pages) wins over the shared MODIFIED date.
const toolSlugs = [...toolsSrc.matchAll(/^\t\tslug: '([^']+)'/gm)];
toolSlugs.forEach((m, i) => {
	const block = toolsSrc.slice(m.index, toolSlugs[i + 1]?.index);
	const own = /^\t\tmodified: ['"]([\d-]+)['"]/m.exec(block)?.[1];
	const d = own ?? toolsDate;
	if (d) lastmod.set(`/tools/${m[1]}`, d);
});
if (toolsDate) lastmod.set('/tools', toolsDate);

// pSEO engine pages: /tools/best/<slug> and /tools/compare/<slug>, resolved JSON written by scripts/pseo/run.mjs.
const pseoNoindex = new Set();
const pseoPagesDir = './src/data/pseo/pages';
if (existsSync(pseoPagesDir)) {
	for (const f of readdirSync(pseoPagesDir)) {
		if (!f.endsWith('.json')) continue;
		const page = JSON.parse(readFileSync(`${pseoPagesDir}/${f}`, 'utf8'));
		const path = `/tools/${page.route}/${page.slug}`;
		if (page.status === 'noindex') {
			pseoNoindex.add(path);
		} else if (page.modified) {
			lastmod.set(path, page.modified);
		}
	}
}

export default defineConfig({
	site: 'https://thejonmartin.com',

	// 'file' keeps legacy Four Laws URLs slash-less (outreach/backlinks); main-site trailing-slash paths redirect in public/_redirects.
	build: { format: 'file' },

	integrations: [
		sitemap({
			// TheJonMartin Tools' public pages are proxied from the app (public/_redirects,
			// status 200), so Astro doesn't see them. List them so the sitemap matches
			// the canonicals the app now emits (https://thejonmartin.com/<path>).
			customPages: ['/pricing', '/docs', '/sample-report', '/support', '/terms', '/privacy', '/refund'].map(
				(p) => `https://thejonmartin.com${p}`,
			),
			// Must match every noindex page (Base/FourLawsLayout): /thanks-contact, /thanks-consulting, /404, and noindex pSEO engine pages.
			filter: (page) => {
				if (/\/(thanks-contact|thanks-consulting|404)(\.html)?$/.test(page)) return false;
				const pathname = new URL(page).pathname.replace(/\.html$/, '');
				return !pseoNoindex.has(pathname);
			},

			// build.format 'file' emits .html; strip so sitemap URLs match layout canonicals.
			serialize(item) {
				item.url = item.url.replace(/index\.html$/, '').replace(/\.html$/, '');
				const d = lastmod.get(new URL(item.url).pathname);
				if (d) item.lastmod = new Date(d).toISOString();
				return item;
			},
		}),
	],
});
