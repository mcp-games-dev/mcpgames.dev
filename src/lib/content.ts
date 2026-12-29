import { getCollection } from 'astro:content';

export const formattedDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export const formattedNumber = new Intl.NumberFormat('en-US');

export function newestFirst<T extends { data: { date: Date } }>(a: T, b: T) {
  return b.data.date.getTime() - a.data.date.getTime();
}

export async function publishedNotes() {
  return (await getCollection('notes', ({ data }) => !data.draft)).sort(
    newestFirst,
  );
}

export async function listedVideos() {
  return (await getCollection('videos')).sort(
    (a, b) =>
      Number(b.data.status === 'published') -
        Number(a.data.status === 'published') ||
      newestFirst(a, b) ||
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      a.id.localeCompare(b.id),
  );
}
