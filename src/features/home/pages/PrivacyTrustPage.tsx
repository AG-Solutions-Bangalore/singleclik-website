import { Seo } from '@/components/seo'
import { ContentSections, CtaBannerSection, PrivacySection } from '../components'
import { privacyTrustSeo } from '../seo/platform.seo'

/** /privacy-trust — clean URL (no hash) for "Privacy & Trust / Why Choose". */
export const PrivacyTrustPage = () => (
  <>
    <Seo {...privacyTrustSeo} />
    <PrivacySection />
    <ContentSections />
    <CtaBannerSection />
  </>
)
