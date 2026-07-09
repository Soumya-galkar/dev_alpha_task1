import { useState } from 'react'
import { motion } from 'framer-motion'
import { Paperclip, ArrowUp, Mic } from 'lucide-react'

export default function PromptInput({ onSend, value, onChange }) {
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim()) onSend?.(value.trim())
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onSubmit={handleSubmit}
      className="relative w-full max-w-[700px] mx-auto px-4"
    >
      <div
        className={`
          relative flex items-center gap-2
          px-2 py-2 pl-4
          bg-card/80 backdrop-blur-xl
          border rounded-[999px]
          transition-all duration-300
          ${focused
            ? 'border-accent/40 shadow-[0_0_40px_rgba(138,106,74,0.15),0_8px_32px_rgba(0,0,0,0.3)]'
            : 'border-border shadow-[0_4px_24px_rgba(0,0,0,0.25)]'}
        `}
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center w-9 h-9 rounded-full text-muted hover:text-text hover:bg-white/[0.06] transition-colors shrink-0"
          aria-label="Attach file"
        >
          <Paperclip className="w-[18px] h-[18px]" strokeWidth={1.75} />
        </motion.button>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Message CelestAI..."
          className="flex-1 bg-transparent text-sm sm:text-[15px] text-text placeholder:text-muted/60 outline-none min-w-0 py-2"
        />

        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full text-muted hover:text-text hover:bg-white/[0.06] transition-colors shrink-0"
          aria-label="Voice input"
        >
          <Mic className="w-[18px] h-[18px]" strokeWidth={1.75} />
        </motion.button>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          disabled={!value.trim()}
          className="
            group relative flex items-center justify-center
            w-10 h-10 rounded-full shrink-0
            bg-gradient-to-br from-accent-light to-accent-dark
            text-white
            disabled:opacity-30 disabled:cursor-not-allowed
            transition-opacity duration-200
            overflow-hidden
          "
          aria-label="Send message"
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_24px_rgba(138,106,74,0.5)] rounded-full" />
          <ArrowUp className="relative w-[18px] h-[18px]" strokeWidth={2.5} />
        </motion.button>
      </div>

      <p className="text-center text-[11px] text-muted/50 mt-3">
        CelestAI can make mistakes. Consider verifying important information.
      </p>
    </motion.form>
  )
}
