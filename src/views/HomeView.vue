<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductStore } from '@/stores/products'
import ProductCard from '@/components/products/ProductCard.vue'
import ProductSkeleton from '@/components/common/ProductSkeleton.vue'
import RecentlyViewed from '@/components/products/RecentlyViewed.vue'
import ErrorState from '@/components/common/ErrorState.vue'

const store = useProductStore()

onMounted(async () => {
  if (store.allProducts.length === 0) {
    await store.fetchProducts()
    await store.fetchCategories()
  }
})

function formatCategoryName(cat: string): string {
  return cat.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100/50 dark:from-surface-950 dark:via-surface-900 dark:to-surface-950">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(238,119,17,0.08),transparent_60%)] dark:bg-[radial-gradient(circle_at_30%_50%,rgba(238,119,17,0.05),transparent_60%)]" />
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
        <div class="max-w-2xl">
          <span class="inline-block px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 text-xs font-semibold uppercase tracking-wider mb-6 animate-fade-in">
            New Collection
          </span>
          <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-4 animate-slide-up">
            Discover<br />
            <span class="text-brand-500">Curated</span> Goods
          </h1>
          <p class="text-lg text-surface-500 dark:text-surface-400 mb-8 max-w-lg animate-slide-up" style="animation-delay: 100ms">
            Thoughtfully selected products for everyday living. Quality you can feel, style you can see.
          </p>
          <div class="flex flex-wrap gap-3 animate-slide-up" style="animation-delay: 200ms">
            <router-link to="/products" class="btn-primary">
              Shop Now
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </router-link>
            <router-link to="/products" class="btn-secondary">Browse Categories</router-link>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <!-- Categories Pills -->
      <section v-if="store.categories.length > 0" class="mb-16">
        <h2 class="font-display text-2xl lg:text-3xl mb-6">Shop by Category</h2>
        <div class="flex flex-wrap gap-2">
          <router-link
            v-for="cat in store.categories.slice(0, 12)"
            :key="cat"
            :to="{ name: 'products', query: { category: cat } }"
            class="px-4 py-2 rounded-full border border-surface-200 dark:border-surface-700 text-sm font-medium
                   hover:bg-brand-500 hover:text-white hover:border-brand-500 transition-all duration-200"
          >
            {{ formatCategoryName(cat) }}
          </router-link>
        </div>
      </section>

      <!-- Featured Products -->
      <section>
        <div class="flex items-center justify-between mb-6">
          <h2 class="font-display text-2xl lg:text-3xl">Featured Products</h2>
          <router-link to="/products" class="btn-ghost text-sm text-brand-500 hover:text-brand-600">
            View All
            <svg class="w-4 h-4 inline ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </router-link>
        </div>

        <ErrorState v-if="store.error" :message="store.error" retryable @retry="store.fetchProducts()" />
        <ProductSkeleton v-else-if="store.loading" :count="8" />
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <ProductCard
            v-for="(product, i) in store.allProducts.slice(0, 8)"
            :key="product.id"
            :product="product"
            :index="i"
          />
        </div>
      </section>

      <!-- Recently Viewed -->
      <RecentlyViewed />
    </div>
  </div>
</template>
