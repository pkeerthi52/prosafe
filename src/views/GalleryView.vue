<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">Gallery</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Plant & Equipment Gallery</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          A visual walkthrough of our biotechnology fermentation equipment, aseptic Blow-Fill-Seal machines, and analytical labs.
        </p>
      </div>
    </div>

    <!-- Category Filter -->
    <section class="py-8 bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-2">
        <button
          v-for="cat in galleryCategories"
          :key="cat"
          @click="selectedCategory = cat"
          class="px-5 py-2.5 rounded-xl font-bold text-sm transition"
          :class="selectedCategory === cat ? 'bg-primary-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
        >
          {{ cat }}
        </button>
      </div>
    </section>

    <!-- Gallery Grid -->
    <section class="py-16 bg-slate-50 min-h-[500px]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="item in filteredGallery"
            :key="item.id"
            class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-hover cursor-pointer group"
            @click="activeLightbox = item"
          >
            <div class="relative h-60 overflow-hidden bg-slate-900">
              <img
                :src="item.image"
                :alt="item.title"
                class="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                <span class="text-white text-xs font-semibold flex items-center space-x-1">
                  <Maximize2 class="w-3.5 h-3.5" />
                  <span>Click to Enlarge</span>
                </span>
              </div>
              <span class="absolute top-3 left-3 px-2 py-0.5 bg-primary-600/90 text-white text-[11px] font-bold rounded-md">
                {{ item.category }}
              </span>
            </div>

            <div class="p-4 space-y-1">
              <h3 class="font-bold text-slate-900 text-sm leading-snug group-hover:text-primary-600 transition">
                {{ item.title }}
              </h3>
              <p class="text-slate-500 text-xs line-clamp-2">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div
      v-if="activeLightbox"
      class="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
      @click="activeLightbox = null"
    >
      <div
        class="bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl relative"
        @click.stop
      >
        <button
          @click="activeLightbox = null"
          class="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center transition"
          aria-label="Close Preview"
        >
          <X class="w-5 h-5" />
        </button>

        <div class="bg-slate-950 flex items-center justify-center max-h-[70vh]">
          <img
            :src="activeLightbox.image"
            :alt="activeLightbox.title"
            class="max-h-[70vh] w-auto object-contain"
          />
        </div>

        <div class="p-6 bg-white space-y-2">
          <span class="text-xs font-bold text-primary-600 uppercase tracking-wider">
            {{ activeLightbox.category }}
          </span>
          <h3 class="text-xl font-bold text-slate-900">{{ activeLightbox.title }}</h3>
          <p class="text-slate-600 text-sm leading-relaxed">
            {{ activeLightbox.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { galleryItems, galleryCategories } from '../data/gallery'
import { Maximize2, X } from 'lucide-vue-next'

const selectedCategory = ref('All')
const activeLightbox = ref(null)

const filteredGallery = computed(() => {
  if (selectedCategory.value === 'All') return galleryItems
  return galleryItems.filter(g => g.category === selectedCategory.value)
})
</script>

