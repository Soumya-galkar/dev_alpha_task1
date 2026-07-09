import { motion } from 'framer-motion'
import {
  Briefcase,
  DollarSign,
  Headphones,
  Clock,
  RotateCcw,
  Sparkles,
} from 'lucide-react'

const suggestions = [
  { label: 'Services', icon: Briefcase, prompt: 'What services do you offer?' },
  { label: 'Pricing', icon: DollarSign, prompt: 'Tell me about your pricing plans' },
  { label: 'Contact Support', icon: Headphones, prompt: 'How can I contact support?' },
  { label: 'Working Hours', icon: Clock, prompt: 'What are your working hours?' },
  { label: 'Refund Policy', icon: RotateCcw, prompt: 'What is your refund policy?' },
  { label: 'Get Started', icon: Sparkles, prompt: 'How do I get started?' },
]

export default function SuggestionChips({ onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-wrap justify-center gap-2.5 max-w-[700px] mx-auto px-4"
    >
      {suggestions.map((item, i) => {
        const Icon = item.icon
        return (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + i * 0.06, duration: 0.4 }}
            whileHover={{
              y: -2,
              scale: 1.02,
              boxShadow: '0 4px 20px rgba(138, 106, 74, 0.15)',
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect?.(item.prompt)}
            className="
              flex items-center gap-2
              px-4 py-2.5 rounded-full
              text-sm font-medium text-muted
              bg-card/60 backdrop-blur-sm
              border border-border
              hover:text-text hover:border-accent/30 hover:bg-card
              transition-colors duration-200
            "
          >
            <Icon className="w-3.5 h-3.5 text-accent-light/80" strokeWidth={1.75} />
            {item.label}
          </motion.button>
        )
      })}
    </motion.div>
  )
}
