import { useQuery } from '@tanstack/react-query'
import { faqsApi } from '../api/faqs.api'
import type { FaqResponse } from '@/types'

export const faqKeys = {
  all: ['faqs'] as const,
  route: (route: string) => [...faqKeys.all, route] as const,
}

export const useFaqs = (route: string) =>
  useQuery<FaqResponse>({
    queryKey: faqKeys.route(route),
    queryFn: ({ signal }) => faqsApi.byRoute(route, signal),
    enabled: Boolean(route),
    staleTime: 1000 * 60 * 15,
  })
