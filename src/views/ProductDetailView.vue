<template>
  <div v-if="product">
    <!-- Breadcrumb Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <router-link to="/products" class="hover:text-white transition">Products</router-link>
          <span>/</span>
          <span class="text-white">{{ product.name }}</span>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">{{ product.name }}</h1>
          <span class="px-3 py-1 bg-blue-500/20 text-blue-200 text-xs font-bold rounded-full border border-blue-400/30">
            {{ product.category }}
          </span>
        </div>
        <p class="text-blue-200 text-sm mt-1 font-medium">{{ product.genericName }}</p>
      </div>
    </div>

    <!-- Main Detail Section -->
    <section class="py-16 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm">
          <!-- Left: Product Image -->
          <div class="lg:col-span-5 flex flex-col items-center justify-center bg-slate-50 rounded-2xl p-8 border border-slate-100">
            <img
              :src="product.image"
              :alt="product.name"
              class="max-h-96 w-auto object-contain hover:scale-105 transition duration-300"
              @error="(e) => e.target.src = '/newprod/1.png'"
            />
            <div class="mt-6 text-center">
              <span class="text-xs font-semibold px-3 py-1 bg-blue-100 text-primary-700 rounded-full">
                {{ product.badge }}
              </span>
            </div>
          </div>

          <!-- Right: Details, Specs, Indications -->
          <div class="lg:col-span-7 space-y-6">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-primary-600">{{ product.division }}</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">{{ product.name }}</h2>
              <p class="text-sm font-semibold text-slate-500">{{ product.genericName }}</p>
            </div>

            <p class="text-slate-600 text-base leading-relaxed">
              {{ product.summary }}
            </p>

            <!-- Specifications -->
            <div class="border-t border-slate-100 pt-5">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center space-x-2">
                <CheckCircle2 class="w-4 h-4 text-primary-600" />
                <span>Composition & Packaging Specs</span>
              </h3>
              <ul class="space-y-2 text-sm text-slate-700">
                <li v-for="(spec, idx) in product.specs" :key="idx" class="flex items-start space-x-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-primary-600 shrink-0 mt-2"></span>
                  <span>{{ spec }}</span>
                </li>
              </ul>
            </div>

            <!-- Indications -->
            <div v-if="product.indications" class="border-t border-slate-100 pt-5">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center space-x-2">
                <ShieldCheck class="w-4 h-4 text-emerald-600" />
                <span>Key Clinical / Functional Indications</span>
              </h3>
              <ul class="space-y-2 text-sm text-slate-700">
                <li v-for="(ind, idx) in product.indications" :key="idx" class="flex items-start space-x-2">
                  <Check class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{{ ind }}</span>
                </li>
              </ul>
            </div>

            <!-- Directions -->
            <div v-if="product.directions" class="border-t border-slate-100 pt-5">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center space-x-2">
                <Info class="w-4 h-4 text-amber-600" />
                <span>Administration & Storage Guidelines</span>
              </h3>
              <ul class="space-y-2 text-sm text-slate-700">
                <li v-for="(dir, idx) in product.directions" :key="idx" class="flex items-start space-x-2">
                  <span class="w-5 h-5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold flex items-center justify-center shrink-0">
                    {{ idx + 1 }}
                  </span>
                  <span>{{ dir }}</span>
                </li>
              </ul>
            </div>

            <!-- Action Buttons -->
            <div class="border-t border-slate-100 pt-6 flex flex-wrap gap-4">
              <router-link
                to="/contact"
                class="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow transition"
              >
                <span>Inquire About Bulk / Private Label</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
              <a
                href="/products/DOC-20200213-WA0055. (1).pdf"
                target="_blank"
                class="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-5 py-3.5 rounded-xl transition"
              >
                <Download class="w-4 h-4" />
                <span>Download Brochure</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        <div class="mt-16">
          <h3 class="text-2xl font-bold text-slate-900 mb-8">Other Formulations You May Need</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              v-for="rel in relatedProducts"
              :key="rel.id"
              class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm p-6 card-hover flex flex-col justify-between"
            >
              <div>
                <div class="h-44 flex items-center justify-center bg-slate-50 rounded-xl mb-4">
                  <img :src="rel.image" :alt="rel.name" class="max-h-36 w-auto object-contain" />
                </div>
                <h4 class="font-bold text-slate-900 text-lg">{{ rel.name }}</h4>
                <p class="text-xs font-semibold text-primary-600">{{ rel.genericName }}</p>
                <p class="text-slate-600 text-xs mt-2 line-clamp-2">{{ rel.summary }}</p>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <router-link
                  :to="`/products/${rel.slug}`"
                  class="text-xs font-bold text-primary-600 hover:text-primary-700 flex items-center space-x-1"
                >
                  <span>View Details</span>
                  <ArrowRight class="w-3.5 h-3.5" />
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="py-20 text-center bg-slate-50">
    <h2 class="text-2xl font-bold text-slate-800">Product Not Found</h2>
    <p class="text-slate-500 mt-2">The requested formulation could not be located.</p>
    <router-link to="/products" class="mt-4 inline-block px-5 py-2.5 bg-primary-600 text-white font-bold rounded-xl text-sm">
      Return to Catalogue
    </router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '../data/products'
import {
  CheckCircle2,
  ShieldCheck,
  Info,
  Check,
  ArrowRight,
  Download
} from 'lucide-vue-next'

const route = useRoute()

const product = computed(() => {
  const param = route.params.id
  return products.find(p => p.slug === param || p.id === param)
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return products
    .filter(p => p.id !== product.value.id)
    .slice(0, 3)
})
</script>

