import type { ApiImageUrl, Blog, ClientItem } from '@/types'

const NO_IMAGE_FALLBACK =
  'https://singleclik.com/api/public/assets/images/no_image.jpg'

export const getImageBase = (
  images: ApiImageUrl[] | undefined,
  imageFor: string,
): string => images?.find((image) => image.image_for === imageFor)?.image_url ?? ''

export const getNoImageUrl = (images?: ApiImageUrl[]): string =>
  getImageBase(images, 'No Image') || NO_IMAGE_FALLBACK

const joinImage = (base: string, filename: string): string => {
  if (!filename) return ''
  if (filename.startsWith('http')) return filename
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${filename}`
}

export const resolveBlogImage = (
  blog: Pick<Blog, 'blog_banner_image'>,
  images?: ApiImageUrl[],
): string => {
  const image = joinImage(getImageBase(images, 'Blog'), blog.blog_banner_image)
  return image || getNoImageUrl(images)
}

export const resolveClientImage = (
  client: Pick<ClientItem, 'clients_image'>,
  images?: ApiImageUrl[],
): string => {
  const image = joinImage(getImageBase(images, 'Client'), client.clients_image)
  return image || getNoImageUrl(images)
}

export const formatBlogDate = (value: string | null | undefined): string => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}
