<script setup lang="ts">
import { ref } from 'vue'
import type { Product } from '@/types'
import { useCartStore } from '@/stores/cart'
import { useFormatters } from '@/composables/useFormatters'
import StarRating from '@/components/common/StarRating.vue'

const props = defineProps<{
  product: Product
  index?: number
}>()

const cart = useCartStore()
const { formatPrice, formatDiscount } = useFormatters()

const imgLoaded = ref(false)
const addedAnimation = ref(false)

function handleAdd() {
  cart.addToCart(props.product)
  addedAnimation.value = true
  setTimeout(() => (addedAnimation.value = false), 600)
}
</script>

<template>
  <router-link
    :to="`/product/${product.id}`"
    class="card group overflow-hidden flex flex-col"
    :style="{ animationDelay: `${(index ?? 0) * 60}ms` }"
  >
    <!-- Image -->
    <div class="relative aspect-square overflow-hidden bg-surface-50 dark:bg-surface-800">
      <div v-if="!imgLoaded" class="skeleton absolute inset-0" />
      <img
        :src="product.thumbnail"
        :alt="product.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        :class="{ 'opacity-0': !imgLoaded }"
        @load="imgLoaded = true"
        loading="lazy"
      />
      <!-- Discount badge -->
      <span
        v-if="product.discountPercentage > 5"
        class="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg"
      >
        -{{ Math.round(product.discountPercentage) }}%
      </span>
      <!-- Quick add button -->
      <button
        @click.prevent="handleAdd"
        class="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-white dark:bg-surface-800 shadow-lg flex items-center justify-center
               opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300
               hover:bg-brand-500 hover:text-white active:scale-90"
        :class="{ 'animate-bounce-subtle bg-brand-500 text-white opacity-100 translate-y-0': addedAnimation }"
        aria-label="Add to cart"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>

    <!-- Info -->
    <div class="p-4 flex flex-col flex-1">
      <p class="text-[10px] font-semibold uppercase tracking-wider text-surface-400 mb-1">
        {{ product.category }}
      </p>
      <h3 class="font-semibold text-sm leading-snug mb-1 line-clamp-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
        {{ product.title }}
      </h3>
      <StarRating :rating="product.rating" size="sm" show-value class="mb-2" />
      <div class="mt-auto flex items-center gap-2">
        <span class="font-bold text-base">
          {{ product.discountPercentage > 5 ? formatDiscount(product.price, product.discountPercentage) : formatPrice(product.price) }}
        </span>
        <span v-if="product.discountPercentage > 5" class="text-xs text-surface-400 line-through">
          {{ formatPrice(product.price) }}
        </span>
      </div>
    </div>
  </router-link>
</template>
