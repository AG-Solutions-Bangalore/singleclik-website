import { api } from '@/lib/api'
import { contentApiUrl } from '@/lib/contentApi'
import type { ClientResponse } from '@/types'

/**
 * Clients API — wired for future use. Intentionally not rendered in the UI.
 */
export const clientsApi = {
  list: (signal?: AbortSignal) =>
    api<ClientResponse>({ url: contentApiUrl('/getClient'), signal }),
}
