import { Link, useLocation } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Search, Bell, User } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function Navbar() {
  const location = useLocation()

  const navLinks = [
    { href: '/home', label: 'Home' },
    { href: '/search', label: 'Explore' },
    { href: '/search?tab=trending', label: 'Trending' },
    { href: '/search?tab=seasonal', label: 'Seasonal' },
  ]

  const isActive = (href: string) => {
    if (href === '/home' && location.pathname === '/home') return true
    if (href.startsWith('/search') && location.pathname === '/search') return true
    return location.pathname === href
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="glass border-b border-white/10">
        <div className="container mx-auto flex h-20 items-center justify-between px-6">
          {/* Logo */}
          <Link to="/home" className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-2xl blur-xl opacity-60" />
              <div className="relative w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              AnimeOrbit
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative text-sm font-medium transition-colors ${isActive(link.href) ? 'text-white' : 'text-white/60 hover:text-white'}`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#7C3AED] to-[#EC4899]"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <Link to="/search">
              <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/5">
                <Search className="w-5 h-5" />
              </Button>
            </Link>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/5">
              <Bell className="w-5 h-5" />
            </Button>

            {/* Profile */}
            <Link to="/profile">
              <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/5">
                <User className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
