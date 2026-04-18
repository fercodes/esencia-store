'use client'

import Image from 'next/image'
import { Product } from '@/lib/products'
import { openWhatsApp } from '@/lib/whatsapp'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <div
      className="group cursor-default"
      style={{
        animation: `fadeInStagger 0.5s ease-out ${index * 0.1}s both`,
      }}
    >
      <div className="bg-secondary rounded-lg overflow-hidden mb-4">
        <div className="relative h-80 sm:h-96 overflow-hidden">
          <Image
            src={product.imagen}
            alt={product.nombre}
            fill
            className="object-cover group-hover:scale-103 transition-transform duration-300"
            unoptimized
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
          {product.nombre}
        </h3>

        <p className="text-lg font-semibold text-foreground">
          Bs.{product.precio.toFixed(2)}
        </p>

        <button
          onClick={() => openWhatsApp(product.nombre, product.precio)}
          className="w-full py-3 px-4 bg-foreground text-background font-semibold rounded-full hover:bg-accent hover:text-foreground transition-all duration-300 transform group-hover:translate-x-1 active:scale-95"
        >
          Comprar por WhatsApp
        </button>
      </div>
    </div>
  )
}
