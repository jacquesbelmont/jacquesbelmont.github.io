import {defineConfig} from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// GitHub user site uses /; project repositories use /<repository>/.
// This also permits renaming the repository without breaking links.
const owner = process.env.GITHUB_REPOSITORY_OWNER || 'jacquesbelmont';
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'jacquesbelmont.github.io';
const base = repository.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : `/${repository}/`;

export default defineConfig({
 site: `https://${owner}.github.io`,
 base,
 output: 'static',
 integrations: [mdx(), sitemap()]
});
