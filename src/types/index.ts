export interface Post {
  id: number
  userId: number
  title: string
  body: string
}

export interface CategoryItem {
  category: string
  category_image: string | null
  /**
   * Raw type flag(s) from `getCategories` API.
   * - `"0"` → Business
   * - `"1"` → Services
   * - `"0,1"` / `"1,0"` → both Business and Services
   * Kept as string to match API; may be null/missing on older payloads.
   */
  category_type?: string | number | null
}

export interface CategoriesResponse {
  data: CategoryItem[]
  image_url: string
  no_image_url: string
}

export interface ApiImageUrl {
  image_for: string
  image_url: string
}

export interface Blog {
  id: number
  blog_index: string
  blog_meta_title: string | null
  blog_meta_description: string | null
  blog_meta_keywords: string | null
  blog_slug: string
  blog_title: string
  blog_short_description: string
  blog_description?: string
  blog_banner_image: string
  blog_banner_image_alt: string | null
  blog_categories_ids: string
  blog_front: string | number
  blog_featured: string | number
  blog_created_date: string
  blog_updated_date: string | null
  created_by: string
  categories: string
}

export interface BlogListResponse {
  data: Blog[]
  image_url: ApiImageUrl[]
}

export interface BlogNavigation {
  blog_slug: string
  blog_title: string
}

export interface BlogDetailResponse {
  data: Blog | null
  image_url: ApiImageUrl[]
  previous: BlogNavigation | null
  next: BlogNavigation | null
  featured: Blog[]
  faq: FaqItem[]
}

export interface FaqItem {
  faq_sort: string
  faq_heading: string | null
  faq_que: string
  faq_ans: string
}

export interface FaqResponse {
  data: FaqItem[]
}

export interface TestimonialItem {
  testimonial_for: string
  testimonial_client_name: string
  testimonial_description: string
  testimonial_created_date: string
  testimonial_rating: string
}

export interface TestimonialResponse {
  data: TestimonialItem[]
}

export interface ClientItem {
  clients_name: string
  clients_image: string
}

export interface ClientResponse {
  data: ClientItem[]
  image_url: ApiImageUrl[]
}

export interface PageMeta {
  /** Used for both <title> and og:title (if not overridden). */
  title: string
  description: string
  /** Pathname-only canonical, e.g. "/about". Full URL is built from env.siteUrl. */
  path: string
  /** Open Graph image — absolute URL recommended. */
  image?: string
  /** Defaults to "website" — use "article" for blog posts. */
  type?: 'website' | 'article' | 'profile'
  /** Set to true on pages that should not be indexed. */
  noindex?: boolean
  /** Comma-separated meta keywords. */
  keywords?: string
  /** Content author meta tag. */
  author?: string
  /** Publisher meta tag. */
  publisher?: string
}

