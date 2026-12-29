import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { publishedNotes } from '../lib/content';

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: 'MCP Games field notes',
    description: 'Field notes from experiments with long-running AI agents.',
    site: site!,
    items: (await publishedNotes()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/notes/${id}/`,
      categories: data.tags,
    })),
  });
