<script setup lang="ts">
import { useCartStore } from '@/stores/cart'
import { useFormatters } from '@/composables/useFormatters'

const cart = useCartStore()
const { formatPrice, formatDiscount } = useFormatters()

function getItemPrice(item: typeof cart.items[0]) {
  return item.product.discountPercentage > 5
    ? formatDiscount(item.product.price, item.product.discountPercentage)
    : formatPrice(item.product.price)
}
</script>

<template>
  <teleport to="body">
    <!-- Backdrop -->
    <transition name="fade">
      <div
        v-if="cart.isCartOpen"
        class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
        @click="cart.closeCart()"
      />
    </transition>

    <!-- Drawer -->
    <transition name="drawer">
      <div
        v-if="cart.isCartOpen"
        class="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-surface-900 shadow-2xl flex flex-col"
      >
        <!-- Header -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-surface-100 dark:border-surface-800">
          <h2 class="font-display text-lg">Cart <span class="text-surface-400 font-body text-sm">({{ cart.totalItems }})</span></h2>
          <button @click="cart.closeCart()" class="btn-ghost p-2" aria-label="Close cart">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Items -->
        <div class="flex-1 overflow-y-auto">
          <div v-if="cart.items.length === 0" class="flex flex-col items-center justify-center h-full text-center px-6">
            <svg class="w-12 h-12 text-surface-300 dark:text-surface-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <p class="text-surface-500 dark:text-surface-400 text-sm">Your cart is empty</p>
            <button @click="cart.closeCart()" class="btn-primary text-sm mt-4">Continue Shopping</button>
          </div>

          <ul v-else class="divide-y divide-surface-100 dark:divide-surface-800">
            <li
              v-for="item in cart.items"
              :key="item.product.id"
              class="px-6 py-4 flex gap-4 animate-fade-in"
            >
              <router-link :to="`/product/${item.product.id}`" @click="cart.closeCart()" class="w-20 h-20 rounded-xl overflow-hidden bg-surface-50 dark:bg-surface-800 flex-shrink-0">
                <img :src="item.product.thumbnail" :alt="item.product.title" class="w-full h-full object-cover" />
              </router-link>
              <div class="flex-1 min-w-0">
                <router-link :to="`/product/${item.product.id}`" @click="cart.closeCart()" class="text-sm font-semibold leading-snug line-clamp-2 hover:text-brand-500 transition-colors">
                  {{ item.product.title }}
                </router-link>
                <p class="text-sm font-bold mt-1">{{ getItemPrice(item) }}</p>
                <div class="flex items-center gap-3 mt-2">
                  <div class="flex items-center rounded-lg border border-surface-200 dark:border-surface-700">
                    <button
                      @click="cart.updateQuantity(item.product.id, item.quantity - 1)"
                      class="w-7 h-7 flex items-center justify-center text-surface-500 hover:text-surface-800 dark:hover:text-surface-200 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 12H4" /></svg>
                    </button>
                    <span class="w-8 text-center text-sm font-medium tabular-nums">{{ item.quantity }}</span>
                    <button
                      @click="cart.updateQuantity(item.product.id, item.quantity + 1)"
                      :disabled="item.quantity >= item.product.stock"
                      class="w-7 h-7 flex items-center justify-center text-surface-500 hover:text-surface-800 dark:hover:text-surface-200 transition-colors disabled:opacity-30"
                      aria-label="Increase quantity"
                    >
                      <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 4v16m8-8H4" /></svg>
                    </button>
                  </div>
                  <button
                    @click="cart.removeFromCart(item.product.id)"
                    class="text-surface-400 hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <!-- Footer -->
        <div v-if="cart.items.length > 0" class="border-t border-surface-100 dark:border-surface-800 px-6 py-4 space-y-3">
          <div class="flex justify-between text-sm">
            <span class="text-surface-500">Subtotal</span>
            <span class="font-semibold">{{ formatPrice(cart.subtotal) }}</span>
          </div>
          <div v-if="cart.totalDiscount > 0" class="flex justify-between text-sm">
            <span class="text-surface-500">Discount</span>
            <span class="font-semibold text-green-600">-{{ formatPrice(cart.totalDiscount) }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-surface-500">Shipping</span>
            <span class="font-semibold">{{ cart.shipping === 0 ? 'Free' : formatPrice(cart.shipping) }}</span>
          </div>
          <div class="flex justify-between text-base font-bold pt-2 border-t border-surface-100 dark:border-surface-800">
            <span>Total</span>
            <span>{{ formatPrice(cart.total) }}</span>
          </div>
          <router-link to="/checkout" @click="cart.closeCart()" class="btn-primary w-full text-sm">
            Checkout
          </router-link>
          <router-link to="/cart" @click="cart.closeCart()" class="btn-secondary w-full text-sm">
            View Cart
          </router-link>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.drawer-enter-active, .drawer-leave-active { transition: transform 0.3s cubic-bezier(0.16,1,0.3,1); }
.drawer-enter-from, .drawer-leave-to { transform: translateX(100%); }
</style>
