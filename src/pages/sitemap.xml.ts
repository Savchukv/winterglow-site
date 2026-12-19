import type { APIRoute } from 'astro';
import { paths, release, urls } from '../data/site';
import type { Lang, PageKey } from '../data/site';

const langs: Lang[] = ['ru', 'en'];

export const GET: APIRoute = () => {
  const entries = (Object.keys(paths) as PageKey[]).flatMap((page) =>
    langs.map((lang) => {
      const alternates = langs
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${urls.site}${paths[page][l]}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${urls.site}${paths[page].ru}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${urls.site}${paths[page][lang]}</loc>\n    <lastmod>${release.date}</lastmod>\n${alternates}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
