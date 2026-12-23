import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, site } from '../lib/site';

export async function GET(context: APIContext) {
	const posts = await getPosts();
	return rss({
		title: `${site.short} — Writing`,
		description: 'Notes on the web, tooling and the craft of shipping.',
		site: context.site!,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.summary,
			pubDate: post.data.date,
			link: `/writing/${post.id}/`,
		})),
	});
}
