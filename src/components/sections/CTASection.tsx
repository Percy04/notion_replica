import { motion } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { staggerContainer, fadeInUp } from '../../lib/animations'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const ctaCards = [
  {
    id: 'notion',
    title: 'Get started on Notion',
    description: 'The all-in-one workspace for teams',
    icon: '📝',
    bg: '#f6f5f4',
    primary: true,
  },
  {
    id: 'mail',
    title: 'Notion Mail',
    description: 'The AI inbox that thinks like you',
    icon: '✉️',
    bg: '#e6f3fe',
  },
  {
    id: 'calendar',
    title: 'Notion Calendar',
    description: 'Time, scheduling, tasks — all together',
    icon: '📅',
    bg: '#fefcd5',
  },
  {
    id: 'design',
    title: 'Design system',
    description: "Build with Notion's design language",
    icon: '🎨',
    bg: '#f5e0dc',
  },
]

export function CTASection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[#f9f9f8]">
      <Container>
        <SectionHeading
          title="Try for free."
          center
          isVisible={isVisible}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {ctaCards.map((card) => (
            <motion.a
              key={card.id}
              href="#"
              variants={fadeInUp}
              whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              transition={{ duration: 0.2 }}
              className={`rounded-2xl p-6 border border-black/[0.07] flex flex-col gap-3 cursor-pointer group ${
                card.primary ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ background: card.bg }}
            >
              <span className="text-3xl">{card.icon}</span>
              <h3 className="text-base font-bold text-[#191918] group-hover:text-[#097fe8] transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-[#78736f] flex-1">{card.description}</p>
              {card.primary && (
                <div className="flex flex-col gap-2 mt-2">
                  <Button variant="primary" size="sm" className="w-full justify-center">
                    Get started free
                  </Button>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-black text-white text-[10px] rounded px-2 py-1.5 text-center font-medium">
                      App Store
                    </div>
                    <div className="flex-1 bg-black text-white text-[10px] rounded px-2 py-1.5 text-center font-medium">
                      Google Play
                    </div>
                  </div>
                </div>
              )}
            </motion.a>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
