export type Product = {
  id: string
  nombre: string
  categoria: 'Tops' | 'Pantalones' | 'Vestidos' | 'Accesorios'
  precio: number
  imagen: string
}

export const products: Product[] = [
  {
    id: '1',
    nombre: 'Camiseta Oversized',
    categoria: 'Tops',
    precio: 180,
    imagen: '/products/camiseta-oversized.jpg',
  },
  {
    id: '2',
    nombre: 'Blusa Lino Natural',
    categoria: 'Tops',
    precio: 220,
    imagen: '/products/blusa-lino.jpg',
  },
  {
    id: '3',
    nombre: 'Tank Top Minimalista',
    categoria: 'Tops',
    precio: 140,
    imagen: '/products/tank-top-minimalista.jpg',
  },
  {
    id: '4',
    nombre: 'Jeans Straight Fit',
    categoria: 'Pantalones',
    precio: 350,
    imagen: '/products/jeans-straight-fit.jpg',
  },
  {
    id: '5',
    nombre: 'Pantalones Wide Leg',
    categoria: 'Pantalones',
    precio: 380,
    imagen: '/products/pantalones-wide-leg.jpg',
  },
  {
    id: '6',
    nombre: 'Cargo Beige',
    categoria: 'Pantalones',
    precio: 320,
    imagen: '/products/cargo-beige.jpg',
  },
  {
    id: '7',
    nombre: 'Vestido Slip Elegante',
    categoria: 'Vestidos',
    precio: 420,
    imagen: '/products/vestido-slip-elegante.jpg',
  },
  {
    id: '8',
    nombre: 'Vestido Lino Romántico',
    categoria: 'Vestidos',
    precio: 450,
    imagen: '/products/vestido-lino-romantico.jpg',
  },
  {
    id: '9',
    nombre: 'Vestido Mini Casual',
    categoria: 'Vestidos',
    precio: 280,
    imagen: '/products/vestido-mini-casual.jpg',
  },
  {
    id: '10',
    nombre: 'Bolso de Cuero',
    categoria: 'Accesorios',
    precio: 380,
    imagen: '/products/bolso-cuero.jpg',
  },
  {
    id: '11',
    nombre: 'Cinturón Tejido',
    categoria: 'Accesorios',
    precio: 120,
    imagen: '/products/cinturon-tejido.jpg',
  },
  {
    id: '12',
    nombre: 'Gafas de Sol Retro',
    categoria: 'Accesorios',
    precio: 240,
    imagen: '/products/gafas-sol-retro.jpg',
  },
]

export const categories = ['Todas', 'Tops', 'Pantalones', 'Vestidos', 'Accesorios'] as const
export type Category = (typeof categories)[number]

export function getProductsByCategory(category: Category): Product[] {
  if (category === 'Todas') return products
  return products.filter((p) => p.categoria === category)
}
