'use client'

import { useState } from 'react'
import Link from 'next/link'
import { type Category } from '@/lib/products'

interface NavbarProps {
  selectedCategory: Category
  onCategoryChange: (category: Category) => void
}

const categories: Category[] = ['Todas', 'Tops', 'Pantalones', 'Vestidos', 'Accesorios']

export function Navbar({ selectedCategory, onCategoryChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleCategoryClick = (category: Category) => {
    onCategoryChange(category)
    setMenuOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-display text-2xl font-semibold text-foreground">
            Esencia
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'text-accent font-semibold'
                    : 'text-foreground hover:text-accent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* WhatsApp Icon - Desktop */}
          <a
            href="https://wa.me/59171234567"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-secondary transition-colors"
            aria-label="WhatsApp"
          >
            <svg
              className="w-5 h-5 text-foreground"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-1.536.946-2.504 2.405-2.504 4.09 0 .837.15 1.635.44 2.385l-.522 1.906 1.952-.629c.727.446 1.577.712 2.464.712h.006c5.487 0 9.86-4.353 9.86-9.677 0-2.6-.997-5.031-2.634-6.855-1.63-1.825-3.923-2.991-6.61-2.991" />
            </svg>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`block w-full text-left py-2 text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'text-accent font-semibold'
                    : 'text-foreground hover:text-accent'
                }`}
              >
                {category}
              </button>
            ))}
            <a
              href="https://wa.me/59171234567"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-foreground hover:text-accent transition-colors text-sm font-medium"
            >
              WhatsApp
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
