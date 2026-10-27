<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">Products</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Products & Formulations Catalogue</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          Discover our researched array of pharmaceutical drugs, nutraceutical supplements, and biological formulations.
        </p>
      </div>
    </div>

    <!-- Filter & Search Controls -->
    <section class="py-8 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <!-- Category Tabs -->
          <div class="flex flex-wrap gap-2 w-full md:w-auto">
            <button
              v-for="cat in productCategories"
              :key="cat"
              @click="selectedCategory = cat"
              class="px-4 py-2 rounded-xl text-sm font-semibold transition"
              :class="selectedCategory === cat ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
            >
              {{ cat }}
            </button>
          </div>

          <!-- Search Bar -->
          <div class="w-full md:w-72 relative">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search products or strains..."
              class="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
            />
            <Search class="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="py-16 bg-slate-50 min-h-[500px]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div v-if="filteredProducts.length === 0" class="text-center py-20 bg-white rounded-2xl border border-slate-200">
          <p class="text-slate-500 text-base">No formulations found matching your query.</p>
          <button
            @click="selectedCategory = 'All'; searchQuery = ''"
            class="mt-3 px-4 py-2 bg-primary-600 text-white text-xs font-bold rounded-lg"
          >
            Reset Filters
          </button>
        </div>

        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-hover flex flex-col justify-between"
          >
            <div>
              <!-- Image Container -->
              <div class="p-6 bg-slate-100/60 flex items-center justify-center h-60 relative">
                <span class="absolute top-4 left-4 px-2.5 py-1 bg-blue-600 text-white text-xs font-semibold rounded-md shadow-sm">
                  {{ product.category }}
                </span>
                <span class="absolute top-4 right-4 text-xs font-medium text-slate-600 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                  {{ product.badge }}
                </span>
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="max-h-52 w-auto object-contain transition duration-300 hover:scale-105"
                  @error="(e) => e.target.src = '/newprod/1.png'"
                />
              </div>

              <!-- Product Info -->
              <div class="p-6 space-y-3">
                <h3 class="text-xl font-bold text-slate-900">{{ product.name }}</h3>
                <p class="text-xs font-semibold text-primary-600 tracking-wide">{{ product.genericName }}</p>
                <p class="text-slate-600 text-sm leading-relaxed line-clamp-2">
                  {{ product.summary }}
                </p>

                <!-- Spec Bullet Preview -->
                <div class="pt-2 text-xs text-slate-500 space-y-1">
                  <div v-for="(spec, sIdx) in product.specs.slice(0, 2)" :key="sIdx" class="flex items-center space-x-1.5 truncate">
                    <span class="w-1.5 h-1.5 rounded-full bg-primary-600 shrink-0"></span>
                    <span class="truncate">{{ spec }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Card Footer -->
            <div class="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
              <router-link
                :to="`/products/${product.slug}`"
                class="inline-flex items-center space-x-1.5 text-primary-600 hover:text-primary-700 font-bold text-sm"
              >
                <span>Full Pack Details</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
              <router-link
                to="/contact"
                class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-primary-600 transition"
              >
                Inquire
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Download Product Dossier & Brochure -->
    <section class="py-16 bg-white border-t border-slate-200">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <h3 class="text-2xl font-bold text-slate-900">
          Need Complete Product Technical Dossiers?
        </h3>
        <p class="text-slate-600 text-sm max-w-xl mx-auto">
          Download our comprehensive product catalogue including stability profiles, clinical citations, and regulatory certificates.
        </p>
        <div class="pt-2 flex flex-wrap justify-center gap-4">
          <a
            href="/products/DOC-20200213-WA0055. (1).pdf"
            target="_blank"
            class="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow transition"
          >
            <Download class="w-4 h-4" />
            <span>Download Official Product Brochure</span>
          </a>
          <router-link
            to="/contact"
            class="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-6 py-3 rounded-xl transition"
          >
            <span>Request Regulatory Dossier</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { products, productCategories } from '../data/products'
import { Search, ArrowRight, Download } from 'lucide-vue-next'

const route = useRoute()
const selectedCategory = ref('All')
const searchQuery = ref('')

onMounted(() => {
  if (route.query.category) {
    selectedCategory.value = route.query.category
  }
})

const filteredProducts = computed(() => {
  return products.filter(p => {
    const matchesCategory = selectedCategory.value === 'All' || p.category === selectedCategory.value || p.division === selectedCategory.value
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.genericName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.summary.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesSearch
  })
})
</script>

