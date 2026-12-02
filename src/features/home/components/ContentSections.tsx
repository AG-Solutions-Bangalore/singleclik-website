import { useLocation } from 'react-router-dom'
import { FaqSection } from './FaqSection'
import { TestimonialsSection } from './TestimonialsSection'

const routeFromPath = (
  pathname: string,
  aliases: Record<string, string>,
): string => {
  const alias = aliases[pathname]
  if (alias) return alias
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/blogs') || pathname === '/blog' || pathname.startsWith('/blog/')) {
    return 'blogs'
  }
  return pathname.replace(/^\/+/, '')
}

/**
 * Route-aware FAQ + testimonial sections.
 *
 * Both APIs are queried on every page. Each section renders only when its
 * endpoint returns at least one item for the current route; otherwise it
 * stays hidden.
 */
export const ContentSections = () => {
  const { pathname } = useLocation()

  const faqRoute = routeFromPath(pathname, {
    '/help-center': 'faq',
  })

  const testimonialRoute = routeFromPath(pathname, {
    '/help-center': 'faq',
    '/testimonials': 'home',
    '/reviews': 'home',
  })

  return (
    <>
      <FaqSection route={faqRoute} />
      <TestimonialsSection route={testimonialRoute} />
    </>
  )
}
