import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../../lib/animations'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  center?: boolean
  light?: boolean
  isVisible?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
  isVisible = true,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className={center ? 'text-center' : ''}
    >
      {eyebrow && (
        <motion.p
          variants={fadeInUp}
          className={`text-sm font-semibold tracking-wide uppercase mb-3 ${
            light ? 'text-white/60' : 'text-[#097fe8]'
          }`}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={fadeInUp}
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-balance ${
          light ? 'text-white' : 'text-[#191918]'
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className={`mt-4 text-lg leading-relaxed max-w-2xl ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-white/70' : 'text-[#615d59]'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
