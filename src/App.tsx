import { TopBanner } from './components/layout/TopBanner'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { AITeammatesSection } from './components/sections/AITeammatesSection'
import { AssistantsSection } from './components/sections/AssistantsSection'
import { WorkTogetherSection } from './components/sections/WorkTogetherSection'
import { ForbesQuote } from './components/sections/ForbesQuote'
import { ProductivitySection } from './components/sections/ProductivitySection'
import { TestimonialsSection } from './components/sections/TestimonialsSection'
import { CTASection } from './components/sections/CTASection'

export default function App() {
  return (
    <div className="min-h-screen">
      <TopBanner />
      <Navbar />
      <main>
        <HeroSection />
        <AITeammatesSection />
        <AssistantsSection />
        <WorkTogetherSection />
        <ForbesQuote />
        <ProductivitySection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
