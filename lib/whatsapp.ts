export function generateWhatsAppUrl(productName: string, price: number): string {
  const message = encodeURIComponent(
    `Hola! 👋 Quiero comprar: ${productName} - Bs.${price.toFixed(2)}`
  )
  const phoneNumber = '59171234567' // Bolivian WhatsApp number format
  return `https://wa.me/${phoneNumber}?text=${message}`
}

export function openWhatsApp(productName: string, price: number): void {
  const url = generateWhatsAppUrl(productName, price)
  window.open(url, '_blank', 'noopener,noreferrer')
}
