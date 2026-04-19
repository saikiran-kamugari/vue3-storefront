<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useRecentlyViewedStore } from '@/stores/recentlyViewed'
import { useFormatters } from '@/composables/useFormatters'
import ImageGallery from '@/components/products/ImageGallery.vue'
import StarRating from '@/components/common/StarRating.vue'
import ProductCard from '@/components/products/ProductCard.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import RecentlyViewed from '@/components/products/RecentlyViewed.vue'

const route = useRoute()
const store = useProductStore()
const cart = useCartStore()
const recentlyViewed = useRecentlyViewedStore()
const { formatPrice, formatDiscount } = useFormatters()

const quantity = ref(1)
const addedToCart = ref(false)

async function loadProduct() {
  const id = Number(route.params.id)
  if (isNaN(id)) return
  await store.fetchProductById(id)
  if (store.currentProduct) {
    recentlyViewed.addProduct(store.currentProduct)
    quantity.value = 1
    addedToCart.value = false
  }
}

onMounted(loadProduct)
watch(() => route.params.id, loadProduct)

function handleAddToCart() {
  if (!store.currentProduct) return
  cart.addToCart(store.currentProduct, quantity.value)
  addedToCart.value = true
  setTimeout(() => (addedToCart.value = false), 2000)
}

const relatedProducts = () => {
  if (!store.currentProduct) return []
  return store.allProducts
    .filter((p) => p.category === store.currentProduct!.category && p.id !== store.currentProduct!.id)
    .slice(0, 4)
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
    <!-- Loading -->
    <div v-if="store.loading" class="lg:grid lg:grid-cols-2 gap-12">
      <div class="skeleton aspect-square rounded-2xl" />
      <div class="mt-6 lg:mt-0 space-y-4">
        <div class="skeleton h-4 w-24 rounded" />
        <div class="skeleton h-8 w-3/4 rounded" />
        <div class="skeleton h-4 w-32 rounded" />
        <div class="skeleton h-6 w-28 rounded mt-4" />
        <div class="skeleton h-20 w-full rounded mt-4" />
        <div class="skeleton h-12 w-full rounded-xl mt-6" />
      </div>
    </div>

    <!-- Error -->
    <ErrorState v-else-if="store.error" :message="store.error" retryable @retry="loadProduct" />

    <!-- Product -->
    <template v-else-if="store.currentProduct">
      <!-- Breadcrumb -->
      <nav class="flex items-center gap-2 text-sm text-surface-400 mb-6">
        <router-link to="/" class="hover:text-surface-600 dark:hover:text-surface-300 transition-colors">Home</router-link>
        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7" /></svg>
        <router-link to="/products" class="hover:text-surface-600 dark:hover:text-surface-300 transition-colors">Shop</router-link>
        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7" /></svg>
        <span class="text-surface-600 dark:text-surface-300 truncate">{{ store.currentProduct.title }}</span>
      </nav>

      <div class="lg:grid lg:grid-cols-2 gap-12 animate-fade-in">
        <!-- Gallery -->
        <ImageGallery :images="store.currentProduct.images" :alt="store.currentProduct.title" />

        <!-- Info -->
        <div class="mt-6 lg:mt-0">
          <p class="text-xs font-semibold uppercase tracking-wider text-surface-400 mb-2">
            {{ store.currentProduct.brand }} · {{ store.currentProduct.category }}
          </p>
          <h1 class="font-display text-2xl lg:text-3xl leading-tight mb-3">
            {{ store.currentProduct.title }}
          </h1>

          <div class="flex items-center gap-3 mb-4">
            <StarRating :rating="store.currentProduct.rating" show-value size="md" />
            <span class="text-xs text-surface-400">
              {{ store.currentProduct.stock }} in stock
            </span>
          </div>

          <!-- Price -->
          <div class="flex items-baseline gap-3 mb-6">
            <span class="text-3xl font-bold">
              {{ store.currentProduct.discountPercentage > 5
                ? formatDiscount(store.currentProduct.price, store.currentProduct.discountPercentage)
                : formatPrice(store.currentProduct.price) }}
            </span>
            <span v-if="store.currentProduct.discountPercentage > 5" class="text-lg text-surface-400 line-through">
              {{ formatPrice(store.currentProduct.price) }}
            </span>
            <span v-if="store.currentProduct.discountPercentage > 5" class="badge">
              -{{ Math.round(store.currentProduct.discountPercentage) }}%
            </span>
          </div>

          <!-- Description -->
          <p class="text-surface-600 dark:text-surface-400 leading-relaxed mb-8">
            {{ store.currentProduct.description }}
          </p>

          <!-- Add to Cart -->
          <div class="flex items-center gap-4 mb-6">
            <div class="flex items-center rounded-xl border border-surface-200 dark:border-surface-700">
              <button
                @click="quantity = Math.max(1, quantity - 1)"
                class="w-10 h-10 flex items-center justify-center text-surface-500 hover:text-surface-800 dark:hover:text-surface-200 transition-colors"
                :disabled="quantity <= 1"
              >
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 12H4" /></svg>
              </button>
              <span class="w-12 text-center font-semibold tabular-nums">{{ quantity }}</span>
              <button
                @click="quantity = Math.min(store.currentProduct!.stock, quantity + 1)"
                class="w-10 h-10 flex items-center justify-center text-surface-500 hover:text-surface-800 dark:hover:text-surface-200 transition-colors"
                :disabled="quantity >= store.currentProduct!.stock"
              >
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 4v16m8-8H4" /></svg>
              </button>
            </div>

            <button
              @click="handleAddToCart"
              class="btn-primary flex-1"
              :class="{ '!bg-green-500 hover:!bg-green-600': addedToCart }"
              :disabled="store.currentProduct!.stock === 0"
            >
              <svg v-if="addedToCart" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {{ addedToCart ? 'Added!' : 'Add to Cart' }}
            </button>
          </div>

          <!-- Features -->
          <div class="grid grid-cols-2 gap-3 pt-6 border-t border-surface-100 dark:border-surface-800">
            <div class="flex items-center gap-2 text-sm text-surface-500">
              <svg class="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7" /></svg>
              Free shipping over $50
            </div>
            <div class="flex items-center gap-2 text-sm text-surface-500">
              <svg class="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7" /></svg>
              30-day returns
            </div>
            <div class="flex items-center gap-2 text-sm text-surface-500">
              <svg class="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7" /></svg>
              Secure checkout
            </div>
            <div class="flex items-center gap-2 text-sm text-surface-500">
              <svg class="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7" /></svg>
              Quality guarantee
            </div>
          </div>
        </div>
      </div>

      <!-- Related Products -->
      <section v-if="relatedProducts().length > 0" class="mt-16">
        <h2 class="font-display text-2xl mb-6">You Might Also Like</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard v-for="(p, i) in relatedProducts()" :key="p.id" :product="p" :index="i" />
        </div>
      </section>

      <!-- Recently Viewed -->
      <RecentlyViewed />
    </template>
  </div>
</template>
