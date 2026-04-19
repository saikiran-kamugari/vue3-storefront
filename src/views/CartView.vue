<script setup lang="ts">
import { useCartStore } from '@/stores/cart'
import { useFormatters } from '@/composables/useFormatters'
import EmptyState from '@/components/common/EmptyState.vue'

const cart = useCartStore()
const { formatPrice, formatDiscount } = useFormatters()

function getItemPrice(item: typeof cart.items[0]) {
  return item.product.discountPercentage > 5
    ? formatDiscount(item.product.price, item.product.discountPercentage)
    : formatPrice(item.product.price)
}

function getItemLineTotal(item: typeof cart.items[0]) {
  const unit = item.product.discountPercentage > 5
    ? item.product.price * (1 - item.product.discountPercentage / 100)
    : item.product.price
  return formatPrice(unit * item.quantity)
}
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
    <h1 class="font-display text-3xl mb-8">Shopping Cart</h1>

    <EmptyState
      v-if="cart.items.length === 0"
      icon="cart"
      title="Your cart is empty"
      message="Looks like you haven't added anything yet. Start browsing!"
      action-label="Start Shopping"
      action-to="/products"
    />

    <div v-else class="lg:grid lg:grid-cols-[1fr_320px] gap-8">
      <!-- Items -->
      <div class="space-y-4">
        <div
          v-for="item in cart.items"
          :key="item.product.id"
          class="card p-4 flex gap-4 animate-fade-in"
        >
          <router-link :to="`/product/${item.product.id}`" class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-surface-50 dark:bg-surface-800 flex-shrink-0">
            <img :src="item.product.thumbnail" :alt="item.product.title" class="w-full h-full object-cover" />
          </router-link>
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div>
                <router-link :to="`/product/${item.product.id}`" class="font-semibold text-sm sm:text-base leading-snug line-clamp-2 hover:text-brand-500 transition-colors">
                  {{ item.product.title }}
                </router-link>
                <p class="text-xs text-surface-400 mt-0.5">{{ item.product.brand }}</p>
              </div>
              <button @click="cart.removeFromCart(item.product.id)" class="btn-ghost p-1.5 text-surface-400 hover:text-red-500 flex-shrink-0" aria-label="Remove">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            <div class="flex items-end justify-between mt-3">
              <div class="flex items-center rounded-lg border border-surface-200 dark:border-surface-700">
                <button @click="cart.updateQuantity(item.product.id, item.quantity - 1)" class="w-8 h-8 flex items-center justify-center text-surface-500 hover:text-surface-800 dark:hover:text-surface-200 transition-colors">
                  <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 12H4" /></svg>
                </button>
                <span class="w-10 text-center text-sm font-medium tabular-nums">{{ item.quantity }}</span>
                <button
                  @click="cart.updateQuantity(item.product.id, item.quantity + 1)"
                  :disabled="item.quantity >= item.product.stock"
                  class="w-8 h-8 flex items-center justify-center text-surface-500 hover:text-surface-800 dark:hover:text-surface-200 transition-colors disabled:opacity-30"
                >
                  <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 4v16m8-8H4" /></svg>
                </button>
              </div>
              <div class="text-right">
                <p class="text-xs text-surface-400">{{ getItemPrice(item) }} each</p>
                <p class="font-bold">{{ getItemLineTotal(item) }}</p>
              </div>
            </div>
          </div>
        </div>

        <button @click="cart.clearCart()" class="btn-ghost text-sm text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10">
          Clear Cart
        </button>
      </div>

      <!-- Summary -->
      <div class="mt-6 lg:mt-0">
        <div class="card p-6 sticky top-24">
          <h2 class="font-display text-lg mb-4">Order Summary</h2>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between">
              <span class="text-surface-500">Subtotal ({{ cart.totalItems }} items)</span>
              <span class="font-semibold">{{ formatPrice(cart.subtotal) }}</span>
            </div>
            <div v-if="cart.totalDiscount > 0" class="flex justify-between">
              <span class="text-surface-500">Discounts</span>
              <span class="font-semibold text-green-600">-{{ formatPrice(cart.totalDiscount) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-surface-500">Shipping</span>
              <span class="font-semibold">
                {{ cart.shipping === 0 ? 'Free' : formatPrice(cart.shipping) }}
              </span>
            </div>
            <p v-if="cart.shipping > 0" class="text-xs text-surface-400">
              Free shipping on orders over $50
            </p>
            <div class="flex justify-between text-base font-bold pt-3 border-t border-surface-100 dark:border-surface-800">
              <span>Total</span>
              <span>{{ formatPrice(cart.total) }}</span>
            </div>
          </div>
          <router-link to="/checkout" class="btn-primary w-full mt-6 text-sm">
            Proceed to Checkout
          </router-link>
          <router-link to="/products" class="btn-secondary w-full mt-3 text-sm">
            Continue Shopping
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>
