<script setup lang="ts">
import { useProductStore } from '@/stores/products'
import type { SortOption } from '@/types'

const store = useProductStore()

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name A–Z' },
]

function formatCategoryName(cat: string): string {
  return cat
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}
</script>

<template>
  <aside class="space-y-6">
    <!-- Sort -->
    <div>
      <h3 class="text-xs font-semibold uppercase tracking-wider text-surface-400 mb-3">Sort By</h3>
      <select
        :value="store.sortBy"
        @change="store.setSort(($event.target as HTMLSelectElement).value as SortOption)"
        class="input-field text-sm py-2"
      >
        <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
    </div>

    <!-- Categories -->
    <div>
      <h3 class="text-xs font-semibold uppercase tracking-wider text-surface-400 mb-3">Category</h3>
      <div class="space-y-1 max-h-80 overflow-y-auto pr-1">
        <button
          @click="store.setCategory('')"
          class="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors"
          :class="!store.selectedCategory ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 font-semibold' : 'hover:bg-surface-50 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400'"
        >
          All Categories
          <span class="float-right text-xs text-surface-400">{{ store.allProducts.length }}</span>
        </button>
        <button
          v-for="cat in store.categories"
          :key="cat"
          @click="store.setCategory(cat)"
          class="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors"
          :class="store.selectedCategory === cat ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 font-semibold' : 'hover:bg-surface-50 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400'"
        >
          {{ formatCategoryName(cat) }}
        </button>
      </div>
    </div>

    <!-- Active Filters -->
    <div v-if="store.selectedCategory || store.searchQuery" class="pt-4 border-t border-surface-200 dark:border-surface-700">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-surface-400 mb-3">Active Filters</h3>
      <div class="flex flex-wrap gap-2">
        <span v-if="store.selectedCategory" class="badge flex items-center gap-1">
          {{ formatCategoryName(store.selectedCategory) }}
          <button @click="store.setCategory('')" class="hover:text-brand-900 dark:hover:text-brand-200">
            <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </span>
        <span v-if="store.searchQuery" class="badge flex items-center gap-1">
          "{{ store.searchQuery }}"
          <button @click="store.setSearch('')" class="hover:text-brand-900 dark:hover:text-brand-200">
            <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </span>
      </div>
    </div>
  </aside>
</template>
