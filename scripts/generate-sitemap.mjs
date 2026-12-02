#!/usr/bin/env node
/**
 * Sitemap generator.
 *
 * Run with:  npm run sitemap
 * Output:    public/sitemap.xml
 *
 * Static routes live in STATIC_ROUTES. Blog routes are fetched from the
 * content API at build time; if the API is unavailable the build still
 * succeeds with the static routes.
 */
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const SITE_URL = process.env.SITE_URL ?? 'https://singleclik.example.com'
const CONTENT_API_URL =
  process.env.CONTENT_API_URL ?? 'https://singleclik.com/api/public/api'
const OUTPUT = join(__dirname, '..', 'public', 'sitemap.xml')
const GENERATED_AT = new Date().toISOString().slice(0, 10)

/** @type {{ path: string; changefreq?: string; priority?: number; lastmod?: string }[]} */
const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/about-platform', changefreq: 'monthly', priority: 0.8 },
  { path: '/how-it-works', changefreq: 'monthly', priority: 0.8 },
  { path: '/categories', changefreq: 'weekly', priority: 0.8 },
  { path: '/privacy-trust', changefreq: 'monthly', priority: 0.7 },
  { path: '/faq', changefreq: 'monthly', priority: 0.7 },
  { path: '/testimonials', changefreq: 'monthly', priority: 0.6 },
  { path: '/join-as-business', changefreq: 'monthly', priority: 0.7 },
  { path: '/privacy-policy', changefreq: 'monthly', priority: 0.6 },
  { path: '/blogs', changefreq: 'weekly', priority: 0.7 },
]

const normalizeDate = (value) => {
  if (!value) return GENERATED_AT
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? GENERATED_AT : date.toISOString().slice(0, 10)
}

const fetchBlogRoutes = async () => {
  try {
    const response = await fetch(`${CONTENT_API_URL}/getBlogs`, {
      signal: AbortSignal.timeout(10_000),
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const payload = await response.json()
    const blogs = Array.isArray(payload?.data) ? payload.data : []

    return blogs
      .filter((blog) => typeof blog?.blog_slug === 'string' && blog.blog_slug.length > 0)
      .map((blog) => ({
        path: `/blogs/${blog.blog_slug}`,
        changefreq: 'monthly',
        priority: 0.6,
        lastmod: normalizeDate(blog.blog_updated_date ?? blog.blog_created_date),
      }))
  } catch (error) {
    console.warn(
      `! Could not fetch blog URLs (${error instanceof Error ? error.message : String(error)}); continuing with static routes.`,
    )
    return []
  }
}

const blogRoutes = await fetchBlogRoutes()
const ROUTES = [...STATIC_ROUTES, ...blogRoutes]

const urlEntries = ROUTES.map(
  ({ path, changefreq = 'monthly', priority = 0.5, lastmod = GENERATED_AT }) => {
    const loc = `${SITE_URL}${path}`
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority.toFixed(1)}</priority>
  </url>`
  },
).join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`

writeFileSync(OUTPUT, xml, 'utf8')
console.log(`✓ sitemap.xml written (${ROUTES.length} URLs) → ${OUTPUT}`)
