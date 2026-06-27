import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useTheme } from '../context/ThemeContext'
import { FiShoppingBag, FiMap, FiSun, FiMoon } from 'react-icons/fi'

export default function Navbar() {
  const { theme, toggle, mounted } = useTheme()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  if (!mounted) return null

  return (
    <nav className="navbar">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 overflow-hidden rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-all bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700">
              <img src="/logo.png" className="w-full h-full object-cover" alt="İzci Toptan Gıda Logo" />
            </div>
            <span className="font-bold text-xl hidden sm:inline dark:text-white">İzci Toptan</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className={`font-medium transition-colors flex items-center gap-2 ${router.pathname === '/' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>
            <FiShoppingBag size={20} />
            Ürünler
          </Link>
          <Link href="/hakkimizda" className={`font-medium transition-colors flex items-center gap-2 ${router.pathname === '/hakkimizda' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>
            <FiMap size={20} />
            Hakkımızda
          </Link>
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggle}
          className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          title={theme === 'light' ? 'Koyu tema' : 'Açık tema'}
        >
          {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
        </button>
      </div>
    </nav>
  )
}
