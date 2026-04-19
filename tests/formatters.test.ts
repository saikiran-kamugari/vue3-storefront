import { describe, it, expect } from 'vitest'
import { useFormatters } from '@/composables/useFormatters'

describe('useFormatters', () => {
  const { formatPrice, formatDiscount, formatRating, getStarArray, truncate } = useFormatters()

  describe('formatPrice', () => {
    it('formats price as USD currency', () => {
      expect(formatPrice(29.99)).toBe('$29.99')
      expect(formatPrice(0)).toBe('$0.00')
      expect(formatPrice(1000)).toBe('$1,000.00')
    })
  })

  describe('formatDiscount', () => {
    it('calculates and formats discounted price', () => {
      expect(formatDiscount(100, 20)).toBe('$80.00')
      expect(formatDiscount(50, 10)).toBe('$45.00')
      expect(formatDiscount(29.99, 0)).toBe('$29.99')
    })
  })

  describe('formatRating', () => {
    it('formats rating to one decimal', () => {
      expect(formatRating(4.5)).toBe('4.5')
      expect(formatRating(3)).toBe('3.0')
      expect(formatRating(4.89)).toBe('4.9')
    })
  })

  describe('getStarArray', () => {
    it('returns correct stars for whole numbers', () => {
      const stars = getStarArray(3)
      expect(stars).toEqual(['full', 'full', 'full', 'empty', 'empty'])
    })

    it('returns correct stars for half ratings', () => {
      const stars = getStarArray(3.5)
      expect(stars).toEqual(['full', 'full', 'full', 'half', 'empty'])
    })

    it('returns all full for 5', () => {
      const stars = getStarArray(5)
      expect(stars).toEqual(['full', 'full', 'full', 'full', 'full'])
    })

    it('returns all empty for 0', () => {
      const stars = getStarArray(0)
      expect(stars).toEqual(['empty', 'empty', 'empty', 'empty', 'empty'])
    })
  })

  describe('truncate', () => {
    it('returns original text if shorter than limit', () => {
      expect(truncate('Hello', 10)).toBe('Hello')
    })

    it('truncates with ellipsis', () => {
      const result = truncate('This is a very long text', 10)
      expect(result.length).toBeLessThanOrEqual(11)
      expect(result.endsWith('…')).toBe(true)
    })
  })
})
