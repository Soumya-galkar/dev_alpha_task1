import { motion } from 'framer-motion'
import { Sparkles, Plus, MessageSquare, MoreHorizontal } from 'lucide-react'

const conversations = [
  { id: 1, title: 'Refund policy inquiry', time: '2h ago', active: true },
  { id: 2, title: 'Pricing for enterprise', time: 'Yesterday' },
  { id: 3, title: 'Support ticket #4821', time: '2 days ago' },
  { id: 4, title: 'Working hours update', time: '3 days ago' },
  { id: 5, title: 'Service availability', time: 'Last week' },
]

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          flex flex-col w-[280px] shrink-0
          m-3 lg:m-4
          bg-card rounded-[24px]
          border border-border
          shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.04)]
          transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : '-translate-x-[calc(100%+24px)] lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 pt-6 pb-4">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent/15 border border-accent/20">
            <Sparkles className="w-[18px] h-[18px] text-accent-light" strokeWidth={1.75} />
          </div>
          <span className="text-lg font-semibold tracking-tight text-text">CelestAI</span>
        </div>

        {/* New Chat */}
        <div className="px-4 pb-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              group relative w-full flex items-center justify-center gap-2
              px-4 py-2.5 rounded-xl
              text-sm font-medium text-text
              bg-accent/10 border border-accent/25
              hover:bg-accent/15 hover:border-accent/40
              transition-colors duration-200
              overflow-hidden
            "
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-accent/20 via-accent-light/10 to-accent/20 blur-sm" />
            <div className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_20px_rgba(138,106,74,0.25)]" />
            <Plus className="relative w-4 h-4 text-accent-light" strokeWidth={2} />
            <span className="relative">New Chat</span>
          </motion.button>
        </div>

        {/* Recent conversations */}
        <div className="flex-1 overflow-y-auto px-3 pb-3">
          <p className="px-2 mb-2 text-[11px] font-medium uppercase tracking-wider text-muted/70">
            Recent
          </p>
          <ul className="space-y-0.5">
            {conversations.map((conv, i) => (
              <motion.li
                key={conv.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
              >
                <button
                  className={`
                    group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                    text-left text-sm transition-all duration-200
                    ${conv.active
                      ? 'bg-white/[0.06] text-text'
                      : 'text-muted hover:bg-white/[0.04] hover:text-text/90'}
                  `}
                >
                  <MessageSquare
                    className={`w-4 h-4 shrink-0 ${conv.active ? 'text-accent-light' : 'text-muted/60 group-hover:text-muted'}`}
                    strokeWidth={1.75}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium">{conv.title}</p>
                    <p className="text-[11px] text-muted/60 mt-0.5">{conv.time}</p>
                  </div>
                  <MoreHorizontal className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-60 text-muted transition-opacity" />
                </button>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* User profile */}
        <div className="p-4 mt-auto border-t border-border">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors cursor-pointer"
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-sm font-semibold text-white">
                A
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-card" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Anshul</p>
              <p className="text-[11px] text-muted truncate">Pro Plan</p>
            </div>
          </motion.div>
        </div>
      </motion.aside>
    </>
  )
}
