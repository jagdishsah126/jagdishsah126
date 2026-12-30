'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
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
  const trigger = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          closeMenu()
          trigger.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closeMenu()
      }}
      className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/75 dark:bg-[#081222]/75 border-b border-gray-200 dark:border-gray-800 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" onClick={closeMenu} className="monogram" aria-label="JS · Jagdish Sah — home">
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
                  active ? 'text-blue-600 dark:text-blue-300' : 'text-gray-600 dark:text-gray-300'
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
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            ref={trigger}
            aria-controls={isOpen ? 'mobile-navigation' : undefined}
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#081222]"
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
                    active ? 'text-blue-600 dark:text-blue-300' : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
