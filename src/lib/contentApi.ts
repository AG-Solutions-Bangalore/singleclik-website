import { env } from './env'

/**
 * Build an absolute URL for the SingleClik content API.
 * Keeps the base URL in one place and tolerates a trailing slash in env.
 */
export const contentApiUrl = (path: string): string => {
  const base = env.contentApiBaseUrl.replace(/\/+$/, '')
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${base}${normalizedPath}`
}
