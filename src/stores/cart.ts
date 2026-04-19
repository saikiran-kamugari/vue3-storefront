import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Product, CartItem } from '@/types'

const CART_STORAGE_KEY = 'ember-cart'

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>(loadCart())
  const isCartOpen = ref(false)

  // Persist to localStorage
  watch(items, (val) => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(val))
  }, { deep: true })

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => {
      const discounted = item.product.price * (1 - item.product.discountPercentage / 100)
      return sum + discounted * item.quantity
    }, 0)
  )

  const totalDiscount = computed(() =>
    items.value.reduce((sum, item) => {
      const discount = item.product.price * (item.product.discountPercentage / 100)
      return sum + discount * item.quantity
    }, 0)
  )

  const shipping = computed(() => (subtotal.value > 50 ? 0 : 5.99))

  const total = computed(() => subtotal.value + shipping.value)

  function addToCart(product: Product, quantity = 1) {
    const existing = items.value.find((item) => item.product.id === product.id)
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, existing.product.stock)
    } else {
      items.value.push({ product, quantity: Math.min(quantity, product.stock) })
    }
  }

  function removeFromCart(productId: number) {
    items.value = items.value.filter((item) => item.product.id !== productId)
  }

  function updateQuantity(productId: number, quantity: number) {
    const item = items.value.find((item) => item.product.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = Math.min(quantity, item.product.stock)
      }
    }
  }

  function clearCart() {
    items.value = []
  }

  function isInCart(productId: number): boolean {
    return items.value.some((item) => item.product.id === productId)
  }

  function getItemQuantity(productId: number): number {
    const item = items.value.find((item) => item.product.id === productId)
    return item?.quantity ?? 0
  }

  function toggleCart() {
    isCartOpen.value = !isCartOpen.value
  }

  function openCart() {
    isCartOpen.value = true
  }

  function closeCart() {
    isCartOpen.value = false
  }

  return {
    items,
    isCartOpen,
    totalItems,
    subtotal,
    totalDiscount,
    shipping,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
    toggleCart,
    openCart,
    closeCart,
  }
})
