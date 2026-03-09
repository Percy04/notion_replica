import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { fadeInUp, staggerContainer } from '../../lib/animations'
import { AGENT_TYPES, AGENT_CARDS } from '../../lib/constants'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

export function AITeammatesSection() {
  const [activeAgent, setActiveAgent] = useState('qa')
  const { ref, isVisible } = useScrollAnimation()

  const activeType = AGENT_TYPES.find((a) => a.id === activeAgent)

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-white">
      <Container>
        <SectionHeading
          title="Meet your new 24/7 AI teammates."
          subtitle="Automate repetitive work for your team."
          isVisible={isVisible}
        />

        {/* Agent switcher */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="mt-16 grid lg:grid-cols-2 gap-8 lg:gap-16 items-start"
        >
          {/* Left: agent type list */}
          <motion.div variants={fadeInUp} className="space-y-2">
            {AGENT_TYPES.map((agent) => (
              <button
                key={agent.id}
                onClick={() => setActiveAgent(agent.id)}
                className={`w-full flex items-start gap-4 p-4 rounded-xl text-left transition-all duration-200 ${
                  activeAgent === agent.id
                    ? 'bg-[#f6f5f4] border-l-4 border-[#097fe8]'
                    : 'hover:bg-[#f6f5f4] border-l-4 border-transparent'
                }`}
              >
                <span className="text-2xl">{agent.icon}</span>
                <div>
                  <p className={`text-sm font-semibold ${activeAgent === agent.id ? 'text-[#097fe8]' : 'text-[#191918]'}`}>
                    {agent.label}
                  </p>
                  {activeAgent === agent.id && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-sm text-[#78736f] mt-1"
                    >
                      {agent.description}
                    </motion.p>
                  )}
                </div>
              </button>
            ))}
          </motion.div>

          {/* Right: mockup */}
          <motion.div variants={fadeInUp} className="bg-[#f6f5f4] rounded-2xl p-6 min-h-72">
            <motion.div
              key={activeAgent}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-xl shadow-sm border border-[#e8e8e4] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#e8e8e4] flex items-center gap-2">
                  <span className="text-lg">{activeType?.icon}</span>
                  <span className="text-sm font-semibold text-[#191918]">{activeType?.label}</span>
                  <span className="ml-auto text-xs bg-[#4dab9a]/10 text-[#4dab9a] px-2 py-0.5 rounded-full font-medium">
                    Active
                  </span>
                </div>
                <div className="p-4 space-y-3">
                  {/* Simulated chat */}
                  <div className="bg-[#f6f5f4] rounded-lg p-3 text-sm text-[#615d59]">
                    What's the status of the Q3 planning doc?
                  </div>
                  <div className="bg-[#097fe8]/10 rounded-lg p-3 text-sm text-[#191918] ml-6">
                    <span className="text-[#097fe8] font-medium">Agent → </span>
                    The Q3 planning doc was last updated 2 hours ago by Sarah. It's currently in review with 3 open comments.
                  </div>
                  <div className="bg-[#f6f5f4] rounded-lg p-3 text-sm text-[#615d59]">
                    Can you summarize the action items?
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#a39e98]">
                    <span className="animate-pulse">●</span> Agent is thinking...
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Agent cards row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="mt-12 grid grid-cols-2 lg:grid-cols-5 gap-3"
        >
          {AGENT_CARDS.map((card) => (
            <motion.div
              key={card.id}
              variants={fadeInUp}
              className="rounded-xl p-4 border border-black/[0.06] hover:shadow-md transition-shadow cursor-pointer"
              style={{ background: card.color }}
            >
              <span className="text-2xl block mb-2">{card.icon}</span>
              <p className="text-sm font-semibold text-[#191918] leading-tight">{card.title}</p>
              <p className="text-xs text-[#78736f] mt-1">{card.description}</p>
            </motion.div>
          ))}

          {/* Create your own */}
          <motion.div
            variants={fadeInUp}
            className="rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #fefcd5, #e6f3fe, #f5e0dc)',
              border: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <span className="text-2xl block mb-2">➕</span>
            <p className="text-sm font-semibold text-[#191918] leading-tight">Create your own</p>
            <p className="text-xs text-[#78736f] mt-1">Build custom agents for your team</p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
