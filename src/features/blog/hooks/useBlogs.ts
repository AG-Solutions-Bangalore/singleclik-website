import { useQuery } from '@tanstack/react-query'
import { blogsApi } from '../api/blogs.api'
import type { BlogDetailResponse, BlogListResponse } from '@/types'

export const blogKeys = {
  all: ['blogs'] as const,
  front: () => [...blogKeys.all, 'front'] as const,
  featured: () => [...blogKeys.all, 'featured'] as const,
  list: () => [...blogKeys.all, 'list'] as const,
  detail: (slug: string) => [...blogKeys.all, 'detail', slug] as const,
}

const CONTENT_STALE_TIME = 1000 * 60 * 15

export const useFrontBlogs = () =>
  useQuery<BlogListResponse>({
    queryKey: blogKeys.front(),
    queryFn: ({ signal }) => blogsApi.front(signal),
    staleTime: CONTENT_STALE_TIME,
  })

export const useFeaturedBlogs = () =>
  useQuery<BlogListResponse>({
    queryKey: blogKeys.featured(),
    queryFn: ({ signal }) => blogsApi.featured(signal),
    staleTime: CONTENT_STALE_TIME,
  })

export const useBlogs = () =>
  useQuery<BlogListResponse>({
    queryKey: blogKeys.list(),
    queryFn: ({ signal }) => blogsApi.list(signal),
    staleTime: CONTENT_STALE_TIME,
  })

export const useBlogBySlug = (slug: string | undefined) =>
  useQuery<BlogDetailResponse>({
    queryKey: blogKeys.detail(slug ?? ''),
    queryFn: ({ signal }) => blogsApi.bySlug(slug ?? '', signal),
    enabled: Boolean(slug),
    staleTime: CONTENT_STALE_TIME,
  })
