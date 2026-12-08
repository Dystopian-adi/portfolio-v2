'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-primary text-gray-100">
      <motion.header
        className={`fixed z-50 w-full transition-all duration-300 ${
          scrolled ? 'bg-secondary/90 shadow-lg' : 'bg-primary/90'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <motion.h1
            className="text-2xl font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/" className="transition-colors duration-300 hover:text-accent">
              Aditya Bhatt
            </Link>
          </motion.h1>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="text-white focus:outline-none md:hidden"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>

          <ul className="hidden space-x-4 md:flex">
            {navItems.map((item) => (
              <motion.li key={item.href} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Link
                  href={item.href}
                  className={`rounded-lg p-2 transition-colors duration-300 ${
                    pathname === item.href ? 'bg-accent text-primary' : 'hover:bg-accent/20'
                  }`}
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>

        {isOpen && (
          <motion.ul
            className="mt-4 space-y-4 bg-secondary/95 p-4 backdrop-blur-md md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map((item) => (
              <motion.li key={item.href} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href={item.href}
                  className={`block rounded-lg p-2 transition-colors duration-300 ${
                    pathname === item.href ? 'bg-accent text-primary' : 'hover:bg-accent/20'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </motion.header>

      <main className="flex-1 bg-highlight pt-20 md:pt-16">{children}</main>

      <footer className="bg-secondary p-4 text-center text-white">
        <p>© {new Date().getFullYear()} Aditya Bhatt. All rights reserved.</p>
      </footer>
    </div>
  )
}
