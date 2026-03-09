import { motion } from 'framer-motion'
import { dropdownVariants } from '../../lib/animations'
import type { NavItem } from '../../types'

interface NavDropdownProps {
  item: NavItem
}

export function NavDropdown({ item }: NavDropdownProps) {
  if (!item.children) return null

  return (
    <motion.div
      variants={dropdownVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-xl shadow-lg border border-black/[0.08] p-2 z-50"
    >
      {item.children.map((child) => (
        <a
          key={child.label}
          href={child.href}
          className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f6f5f4] transition-colors group"
        >
          <span className="text-xl mt-0.5 shrink-0">{child.icon}</span>
          <div>
            <p className="text-sm font-medium text-[#191918] group-hover:text-[#097fe8] transition-colors">
              {child.label}
            </p>
            <p className="text-xs text-[#a39e98] mt-0.5">{child.description}</p>
          </div>
        </a>
      ))}
    </motion.div>
  )
}
