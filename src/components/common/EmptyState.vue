<script setup lang="ts">
defineProps<{
  title?: string
  message?: string
  icon?: 'cart' | 'search' | 'box'
  actionLabel?: string
  actionTo?: string
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
    <div class="w-16 h-16 rounded-2xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center mb-4">
      <!-- Cart icon -->
      <svg v-if="icon === 'cart'" class="w-8 h-8 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
      <!-- Search icon -->
      <svg v-else-if="icon === 'search'" class="w-8 h-8 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
      </svg>
      <!-- Box icon -->
      <svg v-else class="w-8 h-8 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    </div>
    <h3 class="font-display text-lg mb-1">{{ title || 'Nothing here' }}</h3>
    <p class="text-sm text-surface-500 dark:text-surface-400 max-w-sm mb-6">
      {{ message || 'Check back later or try something different.' }}
    </p>
    <router-link v-if="actionLabel && actionTo" :to="actionTo" class="btn-primary text-sm">
      {{ actionLabel }}
    </router-link>
  </div>
</template>
