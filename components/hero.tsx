'use client'

import Image from 'next/image'

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fadeInUp">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
              Nueva colección.
              <br />
              <span className="text-accent">Para los que saben.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Prendas diseñadas con editorial y sencillez. Cada pieza cuenta una historia de estilo contemporáneo y autenticidad.
            </p>
            <a href="#coleccion" className="bg-foreground text-background px-8 py-3 rounded-full font-semibold hover:bg-accent hover:text-foreground transition-all duration-300 inline-block">
              Explorar
            </a>
          </div>

          {/* Right Image */}
          <div className="animate-fadeInUp relative h-96 sm:h-[500px] lg:h-[600px]" style={{ animationDelay: '0.1s' }}>
            <Image
              src="/hero-image.jpg"
              alt="Nueva colección"
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
