<script setup lang="ts">
import { useRecentlyViewedStore } from '@/stores/recentlyViewed'
import { useFormatters } from '@/composables/useFormatters'

const recentlyViewed = useRecentlyViewedStore()
const { formatPrice, formatDiscount } = useFormatters()
</script>

<template>
  <section v-if="recentlyViewed.items.length > 0" class="mt-16">
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-display text-xl lg:text-2xl">Recently Viewed</h2>
      <button @click="recentlyViewed.clear()" class="btn-ghost text-xs text-surface-400 hover:text-surface-600">
        Clear All
      </button>
    </div>
    <div class="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory">
      <router-link
        v-for="product in recentlyViewed.items"
        :key="product.id"
        :to="`/product/${product.id}`"
        class="flex-shrink-0 w-40 snap-start group"
      >
        <div class="aspect-square rounded-xl overflow-hidden bg-surface-50 dark:bg-surface-800 mb-2">
          <img :src="product.thumbnail" :alt="product.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        </div>
        <p class="text-xs font-semibold line-clamp-2 group-hover:text-brand-500 transition-colors">{{ product.title }}</p>
        <p class="text-xs font-bold mt-0.5">
          {{ product.discountPercentage > 5 ? formatDiscount(product.price, product.discountPercentage) : formatPrice(product.price) }}
        </p>
      </router-link>
    </div>
  </section>
</template>
