import { motion } from 'framer-motion'
import { FaqAccordion, type FaqAccordionItem } from '@/components/common/FaqAccordion'
import { useFaqs } from '../hooks/useFaqs'

export interface FaqSectionProps {
  route?: string
  title?: string
  description?: string
}

const DEFAULT_DESCRIPTION =
  'Everything you need to know about privacy, chatting, and connecting on Single Clik.'

export const FaqSection = ({
  route = 'home',
  title = 'Frequently Asked Questions',
  description = DEFAULT_DESCRIPTION,
}: FaqSectionProps) => {
  const { data } = useFaqs(route)

  const items: FaqAccordionItem[] = (data?.data ?? []).map((faq, index) => ({
    id: `faq-${index}`,
    question: faq.faq_que,
    answer: faq.faq_ans,
    heading: faq.faq_heading,
  }))

  if (items.length === 0) return null

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="py-8 lg:py-10 bg-surface/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
            {title}
          </h2>
          <p className="mt-2 text-sm text-muted">{description}</p>
        </motion.div>

        <FaqAccordion items={items} />
      </div>
    </section>
  )
}
