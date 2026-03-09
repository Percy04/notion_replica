import { type ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2'

  const variants = {
    primary:
      'bg-[#097fe8] text-white hover:bg-[#0069c4] focus-visible:outline-[#097fe8]',
    secondary:
      'bg-[#e6f3fe] text-[#097fe8] hover:bg-[#cce8fc] focus-visible:outline-[#097fe8]',
    outline:
      'border border-white/30 text-white hover:bg-white/10 focus-visible:outline-white',
    ghost:
      'text-[#615d59] hover:bg-[#f6f5f4] focus-visible:outline-[#097fe8]',
  }

  const sizes = {
    sm: 'text-sm px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2',
  }

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
