import { Link, useLocation } from '@tanstack/react-router'
import { Home, Search, TrendingUp, User } from 'lucide-react'

export function MobileNav() {
  const location = useLocation()

  const links = [
    { href: '/home', label: 'Home', icon: Home },
    { href: '/search', label: 'Explore', icon: Search },
    { href: '/search?tab=trending', label: 'Trending', icon: TrendingUp },
    { href: '/profile', label: 'Profile', icon: User },
  ]

  const isActive = (href: string) => {
    if (href === '/home' && location.pathname === '/home') return true
    if (href.startsWith('/search') && location.pathname === '/search') return true
    return location.pathname === href
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe">
      <div className="glass mx-3 mb-3 rounded-3xl border border-white/10 px-2 py-2">
        <div className="flex items-center justify-around">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`flex flex-col items-center gap-1 px-5 py-2 rounded-2xl transition-all active:scale-95 ${isActive(link.href) ? 'text-white' : 'text-white/50'}`}
              >
                <Icon className={`w-5 h-5 transition-all ${isActive(link.href) ? 'scale-110' : ''}`} />
                <span className="text-[10px] font-medium tracking-wider">{link.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

