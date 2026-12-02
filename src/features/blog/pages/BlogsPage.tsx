import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, RotateCw } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button } from '@/components/ui'
import { ContentSections } from '@/features/home/components/ContentSections'
import { blogsSeo } from '../seo/blog.seo'
import { useBlogs, useFeaturedBlogs } from '../hooks/useBlogs'
import { BlogCard } from '../components/BlogCard'
import { formatBlogCategories } from '../lib/categories'
import { formatBlogDate, resolveBlogImage } from '../lib/images'

const BlogGridSkeleton = () => (
  <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[0, 1, 2, 3, 4, 5].map((item) => (
      <div
        key={item}
        className="h-[360px] animate-pulse rounded-2xl border border-border bg-surface-2/70"
      />
    ))}
  </div>
)

export const BlogsPage = () => {
  const blogsQuery = useBlogs()
  const featuredQuery = useFeaturedBlogs()

  const blogs = blogsQuery.data?.data ?? []
  const images = blogsQuery.data?.image_url ?? []
  const featured = featuredQuery.data?.data?.[0]
  const featuredImages = featuredQuery.data?.image_url ?? images

  const isPending = blogsQuery.isPending
  const isError = blogsQuery.isError
  const rest = featured
    ? blogs.filter(
        (blog) => blog.id !== featured.id && blog.blog_slug !== featured.blog_slug,
      )
    : blogs
  const featuredCategories = formatBlogCategories(featured?.categories)

  return (
    <>
      <Seo {...blogsSeo} />

      <section className="py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-softer px-4 py-1.5 text-xs font-semibold text-brand dark:bg-brand-soft/20">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              SingleClik Blog
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-fg sm:text-4xl lg:text-5xl">
              Insights for smarter connections
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Practical guides on finding trusted businesses, hiring with confidence and growing
              your business online.
            </p>
          </header>

          {isPending ? (
            <BlogGridSkeleton />
          ) : isError ? (
            <div className="mt-12 rounded-2xl border border-border bg-surface/40 px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-fg">Unable to load articles</h2>
              <p className="mt-2 text-sm text-muted">
                Please check your connection and try again.
              </p>
              <Button
                onClick={() => {
                  void blogsQuery.refetch()
                }}
                className="mt-6"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                Try again
              </Button>
            </div>
          ) : blogs.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-border bg-surface/40 px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-fg">No articles yet</h2>
              <p className="mt-2 text-sm text-muted">
                New guides and updates are on the way. Check back soon.
              </p>
            </div>
          ) : (
            <>
              {featured && (
                <div className="mt-10 overflow-hidden rounded-3xl border border-brand/15 bg-gradient-to-br from-brand-softer/70 via-bg to-brand-softer/30 dark:from-brand-soft/10 dark:via-surface dark:to-surface">
                  <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-2 lg:items-center">
                    <Link
                      to={`/blogs/${featured.blog_slug}`}
                      className="group overflow-hidden rounded-2xl bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                    >
                      <img
                        src={resolveBlogImage(featured, featuredImages)}
                        alt={featured.blog_banner_image_alt || featured.blog_title}
                        title={featured.blog_title}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/9] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                        <span className="rounded-full bg-brand px-3 py-1 text-white">
                          Featured
                        </span>
                        {featuredCategories && (
                          <span className="rounded-full border border-border bg-bg px-3 py-1 text-muted">
                            {featuredCategories}
                          </span>
                        )}
                        <time
                          dateTime={featured.blog_created_date}
                          className="text-muted"
                        >
                          {formatBlogDate(featured.blog_created_date)}
                        </time>
                      </div>

                      <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-fg sm:text-3xl">
                        <Link
                          to={`/blogs/${featured.blog_slug}`}
                          className="transition-colors hover:text-brand"
                        >
                          {featured.blog_title}
                        </Link>
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                        {featured.blog_short_description}
                      </p>

                      <Link
                        to={`/blogs/${featured.blog_slug}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                      >
                        Read article
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {rest.length > 0 && (
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} images={images} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <ContentSections />
    </>
  )
}
