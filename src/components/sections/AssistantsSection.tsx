import { motion } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { fadeInUp, staggerContainer } from '../../lib/animations'
import { ASSISTANT_FEATURES } from '../../lib/constants'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

export function AssistantsSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[#f9f9f8]">
      <Container>
        <SectionHeading
          title="Ask your on-demand assistants."
          isVisible={isVisible}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {ASSISTANT_FEATURES.map((feature, i) => (
            <motion.div
              key={feature.id}
              variants={fadeInUp}
              custom={i}
              whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(0,0,0,0.1)' }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl overflow-hidden border border-black/[0.07] bg-white"
            >
              {/* Mock visual */}
              <div
                className="h-48 p-5 flex items-end"
                style={{ background: feature.bgColor }}
              >
                <div className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-sm text-xs font-semibold text-[#191918] px-3 py-1.5 rounded-full border border-black/[0.08]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#097fe8]" />
                  {feature.label}
                </div>
              </div>

              {/* Text */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-[#191918] mb-2 leading-snug">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#78736f] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
