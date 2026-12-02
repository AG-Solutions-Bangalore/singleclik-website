import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  RotateCw,
  Tag,
  User,
} from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button } from '@/components/ui'
import { FaqAccordion, type FaqAccordionItem } from '@/components/common/FaqAccordion'
import { ContentSections } from '@/features/home/components/ContentSections'
import { NotFoundPage } from '@/features/not-found/pages/NotFoundPage'
import { env } from '@/lib/env'
import { useBlogBySlug } from '../hooks/useBlogs'
import { formatBlogCategories } from '../lib/categories'
import { formatBlogDate, resolveBlogImage } from '../lib/images'

const BlogDetailSkeleton = () => (
  <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div className="mx-auto w-full max-w-5xl">
      <div className="h-4 w-48 animate-pulse rounded bg-surface-2" />
      <div className="mt-6 h-10 w-3/4 animate-pulse rounded bg-surface-2" />
      <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-surface-2" />
      <div className="mt-8 aspect-[16/8] animate-pulse rounded-3xl bg-surface-2" />
      <div className="mt-8 space-y-3">
        {[0, 1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-4 w-full animate-pulse rounded bg-surface-2" />
        ))}
      </div>
    </div>
  </div>
)

const BlogErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
    <h1 className="text-2xl font-extrabold tracking-tight text-fg">
      Unable to load this article
    </h1>
    <p className="mt-3 text-sm text-muted">
      Please check your connection and try again.
    </p>
    <Button onClick={onRetry} className="mt-6">
      <RotateCw className="h-4 w-4" aria-hidden="true" />
      Try again
    </Button>
    <Link
      to="/blogs"
      className="mt-4 block text-sm font-semibold text-brand hover:underline"
    >
      Back to all articles
    </Link>
  </div>
)

