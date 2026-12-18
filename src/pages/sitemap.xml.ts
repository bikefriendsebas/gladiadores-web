import { eventos } from '../data/site';

const paginas = ['/', '/calendario/', '/resultados/', '/quienes-somos/', '/patrocinadores/', '/galeria/', '/reglamento/', '/contacto/', '/privacidad/'];

export function GET({ site }: { site: URL }) {
  const urls = [...paginas, ...eventos.map((e) => `/eventos/${e.slug}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
