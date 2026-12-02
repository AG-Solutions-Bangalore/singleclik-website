const DEFAULT_CATEGORY_LIMIT = 2

export const formatBlogCategories = (
  value: string | null | undefined,
  limit = DEFAULT_CATEGORY_LIMIT,
): string => {
  if (!value) return ''

  const categories = Array.from(
    new Set(
      value
        .split(',')
        .map((category) => category.trim())
        .filter(Boolean),
    ),
  )

  return categories.slice(0, limit).join(' · ')
}
