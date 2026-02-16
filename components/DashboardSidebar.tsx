'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  MessageCircle, 
  Music, 
  Image, 
  MapPin, 
  CreditCard, 
  Settings, 
  LogOut,
  Menu,
  X,
  User
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useAppStore } from '@/lib/store'

export default function DashboardSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useAppStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: 'AI Guru Chat', href: '/dashboard', icon: MessageCircle },
    { name: 'Bhajans & Mantras', href: '/dashboard/bhajans', icon: Music },
    { name: 'Image Search', href: '/dashboard/image-search', icon: Image },
    { name: 'Mandir Locator', href: '/dashboard/temples', icon: MapPin },
  ]

  const secondaryNavigation = [
    { name: 'Subscription', href: '/dashboard/subscription', icon: CreditCard },
    { name: 'Profile', href: '/dashboard/profile', icon: User },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ]

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white rounded-lg shadow-lg border border-saffron-200"
      >
        {mobileMenuOpen ? (
          <X className="w-6 h-6 text-gray-700" />
        ) : (
          <Menu className="w-6 h-6 text-gray-700" />
        )}
      </button>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: mobileMenuOpen ? 0 : '-100%'
        }}
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-72 bg-gradient-to-br from-saffron-50 to-sacred-50
          border-r border-saffron-200 flex flex-col
          transition-transform duration-300 lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-saffron-200">
          <Link href="/dashboard" className="flex items-center gap-3">
            <span className="text-5xl">ॐ</span>
            <div>
              <h1 className="text-2xl font-display font-bold text-gradient-spiritual">
                OmVani
              </h1>
              <p className="text-xs text-gray-600">AI Spiritual Companion</p>
            </div>
          </Link>
        </div>

        {/* User Info */}
        {user && (
          <div className="p-4 border-b border-saffron-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-spiritual flex items-center justify-center text-white text-xl font-bold">
                {user.full_name?.[0] || user.email[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">
                  {user.full_name || 'User'}
                </p>
                <p className="text-xs text-gray-600 truncate">{user.email}</p>
              </div>
            </div>
            
            {/* Trial/Subscription Badge */}
            <div className="mt-3">
              {user.subscription_tier === 'trial' && (
                <div className="bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">
                  🎁 Free Trial Active
                </div>
              )}
              {user.subscription_tier === 'pro' && (
                <div className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                  ⭐ Pro Member
                </div>
              )}
              {user.subscription_tier === 'premium' && (
                <div className="bg-gradient-spiritual text-white text-xs font-semibold px-3 py-1 rounded-full">
                  👑 Premium Member
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    font-semibold transition-all
                    ${isActive
                      ? 'bg-white text-saffron-600 shadow-md'
                      : 'text-gray-700 hover:bg-white/50'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>

          <div className="pt-4 mt-4 border-t border-saffron-200 space-y-1">
            {secondaryNavigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    font-semibold transition-all
                    ${isActive
                      ? 'bg-white text-saffron-600 shadow-md'
                      : 'text-gray-700 hover:bg-white/50'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-saffron-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 font-semibold transition-all w-full"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>
    </>
  )
}
