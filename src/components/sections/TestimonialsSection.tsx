import { motion } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { fadeInUp, staggerContainer } from '../../lib/animations'
import { TESTIMONIALS } from '../../lib/constants'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation()
  const featured = TESTIMONIALS.find((t) => t.featured)
  const others = TESTIMONIALS.filter((t) => !t.featured)

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-white">
      <Container>
        <SectionHeading
          title="Trusted by teams that ship."
          isVisible={isVisible}
        />

        {/* Featured testimonial */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-12 bg-[#f6f5f4] rounded-2xl p-8 lg:p-10 grid lg:grid-cols-2 gap-8 items-center"
          >
            <div>
              <div
                className="text-sm font-bold mb-4 tracking-tight"
                style={{ color: featured.logoColor }}
              >
                {featured.company}
              </div>
              <blockquote className="text-xl lg:text-2xl font-semibold text-[#191918] leading-snug">
                "{featured.quote}"
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: featured.logoColor }}
                >
                  {featured.author[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#191918]">{featured.author}</p>
                  <p className="text-xs text-[#78736f]">{featured.role}, {featured.company}</p>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex items-center justify-center">
              <div
                className="w-40 h-40 rounded-2xl flex items-center justify-center text-5xl font-black text-white"
                style={{ background: `linear-gradient(135deg, ${featured.logoColor}, ${featured.logoColor}aa)` }}
              >
                {featured.company[0]}
              </div>
            </div>
          </motion.div>
        )}

        {/* Testimonial grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {others.map((t) => (
            <motion.div
              key={t.id}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-black/[0.07] hover:shadow-md transition-shadow"
            >
              <div
                className="text-sm font-bold mb-3"
                style={{ color: t.logoColor === '#000' ? '#191918' : t.logoColor }}
              >
                {t.company}
              </div>
              <blockquote className="text-sm text-[#615d59] leading-relaxed mb-4">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-2.5 mt-auto">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ background: t.logoColor === '#000' ? '#191918' : t.logoColor }}
                >
                  {t.author[0]}
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#191918]">{t.author}</p>
                  <p className="text-xs text-[#a39e98]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
