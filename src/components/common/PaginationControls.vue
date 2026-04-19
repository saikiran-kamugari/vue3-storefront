<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  currentPage: number
  totalPages: number
}>()

const emit = defineEmits<{
  'page-change': [page: number]
}>()

const visiblePages = computed(() => {
  const pages: (number | '...')[] = []
  const total = props.totalPages
  const current = props.currentPage

  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    pages.push(1)
    if (current > 3) pages.push('...')
    const start = Math.max(2, current - 1)
    const end = Math.min(total - 1, current + 1)
    for (let i = start; i <= end; i++) pages.push(i)
    if (current < total - 2) pages.push('...')
    pages.push(total)
  }

  return pages
})
</script>

<template>
  <nav v-if="totalPages > 1" class="flex items-center justify-center gap-1 mt-8">
    <button
      @click="emit('page-change', currentPage - 1)"
      :disabled="currentPage <= 1"
      class="btn-ghost p-2 disabled:opacity-30"
      aria-label="Previous page"
    >
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <template v-for="(page, i) in visiblePages" :key="i">
      <span v-if="page === '...'" class="px-2 text-surface-400 text-sm">...</span>
      <button
        v-else
        @click="emit('page-change', page)"
        class="w-9 h-9 rounded-lg text-sm font-medium transition-all"
        :class="page === currentPage
          ? 'bg-brand-500 text-white shadow-sm'
          : 'hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400'"
      >
        {{ page }}
      </button>
    </template>

    <button
      @click="emit('page-change', currentPage + 1)"
      :disabled="currentPage >= totalPages"
      class="btn-ghost p-2 disabled:opacity-30"
      aria-label="Next page"
    >
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </nav>
</template>
