'use client'

import { categories, type Category } from '@/lib/products'

interface FilterBarProps {
  selectedCategory: Category
  onCategoryChange: (category: Category) => void
}

export function FilterBar({ selectedCategory, onCategoryChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center py-8">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 text-sm ${
            selectedCategory === category
              ? 'bg-foreground text-background'
              : 'bg-secondary text-foreground hover:bg-accent hover:text-foreground'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
