import { useQuery } from '@tanstack/react-query'
import { testimonialsApi } from '../api/testimonials.api'
import type { TestimonialResponse } from '@/types'

export const testimonialKeys = {
  all: ['testimonials'] as const,
  route: (route: string) => [...testimonialKeys.all, route] as const,
}

export const useTestimonials = (route: string) =>
  useQuery<TestimonialResponse>({
    queryKey: testimonialKeys.route(route),
    queryFn: ({ signal }) => testimonialsApi.byRoute(route, signal),
    enabled: Boolean(route),
    staleTime: 1000 * 60 * 15,
  })
