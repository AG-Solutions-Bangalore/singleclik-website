import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import type { ApiImageUrl, Blog } from '@/types'
import { formatBlogCategories } from '../lib/categories'
import { formatBlogDate, resolveBlogImage } from '../lib/images'

export interface BlogCardProps {
  blog: Blog
  images?: ApiImageUrl[]
  featured?: boolean
}

export const BlogCard = ({ blog, images, featured = false }: BlogCardProps) => {
  const image = resolveBlogImage(blog, images)
  const date = formatBlogDate(blog.blog_created_date)
  const categories = formatBlogCategories(blog.categories)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-md">
      <Link
        to={`/blogs/${blog.blog_slug}`}
        className="flex h-full flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-surface-2">
          <img
            src={image}
            alt={blog.blog_banner_image_alt || blog.blog_title}
            title={blog.blog_title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {categories && (
            <span className="absolute left-3 top-3 rounded-full bg-bg/90 px-3 py-1 text-xs font-semibold text-brand shadow-sm backdrop-blur">
              {categories}
            </span>
          )}
          {featured && (
            <span className="absolute right-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white shadow-sm">
              Featured
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2 text-xs text-muted">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {date && <time dateTime={blog.blog_created_date}>{date}</time>}
          </div>

          <h3 className="mt-3 text-lg font-bold leading-snug text-fg transition-colors group-hover:text-brand">
            {blog.blog_title}
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
            {blog.blog_short_description}
          </p>

          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand">
            Read article
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
