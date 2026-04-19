import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { Product } from '@/types'

const RECENTLY_VIEWED_KEY = 'ember-recently-viewed'
const MAX_ITEMS = 8

function loadRecentlyViewed(): Product[] {
  try {
    const saved = localStorage.getItem(RECENTLY_VIEWED_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export const useRecentlyViewedStore = defineStore('recentlyViewed', () => {
  const items = ref<Product[]>(loadRecentlyViewed())

  watch(items, (val) => {
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(val))
  }, { deep: true })

  function addProduct(product: Product) {
    items.value = [
      product,
      ...items.value.filter((p) => p.id !== product.id),
    ].slice(0, MAX_ITEMS)
  }

  function clear() {
    items.value = []
  }

  return { items, addProduct, clear }
})
