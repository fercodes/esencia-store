'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { FilterBar } from '@/components/filter-bar'
import { ProductGrid } from '@/components/product-grid'
import { Footer } from '@/components/footer'
import { getProductsByCategory, type Category } from '@/lib/products'

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todas')
  const filteredProducts = getProductsByCategory(selectedCategory)

  return (
    <main className="min-h-screen bg-background">
      <Navbar selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
      <Hero />

      {/* Products Section */}
      <section id="coleccion" className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Nuestra colección
            </h2>
            <p className="text-lg text-muted-foreground">
              Explora nuestras prendas seleccionadas cuidadosamente
            </p>
          </div>

          <FilterBar selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

          <div className="mt-12">
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
