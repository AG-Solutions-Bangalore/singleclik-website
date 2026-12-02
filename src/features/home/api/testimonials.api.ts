import { api } from '@/lib/api'
import { contentApiUrl } from '@/lib/contentApi'
import type { TestimonialResponse } from '@/types'

export const testimonialsApi = {
  byRoute: (route: string, signal?: AbortSignal) =>
    api<TestimonialResponse>({
      url: contentApiUrl(`/getTestimonial/${encodeURIComponent(route)}`),
      signal,
    }),
}
