import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { isWriteupHidden, getWriteupLockState } from '../utils/writeupControls';

export async function GET(context: APIContext) {
  const writeups = (
    await getCollection(
      'writeups',
      ({ id, data }) => !data.draft && !isWriteupHidden(id) && !getWriteupLockState(id).locked
    )
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: 'Krinoa · Security Portfolio & CTF Writeups',
    description:
      'Digital Forensics, Network Forensics, CTF writeups, and security tooling by Lê Vũ Khánh Minh (Krinoa).',
    site: context.site || 'https://1403-minhlele.github.io',
    items: writeups.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/writeups/${post.id}/`,
    })),
  });
}
