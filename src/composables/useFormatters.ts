export function useFormatters() {
  function formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  function formatDiscount(price: number, discountPercentage: number): string {
    return formatPrice(price * (1 - discountPercentage / 100))
  }

  function formatRating(rating: number): string {
    return rating.toFixed(1)
  }

  function getStarArray(rating: number): ('full' | 'half' | 'empty')[] {
    const stars: ('full' | 'half' | 'empty')[] = []
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) stars.push('full')
      else if (rating >= i - 0.5) stars.push('half')
      else stars.push('empty')
    }
    return stars
  }

  function truncate(text: string, length: number): string {
    if (text.length <= length) return text
    return text.substring(0, length).trimEnd() + '…'
  }

  return { formatPrice, formatDiscount, formatRating, getStarArray, truncate }
}
