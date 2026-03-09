import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { staggerContainer, fadeInUp } from '../../lib/animations'
import { REPLACED_TOOLS } from '../../lib/constants'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function AnimatedNumber({ target, prefix = '', suffix = '' }: { target: number; prefix?: string; suffix?: string }) {
  const value = useMotionValue(0)
  const display = useTransform(value, (v) => `${prefix}${Math.round(v).toLocaleString()}${suffix}`)
  const started = useRef(false)

  useEffect(() => {
    if (!started.current) return
    animate(value, target, { duration: 1.8, ease: [0.22, 1, 0.36, 1] })
  })

  return (
    <motion.span
      onViewportEnter={() => {
        if (!started.current) {
          started.current = true
          animate(value, target, { duration: 1.8, ease: [0.22, 1, 0.36, 1] })
        }
      }}
    >
      {display}
    </motion.span>
  )
}

export function ProductivitySection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[#f9f9f8]">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <SectionHeading
              title="More productivity. Fewer tools."
              subtitle="Bring your tools into one place and save your team's time and money."
              isVisible={isVisible}
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
              className="mt-10 grid grid-cols-3 gap-6"
            >
              {[
                { label: 'Tools replaced', value: 10, prefix: '', suffix: '' },
                { label: 'Monthly savings', value: 340, prefix: '$', suffix: '' },
                { label: 'Annual savings', value: 4080, prefix: '$', suffix: '' },
              ].map((stat) => (
                <motion.div key={stat.label} variants={fadeInUp}>
                  <p className="text-3xl sm:text-4xl font-bold text-[#191918]">
                    <AnimatedNumber target={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-[#78736f] mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-4 text-xs text-[#a39e98]"
            >
              Based on a team of 10. Monthly savings vs. individual tool subscriptions.
            </motion.p>
          </div>

          {/* Right: tool grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
          >
            <motion.p variants={fadeInUp} className="text-sm font-semibold text-[#a39e98] mb-4 uppercase tracking-wide">
              Replaces all of these
            </motion.p>
            <div className="grid grid-cols-5 gap-3">
              {REPLACED_TOOLS.map((tool) => (
                <motion.div
                  key={tool.name}
                  variants={fadeInUp}
                  className="flex flex-col items-center gap-1.5 p-3 bg-white rounded-xl border border-[#e8e8e4] hover:shadow-sm transition-shadow"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: tool.color }}
                  >
                    {tool.name[0]}
                  </div>
                  <span className="text-[10px] text-[#a39e98] text-center leading-tight">{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
