'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'GitHub', path: '/github' },
  { name: 'CV', path: '/cv' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const menuButton = useRef<HTMLButtonElement>(null)

  const closeMenu = () => setIsOpen(false)

  return (
    <header onKeyDown={(event) => { if (event.key === 'Escape' && isOpen) { closeMenu(); menuButton.current?.focus() } }} className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/75 dark:bg-[#0a0a0a]/75 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold text-blue-600 dark:text-blue-500"
          aria-label="Jagdish Sah — home"
        >
          JS
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active = pathname === link.path
            return (
              <Link
                key={link.name}
                href={link.path}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-500 ${
                  active
                    ? 'text-blue-600 dark:text-blue-500'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                {link.name}
              </Link>
            )
          })}
          <ThemeToggle />
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center space-x-4 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            ref={menuButton}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="grid place-items-center min-h-11 min-w-11 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0a0a0a]"
          >
            <div className="flex flex-col px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const active = pathname === link.path
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={closeMenu}
                    aria-current={active ? 'page' : undefined}
                    className={`text-base font-medium transition-colors ${
                      active
                        ? 'text-blue-600 dark:text-blue-500'
                        : 'text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
