interface ContainerProps {
  children: React.ReactNode
  className?: string
  size?: 'default' | 'wide' | 'narrow'
}

export function Container({ children, className = '', size = 'default' }: ContainerProps) {
  const maxWidths = {
    default: 'max-w-6xl',
    wide: 'max-w-7xl',
    narrow: 'max-w-4xl',
  }

  return (
    <div className={`mx-auto px-5 sm:px-8 lg:px-12 ${maxWidths[size]} ${className}`}>
      {children}
    </div>
  )
}
