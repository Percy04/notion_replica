export interface NavItem {
  label: string
  href: string
  hasDropdown?: boolean
  children?: NavDropdownItem[]
}

export interface NavDropdownItem {
  label: string
  description: string
  href: string
  icon?: string
}

export interface AgentType {
  id: string
  label: string
  icon: string
  description: string
}

export interface AgentCard {
  id: string
  icon: string
  title: string
  description: string
  color: string
}

export interface AssistantFeature {
  id: string
  title: string
  description: string
  bgColor: string
  label?: string
}

export interface BentoCard {
  id: string
  title: string
  subtitle?: string
  description?: string
  span: 'full' | 'half' | 'third' | 'two-third'
  bgColor: string
  textColor?: string
  tag?: string
}

export interface Testimonial {
  id: string
  company: string
  quote: string
  author: string
  role: string
  logoColor: string
  featured?: boolean
}

export interface PartnerLogo {
  name: string
  width?: number
}
