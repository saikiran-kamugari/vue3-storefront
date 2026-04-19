<script setup lang="ts">
const orderNumber = `EMB-${Date.now().toString(36).toUpperCase()}`
</script>

<template>
  <div class="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center animate-fade-in">
    <div class="w-20 h-20 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-6">
      <svg class="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <h1 class="font-display text-3xl mb-2">Order Confirmed!</h1>
    <p class="text-surface-500 dark:text-surface-400 mb-2">
      Thank you for your purchase. Your order has been placed successfully.
    </p>
    <p class="text-sm font-mono text-surface-400 mb-8">
      Order #{{ orderNumber }}
    </p>
    <div class="flex flex-col sm:flex-row gap-3 justify-center">
      <router-link to="/products" class="btn-primary">Continue Shopping</router-link>
      <router-link to="/" class="btn-secondary">Back to Home</router-link>
    </div>
  </div>
</template>
