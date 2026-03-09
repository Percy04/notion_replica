import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import { LogoBar } from '../ui/LogoBar'
import { FloatingEmojis } from './FloatingEmojis'
import { fadeInUp, staggerContainer } from '../../lib/animations'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden hero-bg text-white pt-20 pb-0">
      <FloatingEmojis />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white/90 text-sm px-4 py-1.5 rounded-full">
              <span>✨</span>
              Introducing Notion AI Agents
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight text-balance mb-6"
          >
            Meet the night shift.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl text-white/70 max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Notion agents take on your busywork — researching, answering questions, and
            pushing projects forward while you sleep.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            <Button variant="primary" size="lg" href="#" className="w-full sm:w-auto bg-white text-[#191918] hover:bg-white/90 font-semibold">
              Get Notion free
            </Button>
            <Button variant="outline" size="lg" href="#" className="w-full sm:w-auto">
              Request a demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-4xl"
        >
          <div className="bg-white rounded-t-2xl shadow-2xl overflow-hidden border border-white/10">
            {/* Window chrome */}
            <div className="flex items-center gap-1.5 px-4 py-3 bg-[#f6f5f4] border-b border-[#e8e8e4]">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <div className="flex-1 mx-4">
                <div className="bg-white rounded-md px-3 py-1 text-xs text-[#a39e98] text-center max-w-48 mx-auto">
                  notion.so/ramp-hq
                </div>
              </div>
            </div>

            {/* Mock content */}
            <div className="bg-white p-6 min-h-64">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#097fe8] to-[#0052cc] flex items-center justify-center text-white text-xs font-bold">R</div>
                <div>
                  <div className="text-sm font-semibold text-[#191918]">Ramp HQ</div>
                  <div className="text-xs text-[#a39e98]">Company workspace</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                {['📋 Projects', '📊 Analytics', '🤖 AI Agents'].map((item) => (
                  <div key={item} className="bg-[#f6f5f4] rounded-lg p-3 text-xs text-[#615d59] font-medium">
                    {item}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {[
                  { color: '#4dab9a', label: 'Q3 Planning', status: 'In progress' },
                  { color: '#097fe8', label: 'Product Roadmap', status: 'Review' },
                  { color: '#e8915c', label: 'Weekly Report', status: 'AI generating...' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-[#f6f5f4] transition-colors">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: row.color }} />
                    <span className="text-sm text-[#191918] flex-1">{row.label}</span>
                    <span className="text-xs text-[#a39e98]">{row.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Logo bar */}
        <div className="mt-16 pb-16">
          <p className="text-sm text-white/40 mb-6 font-medium">Trusted by teams at</p>
          <LogoBar light />
        </div>
      </div>

      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
