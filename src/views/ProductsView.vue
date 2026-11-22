<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">Products</span>
        </nav>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Our Products</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          Science-backed probiotic and nutraceutical formulations across 10 specialised health categories.
        </p>
      </div>
    </div>

    <!-- Category Cards -->
    <section class="py-14 bg-slate-100">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest mb-1">Browse By Category</p>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Our Product Categories</h2>
        </div>

        <div class="flex flex-wrap justify-center gap-6 lg:gap-10">
          <router-link
            v-for="(cat, idx) in productCategories"
            :key="cat.key"
            :to="`/products/category/${cat.slug}`"
            class="group relative block w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.75rem)] aspect-[3/2] rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-500"
            :aria-label="`View ${cat.label} products`"
          >
            <!-- Background image (gradient fallback if missing) -->
            <div class="absolute inset-0 bg-gradient-to-br" :class="cat.fallback"></div>
            <img
              v-if="!failedImages[cat.key]"
              :src="cat.image"
              :alt="cat.label"
              loading="lazy"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              @error="failedImages[cat.key] = true"
            />
            <div class="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors duration-300"></div>

            <span class="absolute top-3 left-4 text-white/70 text-sm font-bold tracking-wider">
              {{ String(idx + 1).padStart(2, '0') }}
            </span>
            <div class="relative h-full flex flex-col items-center justify-center text-center px-6">
              <h3 class="text-white text-xl sm:text-2xl font-extrabold uppercase tracking-wide leading-snug drop-shadow-lg">
                {{ cat.label }}
              </h3>
              <p class="mt-1.5 text-white/80 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em]">
                {{ cat.tags.join(' · ') }}
              </p>
              <span
                class="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
              >
                {{ countFor(cat) ? `${countFor(cat)} product${countFor(cat) !== 1 ? 's' : ''}` : 'Coming soon' }}
                <ArrowRight class="w-3.5 h-3.5" />
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Download Product Dossier & Brochure -->
    <section class="py-16 bg-white border-t border-slate-200">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <h3 class="text-2xl font-bold text-slate-900">Need Complete Product Technical Dossiers?</h3>
        <p class="text-slate-600 text-sm max-w-xl mx-auto">
          Download our comprehensive product catalogue including stability profiles, clinical citations, and regulatory certificates.
        </p>
        <div class="pt-2 flex flex-wrap justify-center gap-4">
          <a
            href="/products/DOC-20200213-WA0055. (1).pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow transition hover:-translate-y-0.5 transform"
          >
            <Download class="w-4 h-4" />
            <span>Download Official Product Brochure</span>
          </a>
          <router-link
            to="/contact"
            class="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-6 py-3 rounded-xl transition hover:-translate-y-0.5 transform"
          >
            <span>Request Regulatory Dossier</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'
import { productCategories, findCategory, productInCategory } from '../data/productCategories'
import { ArrowRight, Download } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const failedImages = reactive({})

// Backwards compatibility: /products?category=xyz  ->  /products/category/xyz
watchEffect(() => {
  const cat = findCategory(route.query.category)
  if (cat) router.replace(`/products/category/${cat.slug}`)
})

const countFor = (cat) => {
  const rich = products.filter((p) => p.category === cat.key && p.description && p.benefits)
  return rich.length || products.filter((p) => productInCategory(p, cat)).length
}
</script>
