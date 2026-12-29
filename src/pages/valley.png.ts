import type { APIRoute } from 'astro';
import { drawValley } from '../lib/valley';

export const GET: APIRoute = async () => {
  const image = await drawValley().toBuffer();
  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/png' },
  });
};
