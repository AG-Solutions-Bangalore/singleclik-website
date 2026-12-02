import { api } from '@/lib/api'
import { contentApiUrl } from '@/lib/contentApi'
import type { FaqResponse } from '@/types'

export const faqsApi = {
  byRoute: (route: string, signal?: AbortSignal) =>
    api<FaqResponse>({
      url: contentApiUrl(`/getFAQBySlug/${encodeURIComponent(route)}`),
      signal,
    }),
}
