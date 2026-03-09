import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function TopBanner() {
  const [dismissed, setDismissed] = useState(false)

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-[#02093a] text-white/90 text-sm py-2.5 px-4 flex items-center justify-center relative"
        >
          <span>
            This site is Notion AI.{' '}
            <a href="#" className="underline underline-offset-2 hover:text-white transition-colors">
              Change to English (UK)
            </a>
          </span>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss banner"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
