<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/products'
import ProductGrid from '@/components/products/ProductGrid.vue'
import ProductFilters from '@/components/products/ProductFilters.vue'
import ProductSkeleton from '@/components/common/ProductSkeleton.vue'
import PaginationControls from '@/components/common/PaginationControls.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import RecentlyViewed from '@/components/products/RecentlyViewed.vue'

const route = useRoute()
const store = useProductStore()

onMounted(async () => {
  if (store.allProducts.length === 0) {
    await store.fetchProducts()
  }
  if (store.categories.length === 0) {
    await store.fetchCategories()
  }
  // Handle query params
  if (route.query.category) {
    store.setCategory(route.query.category as string)
  }
  if (route.query.search) {
    store.setSearch(route.query.search as string)
  }
})

watch(() => route.query, (q) => {
  if (q.category !== undefined) store.setCategory(q.category as string ?? '')
  if (q.search !== undefined) store.setSearch(q.search as string ?? '')
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
    <!-- Page Header -->
    <div class="mb-8">
      <h1 class="font-display text-3xl lg:text-4xl">
        <span v-if="store.selectedCategory">
          {{ store.selectedCategory.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') }}
        </span>
        <span v-else-if="store.searchQuery">Search: "{{ store.searchQuery }}"</span>
        <span v-else>All Products</span>
      </h1>
      <p class="text-surface-500 dark:text-surface-400 mt-1">
        {{ store.filteredProducts.length }} product{{ store.filteredProducts.length !== 1 ? 's' : '' }} found
      </p>
    </div>

    <div class="lg:grid lg:grid-cols-[240px_1fr] lg:gap-8">
      <!-- Sidebar Filters -->
      <div class="hidden lg:block">
        <div class="sticky top-24">
          <ProductFilters />
        </div>
      </div>

      <!-- Mobile Filters Toggle (collapsible) -->
      <details class="lg:hidden mb-6 card p-4">
        <summary class="font-semibold text-sm cursor-pointer flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filters & Sorting
        </summary>
        <div class="mt-4 pt-4 border-t border-surface-100 dark:border-surface-800">
          <ProductFilters />
        </div>
      </details>

      <!-- Product Results -->
      <div>
        <ErrorState v-if="store.error" :message="store.error" retryable @retry="store.fetchProducts()" />
        <ProductSkeleton v-else-if="store.loading" :count="12" />
        <template v-else>
          <EmptyState
            v-if="store.filteredProducts.length === 0"
            icon="search"
            title="No products found"
            message="Try adjusting your filters or search terms."
            action-label="Clear Filters"
            action-to="/products"
          />
          <template v-else>
            <ProductGrid :products="store.paginatedProducts" />
            <PaginationControls
              :current-page="store.currentPage"
              :total-pages="store.totalPages"
              @page-change="store.goToPage"
            />
          </template>
        </template>
      </div>
    </div>

    <!-- Recently Viewed -->
    <RecentlyViewed />
  </div>
</template>