export const BlogDetailPage = () => {
  const { blogSlug } = useParams<{ blogSlug: string }>()
  const { data, isPending, isError, refetch } = useBlogBySlug(blogSlug)

  if (!blogSlug) return <NotFoundPage />
  if (isPending) return <BlogDetailSkeleton />
  if (isError) {
    return (
      <BlogErrorState
        onRetry={() => {
          void refetch()
        }}
      />
    )
  }

  const blog = data?.data
  if (!blog) return <NotFoundPage />

  const image = resolveBlogImage(blog, data?.image_url)
  const categories = formatBlogCategories(blog.categories)
  const createdDate = formatBlogDate(blog.blog_created_date)
  const updatedDate = formatBlogDate(blog.blog_updated_date)
  const featured = (data?.featured ?? []).filter(
    (item) => item.id !== blog.id && item.blog_slug !== blog.blog_slug,
  )
  const faqItems: FaqAccordionItem[] = (data?.faq ?? []).map((faq, index) => ({
    id: `blog-faq-${index}`,
    question: faq.faq_que,
    answer: faq.faq_ans,
    heading: faq.faq_heading,
  }))

  const articleJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.blog_title,
    description: blog.blog_meta_description || blog.blog_short_description,
    image,
    datePublished: blog.blog_created_date,
    dateModified: blog.blog_updated_date || blog.blog_created_date,
    author: { '@type': 'Person', name: blog.created_by },
    publisher: {
      '@type': 'Organization',
      name: env.siteName,
      url: env.siteUrl,
    },
    mainEntityOfPage: `${env.siteUrl}/blogs/${blog.blog_slug}`,
  }
  if (blog.blog_meta_keywords) articleJsonLd.keywords = blog.blog_meta_keywords
  if (blog.categories) articleJsonLd.articleSection = blog.categories

  return (
    <>
      <Seo
        title={blog.blog_meta_title || blog.blog_title}
        description={blog.blog_meta_description || blog.blog_short_description}
        path={`/blogs/${blog.blog_slug}`}
        image={image}
        type="article"
        keywords={blog.blog_meta_keywords ?? undefined}
        author={blog.created_by}
        publisher={env.siteName}
        jsonLd={articleJsonLd}
      />

      <article className="py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={
              featured.length > 0
                ? 'grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start'
                : ''
            }
          >
            <div className="mx-auto w-full min-w-0 max-w-5xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="transition-colors hover:text-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/blogs" className="transition-colors hover:text-brand">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="line-clamp-1 text-fg" aria-current="page">
                {blog.blog_title}
              </li>
            </ol>
          </nav>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              {categories && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-softer px-3 py-1 text-brand dark:bg-brand-soft/20">
                  <Tag className="h-3 w-3" aria-hidden="true" />
                  {categories}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-fg sm:text-4xl lg:text-5xl">
              {blog.blog_title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {blog.blog_short_description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4" aria-hidden="true" />
                {blog.created_by}
              </span>
              {createdDate && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <time dateTime={blog.blog_created_date}>{createdDate}</time>
                </span>
              )}
              {updatedDate && updatedDate !== createdDate && (
                <span className="text-xs">Updated {updatedDate}</span>
              )}
            </div>
          </header>

          <img
            src={image}
            alt={blog.blog_banner_image_alt || blog.blog_title}
            title={blog.blog_title}
            width="1200"
            height="600"
            loading="eager"
            decoding="async"
            className="mt-8 aspect-[16/8] w-full rounded-3xl border border-border object-cover shadow-sm"
          />

          <div className="mt-10">
            <div className="min-w-0">
              {blog.blog_description ? (
                <div
                  className="blog-content"
                  dangerouslySetInnerHTML={{ __html: blog.blog_description }}
                />
              ) : (
                <p className="text-base leading-relaxed text-muted">
                  {blog.blog_short_description}
                </p>
              )}

              {(data?.previous || data?.next) && (
                <nav
                  aria-label="More articles"
                  className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
                >
                  {data?.previous && (
                    <Link
                      to={`/blogs/${data.previous.blog_slug}`}
                      className="group rounded-2xl border border-border bg-bg p-4 transition hover:border-brand/30 hover:shadow-sm"
                    >
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted">
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Previous
                      </span>
                      <p className="mt-2 text-sm font-bold text-fg transition-colors group-hover:text-brand">
                        {data.previous.blog_title}
                      </p>
                    </Link>
                  )}
                  {data?.next && (
                    <Link
                      to={`/blogs/${data.next.blog_slug}`}
                      className="group rounded-2xl border border-border bg-bg p-4 transition hover:border-brand/30 hover:shadow-sm sm:text-right"
                    >
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted sm:justify-end">
                        Next
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <p className="mt-2 text-sm font-bold text-fg transition-colors group-hover:text-brand">
                        {data.next.blog_title}
                      </p>
                    </Link>
                  )}
                </nav>
              )}

              {faqItems.length > 0 && (
                <section className="mt-12 border-t border-border pt-8" aria-label="Article FAQs">
                  <h2 className="text-2xl font-extrabold tracking-tight text-fg">
                    Frequently Asked Questions
                  </h2>
                  <FaqAccordion items={faqItems} />
                </section>
              )}

              <div className="mt-10 border-t border-border pt-8">
                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to all articles
                </Link>
              </div>
            </div>
          </div>
        </div>

            {featured.length > 0 && (
              <aside className="space-y-4" aria-label="Featured articles">
                <h2 className="text-lg font-extrabold tracking-tight text-fg">
                  Featured articles
                </h2>
                <div className="space-y-3">
                  {featured.map((item) => (
                    <Link
                      key={item.id}
                      to={`/blogs/${item.blog_slug}`}
                      className="group flex gap-3 rounded-2xl border border-border bg-bg p-3 transition hover:border-brand/30 hover:shadow-sm"
                    >
                      <img
                        src={resolveBlogImage(item, data?.image_url)}
                        alt={item.blog_banner_image_alt || item.blog_title}
                        title={item.blog_title}
                        width="96"
                        height="72"
                        loading="lazy"
                        decoding="async"
                        className="h-16 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="line-clamp-2 text-sm font-bold leading-snug text-fg transition-colors group-hover:text-brand">
                          {item.blog_title}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {formatBlogDate(item.blog_created_date)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </aside>
            )}
          </div>
        </div>
      </article>

      <ContentSections />
    </>
  )
}
