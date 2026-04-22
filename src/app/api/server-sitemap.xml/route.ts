import { NextResponse } from 'next/server';
import { catalogData, typesData } from '@/data/staticData';

export const GET = async () => {
  const staticPages = ['', 'contacts', 'factories', 'technique', 'lines', 'catalog'];

  const itemUrls = catalogData
    .filter(item => item.type_id !== null)
    .map(({ id, type_id }) => {
      const type = typesData.find(t => t.id === type_id);
      if (!type) return '';
      return `<url>
      <loc>https://kamchatka-china-bridge.ru/catalog/${type.slug}/${id}</loc>
      <changefreq>weekly</changefreq>
    </url>`;
    })
    .filter(Boolean)
    .join('');

  const typeUrls = typesData
    .map(({ slug }) => `<url>
      <loc>https://kamchatka-china-bridge.ru/catalog/${slug}</loc>
      <changefreq>weekly</changefreq>
    </url>`)
    .join('');

  const staticUrls = staticPages
    .map(path => `<url>
      <loc>https://kamchatka-china-bridge.ru/${path}</loc>
      <changefreq>monthly</changefreq>
    </url>`)
    .join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${staticUrls}
      ${typeUrls}
      ${itemUrls}
    </urlset>`;

  return new NextResponse(sitemap, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
