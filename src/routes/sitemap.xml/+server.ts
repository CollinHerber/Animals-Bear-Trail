import type { RequestHandler } from './$types';

const pages = ['/', '/about', '/menu'];

export const GET: RequestHandler = ({ url }) => {
	const entries = pages
		.map((path) => `<url><loc>${url.origin}${path}</loc><changefreq>monthly</changefreq><priority>${path === '/' ? '1.0' : '0.8'}</priority></url>`)
		.join('');
	const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;

	return new Response(body, {
		headers: { 'content-type': 'application/xml; charset=utf-8' }
	});
};
