import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '@/stores/cart'
import type { Product } from '@/types'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value }),
    removeItem: vi.fn((key: string) => { delete store[key] }),
    clear: vi.fn(() => { store = {} }),
  }
})()
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  description: 'A test product',
  price: 29.99,
  discountPercentage: 10,
  rating: 4.5,
  stock: 50,
  brand: 'TestBrand',
  category: 'electronics',
  thumbnail: 'https://example.com/thumb.jpg',
  images: ['https://example.com/img1.jpg'],
}

const mockProduct2: Product = {
  id: 2,
  title: 'Another Product',
  description: 'Another test product',
  price: 49.99,
  discountPercentage: 0,
  rating: 3.8,
  stock: 10,
  brand: 'OtherBrand',
  category: 'clothing',
  thumbnail: 'https://example.com/thumb2.jpg',
  images: ['https://example.com/img2.jpg'],
}

describe('Cart Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorageMock.clear()
  })

  it('starts with an empty cart', () => {
    const cart = useCartStore()
    expect(cart.items).toHaveLength(0)
    expect(cart.totalItems).toBe(0)
    expect(cart.subtotal).toBe(0)
  })

  it('adds a product to the cart', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].product.id).toBe(1)
    expect(cart.items[0].quantity).toBe(1)
    expect(cart.totalItems).toBe(1)
  })

  it('increases quantity when adding same product again', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct)
    cart.addToCart(mockProduct)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(2)
    expect(cart.totalItems).toBe(2)
  })

  it('adds a specific quantity', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct, 5)
    expect(cart.items[0].quantity).toBe(5)
  })

  it('does not exceed stock when adding', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct, 100)
    expect(cart.items[0].quantity).toBe(mockProduct.stock)
  })

  it('removes a product from the cart', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct)
    cart.addToCart(mockProduct2)
    expect(cart.items).toHaveLength(2)
    cart.removeFromCart(1)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].product.id).toBe(2)
  })

  it('updates quantity of a product', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct, 3)
    cart.updateQuantity(1, 7)
    expect(cart.items[0].quantity).toBe(7)
  })

  it('removes product when quantity set to 0', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct)
    cart.updateQuantity(1, 0)
    expect(cart.items).toHaveLength(0)
  })

  it('caps quantity at stock level', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct)
    cart.updateQuantity(1, 999)
    expect(cart.items[0].quantity).toBe(mockProduct.stock)
  })

  it('clears the cart', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct)
    cart.addToCart(mockProduct2)
    cart.clearCart()
    expect(cart.items).toHaveLength(0)
    expect(cart.totalItems).toBe(0)
  })

  it('calculates subtotal with discounts', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct, 2) // $29.99 × 10% discount = $26.991 each
    // subtotal = 26.991 * 2 = 53.982
    expect(cart.subtotal).toBeCloseTo(53.982, 2)
  })

  it('calculates total discount savings', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct, 1) // discount = 29.99 * 0.10 = 2.999
    expect(cart.totalDiscount).toBeCloseTo(2.999, 2)
  })

  it('provides free shipping over $50', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct2, 2) // $49.99 * 2 = $99.98 (no discount)
    expect(cart.shipping).toBe(0)
  })

  it('charges shipping under $50', () => {
    const cart = useCartStore()
    cart.addToCart(mockProduct, 1) // ~$26.99 after discount
    expect(cart.shipping).toBe(5.99)
  })

  it('checks if product is in cart', () => {
    const cart = useCartStore()
    expect(cart.isInCart(1)).toBe(false)
    cart.addToCart(mockProduct)
    expect(cart.isInCart(1)).toBe(true)
    expect(cart.isInCart(2)).toBe(false)
  })

  it('gets item quantity', () => {
    const cart = useCartStore()
    expect(cart.getItemQuantity(1)).toBe(0)
    cart.addToCart(mockProduct, 3)
    expect(cart.getItemQuantity(1)).toBe(3)
  })

  it('toggles cart open state', () => {
    const cart = useCartStore()
    expect(cart.isCartOpen).toBe(false)
    cart.toggleCart()
    expect(cart.isCartOpen).toBe(true)
    cart.toggleCart()
    expect(cart.isCartOpen).toBe(false)
  })

  it('opens and closes cart', () => {
    const cart = useCartStore()
    cart.openCart()
    expect(cart.isCartOpen).toBe(true)
    cart.closeCart()
    expect(cart.isCartOpen).toBe(false)
  })
})
