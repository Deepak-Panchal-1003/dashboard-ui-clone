import {
  Home,
  PlusSquare,
  GitBranch,
  CreditCard,
  Sparkles,
  Network,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = {
  label: string
  href: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { label: 'Overview', href: '/', icon: Home },
  { label: 'Create campaign', href: '/create-campaign', icon: PlusSquare },
  { label: 'Automation', href: '/automation', icon: GitBranch },
  { label: 'Subscriptions', href: '/subscriptions', icon: CreditCard },
  { label: 'AI Chatbot', href: '/ai-chatbot', icon: Sparkles },
  { label: 'Integrations', href: '/integrations', icon: Network },
]
