import { api } from '@/lib/api'
import { contentApiUrl } from '@/lib/contentApi'
import type { CategoriesResponse } from '@/types'

export const categoriesApi = {
  list: (signal?: AbortSignal) =>
    api<CategoriesResponse>({
      url: contentApiUrl('/getCategories'),
      signal,
    }),
}
