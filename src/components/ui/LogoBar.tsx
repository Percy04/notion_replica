import { motion } from 'framer-motion'
import { staggerContainer, fadeIn } from '../../lib/animations'
import { PARTNER_LOGOS } from '../../lib/constants'

interface LogoBarProps {
  light?: boolean
}

export function LogoBar({ light = false }: LogoBarProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
    >
      {PARTNER_LOGOS.map((logo) => (
        <motion.span
          key={logo.name}
          variants={fadeIn}
          className={`text-sm font-semibold tracking-wide transition-opacity duration-200 hover:opacity-100 ${
            light
              ? 'text-white/40 hover:text-white/70'
              : 'text-[#a39e98] hover:text-[#615d59]'
          }`}
        >
          {logo.name}
        </motion.span>
      ))}
    </motion.div>
  )
}
