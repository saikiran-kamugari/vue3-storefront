import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product, ProductsResponse, SortOption } from '@/types'

const API_BASE = 'https://dummyjson.com'

export const useProductStore = defineStore('products', () => {
  // State
  const products = ref<Product[]>([])
  const allProducts = ref<Product[]>([])
  const categories = ref<string[]>([])
  const currentProduct = ref<Product | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')
  const selectedCategory = ref('')
  const sortBy = ref<SortOption>('default')
  const currentPage = ref(1)
  const totalProducts = ref(0)
  const productsPerPage = 12

  // Getters
  const filteredProducts = computed(() => {
    let result = [...allProducts.value]

    if (selectedCategory.value) {
      result = result.filter((p) => p.category === selectedCategory.value)
    }

    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand?.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      )
    }

    switch (sortBy.value) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'name':
        result.sort((a, b) => a.title.localeCompare(b.title))
        break
    }

    return result
  })

  const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * productsPerPage
    return filteredProducts.value.slice(start, start + productsPerPage)
  })

  const totalPages = computed(() =>
    Math.ceil(filteredProducts.value.length / productsPerPage)
  )

  const hasMore = computed(() => currentPage.value < totalPages.value)

  // Actions
  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(`${API_BASE}/products?limit=100`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: ProductsResponse = await res.json()
      allProducts.value = data.products
      totalProducts.value = data.total
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch products'
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories() {
    try {
      const res = await fetch(`${API_BASE}/products/category-list`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      categories.value = await res.json()
    } catch (e) {
      console.error('Failed to fetch categories:', e)
    }
  }

  async function fetchProductById(id: number) {
    loading.value = true
    error.value = null
    currentProduct.value = null
    try {
      const res = await fetch(`${API_BASE}/products/${id}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      currentProduct.value = await res.json()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch product'
    } finally {
      loading.value = false
    }
  }

  function setSearch(query: string) {
    searchQuery.value = query
    currentPage.value = 1
  }

  function setCategory(category: string) {
    selectedCategory.value = category
    currentPage.value = 1
  }

  function setSort(sort: SortOption) {
    sortBy.value = sort
    currentPage.value = 1
  }

  function nextPage() {
    if (hasMore.value) currentPage.value++
  }

  function prevPage() {
    if (currentPage.value > 1) currentPage.value--
  }

  function goToPage(page: number) {
    currentPage.value = page
  }

  return {
    products,
    allProducts,
    categories,
    currentProduct,
    loading,
    error,
    searchQuery,
    selectedCategory,
    sortBy,
    currentPage,
    totalProducts,
    productsPerPage,
    filteredProducts,
    paginatedProducts,
    totalPages,
    hasMore,
    fetchProducts,
    fetchCategories,
    fetchProductById,
    setSearch,
    setCategory,
    setSort,
    nextPage,
    prevPage,
    goToPage,
  }
})
