<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useThemeStore } from '@/stores/theme'
import { useProductStore } from '@/stores/products'

const cart = useCartStore()
const theme = useThemeStore()
const productStore = useProductStore()
const router = useRouter()

const mobileMenuOpen = ref(false)
const searchInput = ref('')

function handleSearch() {
  const q = searchInput.value.trim()
  if (q) {
    productStore.setSearch(q)
    router.push({ name: 'products' })
    mobileMenuOpen.value = false
  }
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-white/80 dark:bg-surface-950/80 backdrop-blur-xl border-b border-surface-100 dark:border-surface-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-18">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2 group">
          <div class="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center transition-transform group-hover:rotate-6">
            <span class="text-white font-display text-lg font-bold">E</span>
          </div>
          <span class="font-display text-xl tracking-tight hidden sm:block">Ember</span>
        </router-link>

        <!-- Desktop Nav -->
        <nav class="hidden lg:flex items-center gap-1">
          <router-link to="/" class="btn-ghost text-sm">Home</router-link>
          <router-link to="/products" class="btn-ghost text-sm">Shop</router-link>
        </nav>

        <!-- Search Bar (Desktop) -->
        <div class="hidden md:flex items-center flex-1 max-w-md mx-8">
          <form @submit.prevent="handleSearch" class="relative w-full">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
            <input
              v-model="searchInput"
              type="text"
              placeholder="Search products..."
              class="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-400/50 focus:border-brand-400 transition-all"
            />
          </form>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-1">
          <!-- Theme Toggle -->
          <button @click="theme.toggleTheme()" class="btn-ghost p-2.5" aria-label="Toggle theme">
            <svg v-if="theme.isDark" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>

          <!-- Cart Button -->
          <button @click="cart.toggleCart()" class="btn-ghost p-2.5 relative" aria-label="Open cart">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span
              v-if="cart.totalItems > 0"
              class="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-subtle"
            >
              {{ cart.totalItems > 99 ? '99+' : cart.totalItems }}
            </span>
          </button>

          <!-- Mobile Menu Toggle -->
          <button @click="mobileMenuOpen = !mobileMenuOpen" class="btn-ghost p-2.5 lg:hidden" aria-label="Menu">
            <svg v-if="!mobileMenuOpen" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-down">
      <div v-if="mobileMenuOpen" class="lg:hidden border-t border-surface-100 dark:border-surface-800 bg-white dark:bg-surface-950">
        <div class="px-4 py-4 space-y-3">
          <form @submit.prevent="handleSearch" class="relative">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
            <input
              v-model="searchInput"
              type="text"
              placeholder="Search products..."
              class="input-field pl-10 text-sm"
            />
          </form>
          <router-link to="/" class="block px-3 py-2 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-900 font-medium" @click="mobileMenuOpen = false">Home</router-link>
          <router-link to="/products" class="block px-3 py-2 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-900 font-medium" @click="mobileMenuOpen = false">Shop</router-link>
          <router-link to="/cart" class="block px-3 py-2 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-900 font-medium" @click="mobileMenuOpen = false">
            Cart ({{ cart.totalItems }})
          </router-link>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
