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
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Products &amp; Formulations Catalogue</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          Discover our researched array of pharmaceutical drugs, nutraceutical supplements, and biological formulations.
        </p>
      </div>
    </div>

    <!-- Category Image Cards -->
    <section class="py-12 bg-white border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest mb-1">Browse By Division</p>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Our Product Categories</h2>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          <!-- All Products button -->
          <button
            @click="selectedCategory = 'All'"
            class="group relative rounded-2xl overflow-hidden border-2 transition-all duration-300 cursor-pointer focus:outline-none"
            :class="selectedCategory === 'All'
              ? 'border-primary-600 shadow-lg shadow-blue-200 scale-[1.03]'
              : 'border-slate-200 hover:border-primary-400 hover:shadow-md hover:-translate-y-1'"
          >
            <div class="h-28 bg-gradient-to-br from-slate-800 to-blue-900 flex flex-col items-center justify-center p-3">
              <div class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-2">
                <Layers class="w-5 h-5 text-white" />
              </div>
              <span class="text-white text-xs font-bold text-center leading-tight">All Products</span>
            </div>
            <div
              v-if="selectedCategory === 'All'"
              class="absolute inset-0 ring-2 ring-inset ring-primary-600 rounded-2xl pointer-events-none"
            ></div>
          </button>

          <!-- Category image cards -->
          <button
            v-for="cat in productCategories.filter(c => c.key !== 'All')"
            :key="cat.key"
            @click="selectedCategory = cat.key"
            class="group relative rounded-2xl overflow-hidden border-2 transition-all duration-300 cursor-pointer focus:outline-none"
            :class="selectedCategory === cat.key
              ? 'border-primary-600 shadow-lg shadow-blue-200 scale-[1.03]'
              : 'border-slate-200 hover:border-primary-400 hover:shadow-md hover:-translate-y-1'"
          >
            <div class="h-28 relative overflow-hidden">
              <img
                :src="cat.image"
                :alt="cat.label"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                @error="(e) => e.target.parentElement.classList.add('bg-gradient-to-br', 'from-slate-700', 'to-blue-900')"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent"></div>
              <div class="absolute bottom-0 left-0 right-0 p-2">
                <span class="text-white text-xs font-bold leading-tight line-clamp-2 text-center block drop-shadow">
                  {{ cat.label }}
                </span>
              </div>
            </div>
            <div
              v-if="selectedCategory === cat.key"
              class="absolute inset-0 ring-2 ring-inset ring-primary-600 rounded-2xl pointer-events-none"
            ></div>
          </button>
        </div>

        <!-- Active category description -->
        <div v-if="activeCategoryObj" class="mt-4 text-center animate-fade-in">
          <p class="text-slate-500 text-sm">{{ activeCategoryObj.description }}</p>
        </div>
      </div>
    </section>

    <!-- Search Controls -->
    <section class="py-5 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-slate-600 text-sm font-medium">
            Showing <span class="font-bold text-primary-600">{{ filteredProducts.length }}</span>
            formulation{{ filteredProducts.length !== 1 ? 's' : '' }}
            <span v-if="selectedCategory !== 'All'"> in <em>{{ selectedCategory }}</em></span>
          </p>

          <div class="w-full sm:w-72 relative">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search products or strains..."
              class="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm bg-white"
            />
            <Search class="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="py-16 bg-slate-50 min-h-[500px]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          v-if="filteredProducts.length === 0"
          class="text-center py-20 bg-white rounded-2xl border border-slate-200"
        >
          <p class="text-slate-500 text-base">No formulations found matching your query.</p>
          <button
            @click="selectedCategory = 'All'; searchQuery = ''"
            class="mt-3 px-4 py-2 bg-primary-600 text-white text-xs font-bold rounded-lg"
          >
            Reset Filters
          </button>
        </div>

        <div v-for="(items, cat) in groupedProducts" :key="cat" class="mb-12">
          <h2 class="text-2xl font-bold text-slate-900 mb-4" v-reveal="'fade-up'">
            {{ cat }}
          </h2>

          <TransitionGroup
            name="card-list"
            tag="div"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <div
              v-for="product in items"
              :key="product.id"
              class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-hover flex flex-col justify-between group"
              v-reveal="'fade-up'"
            >
              <div>
                <!-- Image Container -->
                <div class="p-6 bg-slate-100/60 flex items-center justify-center h-60 relative overflow-hidden">
                  <span class="absolute top-4 left-4 px-2.5 py-1 bg-blue-600 text-white text-xs font-semibold rounded-md shadow-sm z-10">
                    {{ product.category }}
                  </span>
                  <span class="absolute top-4 right-4 text-xs font-medium text-slate-600 bg-white px-2 py-0.5 rounded-full border border-slate-200 z-10">
                    {{ product.badge }}
                  </span>
                  <img
                    :src="product.image"
                    :alt="product.name"
                    class="max-h-52 w-auto object-contain transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-xl"
                    @error="(e) => e.target.src = '/newprod/1.png'"
                  />
                </div>

                <!-- Product Info -->
                <div class="p-6 space-y-3">
                  <h3 class="text-xl font-bold text-slate-900 group-hover:text-primary-700 transition-colors duration-200">
                    {{ product.name }}
                  </h3>
                  <p class="text-xs font-semibold text-primary-600 tracking-wide">
                    {{ product.genericName }}
                  </p>
                  <p class="text-slate-600 text-sm leading-relaxed line-clamp-2">
                    {{ product.summary }}
                  </p>

                  <!-- Spec Bullet Preview -->
                  <div class="pt-2 text-xs text-slate-500 space-y-1">
                    <div
                      v-for="(spec, sIdx) in product.specs.slice(0, 2)"
                      :key="sIdx"
                      class="flex items-center space-x-1.5 truncate"
                    >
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
                  class="inline-flex items-center space-x-1.5 text-primary-600 hover:text-primary-700 font-bold text-sm group/link"
                >
                  <span>Full Pack Details</span>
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
          </TransitionGroup>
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
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '../data/products'
import { productCategories } from '../data/productCategories'
import { groupProducts } from '../utils/groupProducts.js'
import { solutionAreas } from '../data/solutionAreas.js'
import { Search, ArrowRight, Download, Layers } from 'lucide-vue-next'

const route = useRoute()
const selectedCategory = ref('All')
const searchQuery = ref('')

onMounted(() => {
  if (route.query.category) {
    selectedCategory.value = route.query.category
  }
})

const activeCategoryObj = computed(() => {
  if (selectedCategory.value === 'All') return null
  return productCategories.find(category => category.key === selectedCategory.value) || null
})

const filteredProducts = computed(() => {
  const query = searchQuery.value.toLowerCase()

  return products.filter(product => {
    const matchesCategory =
      selectedCategory.value === 'All' ||
      product.category === selectedCategory.value ||
      product.division === selectedCategory.value

    const matchesSearch =
      (product.name || '').toLowerCase().includes(query) ||
      (product.genericName || '').toLowerCase().includes(query) ||
      (product.summary || '').toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })
})

const groupedProducts = computed(() => groupProducts(filteredProducts.value))
</script>

<style scoped>
/* TransitionGroup animations */
.card-list-enter-active,
.card-list-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.card-list-enter-from {
  opacity: 0;
  transform: translateY(24px) scale(0.97);
}

.card-list-leave-to {
  opacity: 0;
  transform: translateY(-12px) scale(0.97);
}

.card-list-move {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Fade in for description */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.35s ease both;
}
</style>
