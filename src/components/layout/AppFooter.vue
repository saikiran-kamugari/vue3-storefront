<script setup lang="ts">
</script>

<template>
  <footer class="border-t border-surface-100 dark:border-surface-800 bg-surface-50 dark:bg-surface-950 mt-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Brand -->
        <div class="md:col-span-2">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
              <span class="text-white font-display text-base font-bold">E</span>
            </div>
            <span class="font-display text-lg">Ember</span>
          </div>
          <p class="text-sm text-surface-500 dark:text-surface-400 max-w-sm leading-relaxed">
            Curated goods for everyday living. Quality products, thoughtfully selected for people who appreciate the finer details.
          </p>
        </div>

        <!-- Links -->
        <div>
          <h4 class="font-semibold text-sm uppercase tracking-wider text-surface-400 mb-3">Shop</h4>
          <ul class="space-y-2">
            <li><router-link to="/products" class="text-sm text-surface-600 dark:text-surface-400 hover:text-brand-500 transition-colors">All Products</router-link></li>
            <li><a href="#" class="text-sm text-surface-600 dark:text-surface-400 hover:text-brand-500 transition-colors">New Arrivals</a></li>
            <li><a href="#" class="text-sm text-surface-600 dark:text-surface-400 hover:text-brand-500 transition-colors">Best Sellers</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold text-sm uppercase tracking-wider text-surface-400 mb-3">Support</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-sm text-surface-600 dark:text-surface-400 hover:text-brand-500 transition-colors">Contact</a></li>
            <li><a href="#" class="text-sm text-surface-600 dark:text-surface-400 hover:text-brand-500 transition-colors">Shipping</a></li>
            <li><a href="#" class="text-sm text-surface-600 dark:text-surface-400 hover:text-brand-500 transition-colors">Returns</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-surface-200 dark:border-surface-800 mt-8 pt-8 text-center">
        <p class="text-xs text-surface-400">&copy; {{ new Date().getFullYear() }} Ember. Built with Vue 3 + TypeScript. Demo project.</p>
      </div>
    </div>
  </footer>
</template>
