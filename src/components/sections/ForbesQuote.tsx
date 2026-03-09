import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

export function ForbesQuote() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="py-20 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl px-5 sm:px-8 text-center"
      >
        <div className="h-px bg-[#e8e8e4] mb-12" />
        <p className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#191918] italic leading-tight tracking-tight">
          "Your AI everything app."
        </p>
        <p className="mt-6 text-sm font-semibold text-[#a39e98] tracking-widest uppercase">
          — Forbes
        </p>
        <div className="h-px bg-[#e8e8e4] mt-12" />
      </motion.div>
    </section>
  )
}
