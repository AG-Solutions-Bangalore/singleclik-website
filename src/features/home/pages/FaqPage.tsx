import { Seo } from '@/components/seo'
import { ContentSections, CtaBannerSection } from '../components'
import { faqSeo } from '../seo/platform.seo'
import { useFaqs } from '../hooks/useFaqs'

const buildFaqJsonLd = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
})

/** /faq — clean URL (no hash) for "Help Center & FAQs". */
export const FaqPage = () => {
  const { data } = useFaqs('faq')
  const apiFaqs = data?.data ?? []
  const jsonLd =
    apiFaqs.length > 0
      ? buildFaqJsonLd(
          apiFaqs.map((faq) => ({ question: faq.faq_que, answer: faq.faq_ans })),
        )
      : faqSeo.jsonLd

  return (
    <>
      <Seo {...faqSeo} jsonLd={jsonLd} />
      <ContentSections />
      <CtaBannerSection />
    </>
  )
}
