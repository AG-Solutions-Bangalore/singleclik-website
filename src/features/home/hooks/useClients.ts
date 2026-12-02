import { useQuery } from '@tanstack/react-query'
import { clientsApi } from '../api/clients.api'
import type { ClientResponse } from '@/types'

export const clientKeys = {
  all: ['clients'] as const,
  list: () => [...clientKeys.all, 'list'] as const,
}

/**
 * Clients hook — available for future UI. Not consumed anywhere yet.
 */
export const useClients = () =>
  useQuery<ClientResponse>({
    queryKey: clientKeys.list(),
    queryFn: ({ signal }) => clientsApi.list(signal),
    staleTime: 1000 * 60 * 15,
  })
