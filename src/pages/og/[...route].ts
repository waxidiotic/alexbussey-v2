import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { formatDate, getPosts, site } from '../../lib/site';

/**
 * Social cards, drawn at build time to echo the home-page hero: regular-weight serif with tight
 * tracking, one italic accent phrase with a hand-drawn underline. Palette is the dark theme from
 * global.css, converted from OKLCH to sRGB.
 *   /og/<post-id>.png  one per post
 *   /og/default.png    every other page
 */
const W = 1200;
const H = 630;
const color = {
	paper: '#091d15',
	ink: '#e3eae4',
	lede: '#c7d1c9',
	mute: '#9fb0a4',
	accent: '#88d1a2',
};

// Satori can't read woff2, so the fonts are TTF copies of Source Serif 4 and Inter (both OFL).
const fontDir = join(process.cwd(), 'src/assets/og-fonts');
const fonts = await Promise.all(
	[
		['Source Serif 4', 'SourceSerif4-Regular.ttf', 'normal', 400],
		['Source Serif 4', 'SourceSerif4-Italic.ttf', 'italic', 400],
		['Inter', 'Inter-Medium.ttf', 'normal', 500],
	].map(async ([name, file, style, weight]) => ({
		name: name as string,
		data: await readFile(join(fontDir, file as string)),
		style: style as 'normal' | 'italic',
		weight: weight as 400 | 500,
	})),
);

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, children?: unknown, props = {}): Node => ({
	type,
	props: { style, children, ...props },
});

// Same squiggle as `.draw` in global.css.
const squiggle = (size: number) =>
	el(
		'svg',
		{ position: 'absolute', left: '-2%', bottom: -size * 0.14, width: '104%', height: size * 0.2 },
		[
			{
				type: 'path',
				props: {
					d: 'M2 8 C 40 2, 80 12, 120 6 S 180 4, 198 7',
					fill: 'none',
					stroke: color.accent,
					'stroke-width': 2.4,
					'stroke-linecap': 'round',
				},
			},
		],
		{ viewBox: '0 0 200 12', preserveAspectRatio: 'none' },
	);

/** The title as flex items, so the highlighted phrase stays on one line and can carry its underline. */
function headline(title: string, highlight: string | undefined, size: number): Node {
	const phrase =
		highlight && title.includes(highlight)
			? highlight
			: title
					.split(/\s+/)
					.at(-1)!
					.replace(/[.,:;!?]+$/, '');
	const at = title.lastIndexOf(phrase);
	const before = title.slice(0, at).split(/\s+/).filter(Boolean);
	const tail = title.slice(at + phrase.length);
	const trailing = tail.match(/^\S*/)![0];
	const after = tail.slice(trailing.length).split(/\s+/).filter(Boolean);
	const gap = size * 0.26;
	const word = (w: string, last = false) => el('div', { marginRight: last ? 0 : gap }, w);

	const items: Node[] = before.map((w) => word(w));
	items.push(
		el('div', { position: 'relative', display: 'flex', marginRight: trailing ? 0 : gap }, [
			el('div', { fontStyle: 'italic', color: color.accent }, phrase),
			squiggle(size),
		]),
	);
	if (trailing) items.push(word(trailing, after.length === 0 && false));
	items.push(...after.map((w) => word(w)));
	// Re-add the space after trailing punctuation.
	if (trailing && after.length) items[before.length + 1] = word(trailing);

	return el(
		'div',
		{
			display: 'flex',
			flexWrap: 'wrap',
			fontFamily: 'Source Serif 4',
			fontWeight: 400,
			fontSize: size,
			lineHeight: 1.06,
			letterSpacing: '-0.03em',
			color: color.ink,
			lineClamp: 3,
		},
		items,
	);
}

const tree = el(
	'svg',
	{ width: 28, height: 36 },
	[
		{
			type: 'path',
			props: {
				d: 'M20 47V34M9 34h22L20 19ZM12.5 24h15L20 10Z',
				fill: 'none',
				stroke: color.accent,
				'stroke-width': 3,
				'stroke-linecap': 'round',
				'stroke-linejoin': 'round',
			},
		},
	],
	{ viewBox: '0 0 40 52' },
);

function card({ eyebrow, title, highlight, lede }: Card): Node {
	const size = title.length > 90 ? 58 : title.length > 55 ? 72 : 84;
	return el(
		'div',
		{
			display: 'flex',
			flexDirection: 'column',
			width: W,
			height: H,
			padding: '72px 80px',
			background: color.paper,
		},
		[
			el(
				'div',
				{
					fontFamily: 'Inter',
					fontWeight: 500,
					fontSize: 20,
					letterSpacing: '0.07em',
					textTransform: 'uppercase',
					color: color.mute,
				},
				eyebrow,
			),
			el('div', { display: 'flex', marginTop: 28 }, [headline(title, highlight, size)]),
			el(
				'div',
				{
					marginTop: 36,
					fontFamily: 'Source Serif 4',
					fontSize: 32,
					lineHeight: 1.4,
					color: color.lede,
					maxWidth: 940,
					lineClamp: 3,
				},
				lede,
			),
			el('div', { display: 'flex', alignItems: 'center', position: 'absolute', left: 80, bottom: 56 }, [
				tree,
				el(
					'div',
					{ marginLeft: 16, fontFamily: 'Inter', fontWeight: 500, fontSize: 22, color: color.mute },
					new URL(site.url).host,
				),
			]),
		],
	);
}

interface Card {
	eyebrow: string;
	title: string;
	highlight?: string;
	lede: string;
}

export const getStaticPaths = (async () => {
	const posts = await getPosts();
	const cards: [string, Card][] = [
		[
			'default',
			{
				eyebrow: `${site.role} · ${site.location}`,
				title: site.name,
				highlight: 'Bussey',
				lede: 'I build software for the web, front to back.',
			},
		],
		...posts.map((post): [string, Card] => [
			post.id,
			{
				eyebrow: `${formatDate(post.data.date)} · ${post.data.readTime}`,
				title: post.data.title,
				highlight: post.data.highlight,
				lede: post.data.summary,
			},
		]),
	];
	return cards.map(([id, props]) => ({ params: { route: `${id}.png` }, props }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const svg = await satori(card(props as Card) as never, { width: W, height: H, fonts });
	const png = new Resvg(svg).render().asPng();
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
