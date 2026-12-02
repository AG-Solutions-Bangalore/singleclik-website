import { env } from '@/lib/env'
import type { PageMeta } from '@/types'

export const blogsSeo: PageMeta & { jsonLd: Record<string, unknown> } = {
  title: 'Blog – Insights for Businesses & Customers',
  description:
    'Guides, tips and updates from SingleClik on finding trusted local businesses, hiring safely and growing your business online.',
  keywords:
    'SingleClik blog, local business guides, trusted businesses, hiring tips, business growth',
  author: 'SingleClik',
  publisher: 'SingleClik',
  path: '/blogs',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'SingleClik Blog',
    description:
      'Guides, tips and updates on finding trusted businesses and growing online.',
    url: `${env.siteUrl}/blogs`,
    publisher: {
      '@type': 'Organization',
      name: env.siteName,
      url: env.siteUrl,
    },
  },
}
