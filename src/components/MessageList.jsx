import { motion, AnimatePresence } from 'framer-motion'
import { Bot, User } from 'lucide-react'

export default function MessageList({ messages }) {
  if (!messages.length) return null

  return (
    <div className="flex-1 overflow-y-auto w-full max-w-[700px] mx-auto px-4 py-6 space-y-6">
      <AnimatePresence initial={false}>
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`
                flex items-center justify-center w-8 h-8 rounded-full shrink-0
                ${msg.role === 'user'
                  ? 'bg-accent/20 text-accent-light'
                  : 'bg-white/[0.06] text-muted'}
              `}
            >
              {msg.role === 'user'
                ? <User className="w-4 h-4" strokeWidth={1.75} />
                : <Bot className="w-4 h-4" strokeWidth={1.75} />}
            </div>
            <div
              className={`
                max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed
                ${msg.role === 'user'
                  ? 'bg-accent/15 border border-accent/20 text-text rounded-tr-md'
                  : 'bg-card border border-border text-text/90 rounded-tl-md'}
              `}
            >
              {msg.content}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
