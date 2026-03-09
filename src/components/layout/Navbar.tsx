import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { NAV_ITEMS } from '../../lib/constants'
import { Button } from '../ui/Button'
import { NavDropdown } from './NavDropdown'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-black/[0.06]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Notion">
              <rect width="24" height="24" rx="5" fill="#191918" />
              <path
                d="M7 6.5C7 5.67 7.67 5 8.5 5h7C16.33 5 17 5.67 17 6.5v11c0 .83-.67 1.5-1.5 1.5h-7C7.67 19 7 18.33 7 17.5v-11z"
                fill="white"
                opacity="0.15"
              />
              <text x="8" y="16" fontSize="10" fontWeight="700" fill="white" fontFamily="Inter">N</text>
            </svg>
            <span className="font-bold text-[#191918] text-[17px]">Notion</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#494744] hover:text-[#191918] transition-colors rounded-lg hover:bg-[#f6f5f4]"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="opacity-50">
                      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </a>
                <AnimatePresence>
                  {activeDropdown === item.label && item.hasDropdown && (
                    <NavDropdown item={item} />
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <a href="#" className="text-sm font-medium text-[#494744] hover:text-[#191918] px-3 py-2 transition-colors">
              Log in
            </a>
            <Button variant="ghost" size="sm">
              Request a demo
            </Button>
            <Button variant="primary" size="sm">
              Get Notion free
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 text-[#494744] hover:text-[#191918] transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </nav>
  )
}
