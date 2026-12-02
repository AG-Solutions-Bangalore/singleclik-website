import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { ApiImageUrl, Blog } from '@/types'
import { useFeaturedBlogs, useFrontBlogs } from '../hooks/useBlogs'
import { BlogCard } from './BlogCard'

const BlogSkeleton = () => (
  <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[0, 1, 2].map((item) => (
      <div
        key={item}
        className="h-[360px] animate-pulse rounded-2xl border border-border bg-surface-2/70"
      />
    ))}
  </div>
)

const BlogGroup = ({
  title,
  blogs,
  images,
  featured = false,
}: {
  title: string
  blogs: Blog[]
  images?: ApiImageUrl[]
  featured?: boolean
}) => {
  if (blogs.length === 0) return null

  return (
    <div className="mt-10">
      <div className="flex items-center gap-3">
        <h3 className="text-xl font-bold tracking-tight text-fg">{title}</h3>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <BlogCard
            key={`${title}-${blog.id}`}
            blog={blog}
            images={images}
            featured={featured}
          />
        ))}
      </div>
    </div>
  )
}

export const BlogsSection = () => {
  const frontQuery = useFrontBlogs()
  const featuredQuery = useFeaturedBlogs()

  const featuredBlogs = featuredQuery.data?.data ?? []
  const frontBlogs = frontQuery.data?.data ?? []
  const images = frontQuery.data?.image_url ?? featuredQuery.data?.image_url
  const hasBlogs = featuredBlogs.length > 0 || frontBlogs.length > 0
  const isPending = frontQuery.isPending || featuredQuery.isPending

  if (!isPending && !hasBlogs) return null

  return (
    <section
      id="blogs"
      aria-label="Featured and latest blog articles"
      className="py-8 lg:py-10 bg-surface/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              Insights
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
              Featured & Latest Articles
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Practical guides and updates to help you find, hire and grow with trusted businesses.
            </p>
          </div>

          <Link
            to="/blogs"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-bg px-4 py-2 text-sm font-semibold text-fg transition hover:border-brand/30 hover:text-brand"
          >
            View all articles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        {isPending && !hasBlogs ? (
          <BlogSkeleton />
        ) : (
          <>
            <BlogGroup
              title="Featured Articles"
              blogs={featuredBlogs}
              images={images}
              featured
            />
            <BlogGroup
              title="Latest Articles"
              blogs={frontBlogs}
              images={images}
            />
          </>
        )}
      </div>
    </section>
  )
}
