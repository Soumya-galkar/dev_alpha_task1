import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'
import Sidebar from './components/Sidebar'
import HeroSection from './components/HeroSection'
import PromptInput from './components/PromptInput'
import SuggestionChips from './components/SuggestionChips'
import MessageList from './components/MessageList'
import AmbientGlow from './components/AmbientGlow'

let messageId = 0

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const hasMessages = messages.length > 0

  const handleSend = (text) => {
    const userMsg = { id: ++messageId, role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: ++messageId,
          role: 'assistant',
          content: getMockResponse(text),
        },
      ])
    }, 800)
  }

  return (
    <div className="relative flex h-full min-h-screen bg-background overflow-hidden">
      <AmbientGlow />

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="relative flex flex-col flex-1 min-w-0 h-full">
        {/* Mobile header */}
        <div className="flex items-center gap-3 px-4 py-3 lg:hidden">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setSidebarOpen(true)}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-card border border-border text-muted hover:text-text transition-colors"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </motion.button>
          <span className="text-sm font-semibold text-text">CelestAI</span>
        </div>

        <div className="flex flex-col flex-1 items-center justify-center gap-8 pb-8">
          {!hasMessages && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-10 w-full"
            >
              <HeroSection />
              <div className="w-full space-y-6">
                <PromptInput
                  value={input}
                  onChange={setInput}
                  onSend={handleSend}
                />
                <SuggestionChips onSelect={(prompt) => {
                  setInput(prompt)
                  handleSend(prompt)
                }} />
              </div>
            </motion.div>
          )}

          {hasMessages && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col flex-1 w-full max-h-full"
            >
              <MessageList messages={messages} />
              <div className="mt-auto pt-4 pb-6">
                <PromptInput
                  value={input}
                  onChange={setInput}
                  onSend={handleSend}
                />
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  )
}

function getMockResponse(text) {
  const lower = text.toLowerCase()
  if (lower.includes('pricing')) {
    return 'We offer three plans: Starter at $19/mo, Pro at $49/mo, and Enterprise with custom pricing. Each plan includes unlimited conversations and priority support on higher tiers.'
  }
  if (lower.includes('refund')) {
    return 'Our refund policy allows full refunds within 14 days of purchase. After that period, we offer prorated credits toward future billing cycles.'
  }
  if (lower.includes('support') || lower.includes('contact')) {
    return 'You can reach our support team via live chat (available 24/7), email at support@celestai.com, or through the in-app help center.'
  }
  if (lower.includes('hours') || lower.includes('working')) {
    return 'Our AI assistant is available 24/7. Human support agents are available Monday–Friday, 9 AM – 6 PM EST.'
  }
  if (lower.includes('service')) {
    return 'We provide AI-powered customer support, intelligent document search, workflow automation, and custom integrations for your business needs.'
  }
  return "Thanks for reaching out! I'd be happy to help with that. Could you share a bit more detail so I can give you the most accurate answer?"
}
