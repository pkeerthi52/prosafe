<template>
  <div class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-hover flex flex-col justify-between group">
    <div>
      <!-- Image -->
      <div class="p-6 bg-slate-100/60 flex items-center justify-center h-60 relative overflow-hidden">
        <span
          v-if="product.badge"
          class="absolute top-4 right-4 text-xs font-medium text-slate-600 bg-white px-2 py-0.5 rounded-full border border-slate-200 z-10"
        >
          {{ product.badge }}
        </span>
        <img
          :src="product.image"
          :alt="product.name"
          loading="lazy"
          class="max-h-52 w-auto object-contain transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-xl"
          @error="onImgError"
        />
      </div>

      <!-- Info -->
      <div class="p-6 space-y-3">
        <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">{{ product.category }}</p>
        <h3 class="text-xl font-bold text-slate-900 group-hover:text-primary-700 transition-colors duration-200">
          {{ product.name }}
        </h3>
        <p class="text-xs font-semibold text-primary-600 tracking-wide">{{ product.genericName }}</p>
        <p class="text-slate-600 text-sm leading-relaxed line-clamp-2">{{ product.summary }}</p>

        <div class="pt-2 text-xs text-slate-500 space-y-1">
          <div
            v-for="(spec, i) in (product.specs || []).slice(0, 2)"
            :key="i"
            class="flex items-center space-x-1.5 truncate"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-primary-600 shrink-0"></span>
            <span class="truncate">{{ spec }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
      <router-link
        :to="`/products/${product.slug}`"
        class="inline-flex items-center space-x-1.5 text-primary-600 hover:text-primary-700 font-bold text-sm group/link"
      >
        <span>View Details</span>
        <ArrowRight class="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
      </router-link>
      <router-link
        to="/contact"
        class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-primary-600 transition"
      >
        Inquire
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'

defineProps({
  product: { type: Object, required: true }
})

// Swap to a placeholder once (avoids an infinite error loop if the placeholder is missing too)
function onImgError(e) {
  if (e.target.dataset.fallback) return
  e.target.dataset.fallback = '1'
  e.target.src = '/newprod/1.png'
}
</script>

