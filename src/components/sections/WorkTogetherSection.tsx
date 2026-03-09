import { motion } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { fadeInUp, staggerContainer } from '../../lib/animations'

import { useScrollAnimation } from '../../hooks/useScrollAnimation'

export function WorkTogetherSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-white">
      <Container>
        <SectionHeading
          title="Bring all your work together."
          isVisible={isVisible}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {/* Large card - spans 2 columns */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="lg:col-span-2 rounded-2xl overflow-hidden border border-black/[0.07] bg-[#f6f5f4] p-6 min-h-56"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-semibold text-[#a39e98] uppercase tracking-wide">Docs & Databases</span>
                <h3 className="text-xl font-bold text-[#191918] mt-1">Simple and powerful.</h3>
              </div>
            </div>
            {/* Mini spreadsheet mockup */}
            <div className="bg-white rounded-lg border border-[#e8e8e4] overflow-hidden text-xs">
              <div className="grid grid-cols-4 bg-[#f6f5f4] border-b border-[#e8e8e4]">
                {['Name', 'Status', 'Priority', 'Due'].map((h) => (
                  <div key={h} className="px-3 py-2 text-[#a39e98] font-medium">{h}</div>
                ))}
              </div>
              {[
                { name: 'Q3 Planning', status: 'In Progress', priority: 'High', due: 'Jul 15' },
                { name: 'Product Brief', status: 'Review', priority: 'Medium', due: 'Jul 18' },
                { name: 'API Docs', status: 'Done', priority: 'Low', due: 'Jul 20' },
              ].map((row) => (
                <div key={row.name} className="grid grid-cols-4 border-b border-[#e8e8e4] last:border-0">
                  <div className="px-3 py-2 text-[#191918] font-medium">{row.name}</div>
                  <div className="px-3 py-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      row.status === 'Done' ? 'bg-[#4dab9a]/15 text-[#4dab9a]' :
                      row.status === 'Review' ? 'bg-[#fefcd5] text-[#e8915c]' :
                      'bg-[#e6f3fe] text-[#097fe8]'
                    }`}>{row.status}</span>
                  </div>
                  <div className="px-3 py-2 text-[#615d59]">{row.priority}</div>
                  <div className="px-3 py-2 text-[#a39e98]">{row.due}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Company HQ card */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#e6f3fe] p-6 min-h-56"
          >
            <span className="text-xs font-semibold text-[#097fe8] uppercase tracking-wide">Wiki</span>
            <h3 className="text-lg font-bold text-[#191918] mt-1 mb-4">One source of truth for teams and agents.</h3>
            <div className="space-y-2">
              {['Company HQ', 'Engineering', 'Design System', 'HR Handbook'].map((item) => (
                <div key={item} className="flex items-center gap-2 bg-white/70 rounded-lg px-3 py-2 text-sm text-[#191918]">
                  <span className="text-base">📄</span>
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Help center card */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#fefcd5] p-6 min-h-48"
          >
            <span className="text-xs font-semibold text-[#e8915c] uppercase tracking-wide">Projects</span>
            <h3 className="text-base font-bold text-[#191918] mt-1 mb-3">Help Center Revamp</h3>
            <div className="space-y-2">
              {[
                { task: 'Audit existing articles', done: true },
                { task: 'Redesign navigation', done: true },
                { task: 'Write new onboarding', done: false },
                { task: 'AI search integration', done: false },
              ].map((t) => (
                <div key={t.task} className="flex items-center gap-2 text-xs text-[#615d59]">
                  <span>{t.done ? '✅' : '⬜'}</span>
                  <span className={t.done ? 'line-through text-[#a39e98]' : ''}>{t.task}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Launch tracker */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#f5e0dc] p-6 min-h-48"
          >
            <span className="text-xs font-semibold text-[#e25858] uppercase tracking-wide">Roadmap</span>
            <h3 className="text-base font-bold text-[#191918] mt-1 mb-3">Launch tracker</h3>
            <div className="space-y-2">
              {[
                { label: 'Alpha', pct: 100, color: '#4dab9a' },
                { label: 'Beta', pct: 72, color: '#097fe8' },
                { label: 'GA', pct: 30, color: '#e8915c' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs text-[#615d59] mb-1">
                    <span>{item.label}</span><span>{item.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/60 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${item.pct}%`, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Final QA card */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#f0faf2] p-6 min-h-48"
          >
            <span className="text-xs font-semibold text-[#4dab9a] uppercase tracking-wide">Tasks</span>
            <h3 className="text-base font-bold text-[#191918] mt-1 mb-3">Final QA</h3>
            <div className="space-y-2 text-xs">
              {[
                { item: 'Mobile responsiveness', priority: 'High' },
                { item: 'Dark mode testing', priority: 'Medium' },
                { item: 'Performance audit', priority: 'High' },
                { item: 'Accessibility review', priority: 'Low' },
              ].map((t) => (
                <div key={t.item} className="flex items-center justify-between bg-white/70 rounded-lg px-2.5 py-1.5">
                  <span className="text-[#191918]">{t.item}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                    t.priority === 'High' ? 'bg-[#f5e0dc] text-[#e25858]' :
                    t.priority === 'Medium' ? 'bg-[#fefcd5] text-[#e8915c]' :
                    'bg-[#e6f3fe] text-[#097fe8]'
                  }`}>{t.priority}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
