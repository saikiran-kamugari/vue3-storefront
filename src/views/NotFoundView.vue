<script setup lang="ts">
</script>

<template>
  <div class="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center animate-fade-in">
    <p class="text-8xl font-display text-brand-500 mb-4">404</p>
    <h1 class="font-display text-2xl mb-2">Page Not Found</h1>
    <p class="text-surface-500 dark:text-surface-400 mb-8">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <div class="flex flex-col sm:flex-row gap-3 justify-center">
      <router-link to="/" class="btn-primary">Go Home</router-link>
      <router-link to="/products" class="btn-secondary">Browse Products</router-link>
    </div>
  </div>
</template>
