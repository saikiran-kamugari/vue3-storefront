<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useFormatters } from '@/composables/useFormatters'
import CheckoutForm from '@/components/checkout/CheckoutForm.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import type { CheckoutForm as CheckoutFormType } from '@/types'

const cart = useCartStore()
const router = useRouter()
const { formatPrice } = useFormatters()

const processing = ref(false)

async function handleSubmit(_form: CheckoutFormType) {
  processing.value = true
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500))
  cart.clearCart()
  processing.value = false
  router.push({ name: 'order-success' })
}
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
    <EmptyState
      v-if="cart.items.length === 0"
      icon="cart"
      title="Nothing to checkout"
      message="Add some items to your cart first."
      action-label="Browse Products"
      action-to="/products"
    />

    <template v-else>
      <!-- Breadcrumb -->
      <nav class="flex items-center gap-2 text-sm text-surface-400 mb-6">
        <router-link to="/cart" class="hover:text-surface-600 dark:hover:text-surface-300 transition-colors">Cart</router-link>
        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7" /></svg>
        <span class="text-surface-600 dark:text-surface-300">Checkout</span>
      </nav>

      <h1 class="font-display text-3xl mb-8">Checkout</h1>

      <div class="lg:grid lg:grid-cols-[1fr_360px] gap-8">
        <!-- Form -->
        <div class="card p-6 lg:p-8">
          <CheckoutForm @submit="handleSubmit" />
        </div>

        <!-- Order Summary -->
        <div class="mt-6 lg:mt-0">
          <div class="card p-6 sticky top-24">
            <h2 class="font-display text-lg mb-4">Your Order</h2>
            <ul class="divide-y divide-surface-100 dark:divide-surface-800 mb-4">
              <li v-for="item in cart.items" :key="item.product.id" class="flex gap-3 py-3 first:pt-0 last:pb-0">
                <div class="w-12 h-12 rounded-lg overflow-hidden bg-surface-50 dark:bg-surface-800 flex-shrink-0">
                  <img :src="item.product.thumbnail" :alt="item.product.title" class="w-full h-full object-cover" />
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium line-clamp-1">{{ item.product.title }}</p>
                  <p class="text-xs text-surface-400">Qty: {{ item.quantity }}</p>
                </div>
                <p class="text-sm font-semibold tabular-nums">
                  {{ formatPrice(item.product.price * (1 - item.product.discountPercentage / 100) * item.quantity) }}
                </p>
              </li>
            </ul>
            <div class="space-y-2 text-sm pt-4 border-t border-surface-100 dark:border-surface-800">
              <div class="flex justify-between">
                <span class="text-surface-500">Subtotal</span>
                <span>{{ formatPrice(cart.subtotal) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-surface-500">Shipping</span>
                <span>{{ cart.shipping === 0 ? 'Free' : formatPrice(cart.shipping) }}</span>
              </div>
              <div class="flex justify-between font-bold text-base pt-2 border-t border-surface-100 dark:border-surface-800">
                <span>Total</span>
                <span>{{ formatPrice(cart.total) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Processing overlay -->
      <teleport to="body">
        <transition name="fade">
          <div v-if="processing" class="fixed inset-0 z-50 bg-white/80 dark:bg-surface-950/80 backdrop-blur-sm flex items-center justify-center">
            <div class="text-center animate-fade-in">
              <div class="w-12 h-12 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin mx-auto mb-4" />
              <p class="font-display text-lg">Processing your order...</p>
              <p class="text-sm text-surface-500 mt-1">Please wait a moment</p>
            </div>
          </div>
        </transition>
      </teleport>
    </template>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
