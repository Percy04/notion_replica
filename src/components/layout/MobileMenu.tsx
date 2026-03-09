import { motion, AnimatePresence } from 'framer-motion'
import { mobileMenuVariants, staggerContainer, fadeInUp } from '../../lib/animations'
import { NAV_ITEMS } from '../../lib/constants'
import { Button } from '../ui/Button'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 lg:hidden flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#e8e8e4]">
              <span className="font-bold text-lg text-[#191918]">Notion</span>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="text-[#615d59] hover:text-[#191918] transition-colors p-1"
              >
                ✕
              </button>
            </div>

            <motion.nav
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex-1 overflow-y-auto p-5"
            >
              {NAV_ITEMS.map((item) => (
                <motion.div key={item.label} variants={fadeInUp}>
                  <a
                    href={item.href}
                    className="flex items-center justify-between py-3 text-base font-medium text-[#191918] hover:text-[#097fe8] transition-colors"
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <span className="text-[#a39e98] text-sm">›</span>
                    )}
                  </a>
                </motion.div>
              ))}
            </motion.nav>

            <div className="p-5 border-t border-[#e8e8e4] flex flex-col gap-3">
              <Button variant="ghost" className="w-full justify-center border border-[#e8e8e4]">
                Log in
              </Button>
              <Button variant="primary" className="w-full justify-center">
                Get Notion free
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
