<script setup lang="ts">
defineProps<{
  count?: number
}>()
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    <div v-for="i in (count ?? 8)" :key="i" class="card overflow-hidden">
      <div class="skeleton aspect-square w-full" />
      <div class="p-4 space-y-3">
        <div class="skeleton h-3 w-16 rounded" />
        <div class="skeleton h-5 w-3/4 rounded" />
        <div class="skeleton h-3 w-full rounded" />
        <div class="flex justify-between items-center pt-2">
          <div class="skeleton h-6 w-20 rounded" />
          <div class="skeleton h-9 w-9 rounded-lg" />
        </div>
      </div>
    </div>
  </div>
</template>
