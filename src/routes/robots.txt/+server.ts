import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
	return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${url.origin}/sitemap.xml\n`, {
		headers: { 'content-type': 'text/plain; charset=utf-8' }
	});
};
