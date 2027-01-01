// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeCaseStudySections from './src/plugins/rehype-case-study-sections.mjs';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://alexbussey.com',
  integrations: [mdx(), sitemap()],

  markdown: {
      // unified (remark/rehype) rather than Astro 7's default Sätteri, so the plugin ecosystem is available.
      // Smartypants (curly quotes, en/em dashes, ellipses) and GFM stay on by default.
      processor: unified({ rehypePlugins: [rehypeCaseStudySections] }),
      shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
	},

  // Prerender in Node (not workerd) so astro-og-canvas can read font files from node_modules.
  adapter: cloudflare({ prerenderEnvironment: 'node' }),
});