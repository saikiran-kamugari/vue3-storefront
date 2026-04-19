<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  images: string[]
  alt: string
}>()

const selectedIndex = ref(0)
const mainImgLoaded = ref(false)

watch(() => props.images, () => {
  selectedIndex.value = 0
  mainImgLoaded.value = false
})

function selectImage(index: number) {
  if (index !== selectedIndex.value) {
    mainImgLoaded.value = false
    selectedIndex.value = index
  }
}

function prev() {
  const newIdx = selectedIndex.value === 0 ? props.images.length - 1 : selectedIndex.value - 1
  selectImage(newIdx)
}

function next() {
  const newIdx = selectedIndex.value === props.images.length - 1 ? 0 : selectedIndex.value + 1
  selectImage(newIdx)
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <!-- Main Image -->
    <div class="relative aspect-square rounded-2xl overflow-hidden bg-surface-50 dark:bg-surface-800 group">
      <div v-if="!mainImgLoaded" class="skeleton absolute inset-0" />
      <img
        :src="images[selectedIndex]"
        :alt="alt"
        class="w-full h-full object-cover transition-opacity duration-300"
        :class="mainImgLoaded ? 'opacity-100' : 'opacity-0'"
        @load="mainImgLoaded = true"
      />
      <!-- Nav arrows -->
      <button
        v-if="images.length > 1"
        @click="prev"
        class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-surface-800/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-surface-700 shadow"
        aria-label="Previous image"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button
        v-if="images.length > 1"
        @click="next"
        class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-surface-800/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-surface-700 shadow"
        aria-label="Next image"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>

    <!-- Thumbnails -->
    <div v-if="images.length > 1" class="flex gap-2 overflow-x-auto pb-1">
      <button
        v-for="(img, i) in images"
        :key="i"
        @click="selectImage(i)"
        class="w-16 h-16 lg:w-20 lg:h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all duration-200"
        :class="i === selectedIndex ? 'border-brand-500 ring-2 ring-brand-400/30' : 'border-transparent opacity-60 hover:opacity-100'"
      >
        <img :src="img" :alt="`${alt} ${i + 1}`" class="w-full h-full object-cover" loading="lazy" />
      </button>
    </div>
  </div>
</template>
