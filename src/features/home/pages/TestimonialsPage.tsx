import { Seo } from '@/components/seo'
import { ContentSections, CtaBannerSection } from '../components'
import { testimonialsSeo } from '../seo/platform.seo'

/** /testimonials — clean URL (no hash) for "Reviews". */
export const TestimonialsPage = () => (
  <>
    <Seo {...testimonialsSeo} />
    <ContentSections />
    <CtaBannerSection />
  </>
)
