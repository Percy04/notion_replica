import { motion, useReducedMotion } from 'framer-motion'

const emojis = [
  { emoji: '💡', top: '12%', left: '6%', delay: 0, duration: 5 },
  { emoji: '🔥', top: '22%', right: '7%', delay: 0.8, duration: 4.5 },
  { emoji: '🎯', top: '55%', left: '4%', delay: 1.2, duration: 6 },
  { emoji: '✨', top: '70%', right: '5%', delay: 0.4, duration: 5.5 },
  { emoji: '🚀', top: '38%', left: '8%', delay: 2, duration: 4 },
  { emoji: '🤖', top: '48%', right: '9%', delay: 1.6, duration: 5 },
  { emoji: '⚡', top: '80%', left: '10%', delay: 0.6, duration: 6.5 },
  { emoji: '🎨', top: '15%', right: '12%', delay: 1.8, duration: 4.8 },
]

type EmojiItem = {
  emoji: string
  top?: string
  left?: string
  right?: string
  delay: number
  duration: number
}

export function FloatingEmojis() {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {emojis.map((item: EmojiItem, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl select-none"
          style={{ top: item.top, left: item.left, right: item.right }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.7, 0.7, 0],
            scale: [0.5, 1, 1, 0.8],
            y: [0, -16, 16, 0],
          }}
          transition={{
            delay: item.delay,
            duration: item.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  )
}
