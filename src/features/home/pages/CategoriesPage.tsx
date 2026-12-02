import { Seo } from '@/components/seo'
import { ContentSections, CtaBannerSection, TopCategoriesSection } from '../components'
import { categoriesSeo } from '../seo/platform.seo'

/** /categories — clean URL (no hash) for "Categories". */
export const CategoriesPage = () => (
  <>
    <Seo {...categoriesSeo} />
    <TopCategoriesSection />
    <ContentSections />
    <CtaBannerSection />
  </>
)
