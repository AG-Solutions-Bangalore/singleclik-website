import { api } from '@/lib/api'
import { contentApiUrl } from '@/lib/contentApi'
import type { BlogDetailResponse, BlogListResponse } from '@/types'

export const blogsApi = {
  front: (signal?: AbortSignal) =>
    api<BlogListResponse>({ url: contentApiUrl('/getFrontBlogs'), signal }),

  featured: (signal?: AbortSignal) =>
    api<BlogListResponse>({ url: contentApiUrl('/getFeaturedBlogs'), signal }),

  list: (signal?: AbortSignal) =>
    api<BlogListResponse>({ url: contentApiUrl('/getBlogs'), signal }),

  bySlug: (slug: string, signal?: AbortSignal) =>
    api<BlogDetailResponse>({
      url: contentApiUrl(`/getBlogsBySlug/${encodeURIComponent(slug)}`),
      signal,
    }),
}
