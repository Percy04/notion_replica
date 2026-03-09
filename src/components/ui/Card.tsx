import { motion } from 'framer-motion'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  style?: React.CSSProperties
}

export function Card({ children, className = '', hover = true, style }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' } : undefined}
      transition={{ duration: 0.2 }}
      className={`rounded-xl border border-black/[0.08] bg-white overflow-hidden ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  )
}
