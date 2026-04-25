import { SITE_CONFIG } from './seo'

export const SITEMAP_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/management', priority: '0.9', changefreq: 'monthly' },
  { path: '/process', priority: '0.9', changefreq: 'monthly' },
  { path: '/stakeholders', priority: '0.8', changefreq: 'monthly' },
  { path: '/entities', priority: '0.8', changefreq: 'weekly' },
  { path: '/devs', priority: '0.7', changefreq: 'monthly' },
]

export function generateSitemap() {
  const urls = SITEMAP_ROUTES.map(
    (route) => `
  <url>
    <loc>${SITE_CONFIG.url}${route.path}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
  ).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`
}
