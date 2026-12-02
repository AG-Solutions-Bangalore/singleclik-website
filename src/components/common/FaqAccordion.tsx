import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'

export interface FaqAccordionItem {
  id: string
  question: string
  answer: string
  heading?: string | null
}

export interface FaqAccordionProps {
  items: FaqAccordionItem[]
  defaultOpenId?: string
}

const FaqItemCard = ({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqAccordionItem
  isOpen: boolean
  onToggle: () => void
}) => (
  <div className="rounded-2xl border border-border bg-bg transition-all shadow-sm">
    <button
      type="button"
      onClick={onToggle}
      title={`Question: ${item.question}`}
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${item.id}`}
      className="flex w-full cursor-pointer items-center justify-between p-5 text-left font-semibold text-fg transition hover:text-brand"
    >
      <span className="flex flex-col gap-1">
        {item.heading && (
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand">
            {item.heading}
          </span>
        )}
        <span className="text-sm sm:text-base">{item.question}</span>
      </span>
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-muted">
        {isOpen ? (
          <Minus className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Plus className="h-4 w-4" aria-hidden="true" />
        )}
      </div>
    </button>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          id={`faq-answer-${item.id}`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="border-t border-border/40 px-5 pb-5 pt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
            {item.answer}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
)

/**
 * Shared, presentational FAQ accordion. Fetching stays with the caller so
 * route sections and blog detail pages can share the same UI.
 */
export const FaqAccordion = ({ items, defaultOpenId }: FaqAccordionProps) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    defaultOpenId ? { [defaultOpenId]: true } : {},
  )

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const midpoint = Math.ceil(items.length / 2)
  const columns = [items.slice(0, midpoint), items.slice(midpoint)]

  return (
    <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className="space-y-4">
          {column.map((item) => (
            <FaqItemCard
              key={item.id}
              item={item}
              isOpen={!!openIds[item.id]}
              onToggle={() => toggleFaq(item.id)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
