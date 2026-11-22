<template>
  <div v-if="category">
    <!-- ================= HERO ================= -->
    <section class="relative overflow-hidden text-white">
      <img
        :src="category.image"
        :alt="category.label"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-primary-900/80 to-slate-900/40"></div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <nav class="flex flex-wrap items-center gap-2 text-xs text-blue-200 font-semibold mb-4 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <router-link to="/products" class="hover:text-white transition">Products</router-link>
          <span>/</span>
          <span class="text-white">{{ category.label }}</span>
        </nav>

        <p v-if="content" class="text-emerald-300 text-sm font-bold uppercase tracking-[0.2em] mb-2">
          {{ content.eyebrow }}
        </p>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
          {{ content?.title || category.label }}
        </h1>
        <p class="mt-4 text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
          {{ category.description }}
        </p>

        <div class="mt-6 flex flex-wrap items-center gap-3">
          <span
            v-for="tag in category.tags"
            :key="tag"
            class="px-3 py-1 rounded-full text-xs font-semibold bg-white/15 backdrop-blur-sm border border-white/20"
          >{{ tag }}</span>
          <span v-if="displayedCount" class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/90">
            {{ displayedCount }} Product{{ displayedCount !== 1 ? 's' : '' }}
          </span>
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          <a
            v-if="items.length"
            href="#range"
            class="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-6 py-3 rounded-xl shadow hover:-translate-y-0.5 transition"
            @click.prevent="scrollTo('range')"
          >
            Explore the Range <ArrowDown class="w-4 h-4" />
          </a>
          <router-link
            to="/contact"
            class="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 font-bold px-6 py-3 rounded-xl transition"
          >
            Enquire Now
          </router-link>
        </div>
      </div>
    </section>

    <!-- ================= INTRO ================= -->
    <section v-if="content" class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-12 items-start">
        <div class="lg:col-span-3 space-y-5">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest">Understanding the Microbiome</p>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">{{ content.introHeading }}</h2>
          <p
            v-for="(para, i) in content.intro"
            :key="i"
            class="text-slate-600 leading-relaxed"
            :class="i === 0 ? 'text-lg text-slate-700' : 'text-base'"
          >{{ para }}</p>
        </div>

        <div class="lg:col-span-2 grid grid-cols-2 gap-4">
          <div
            v-for="h in content.highlights"
            :key="h.title"
            class="rounded-2xl p-5 bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <div class="w-11 h-11 rounded-xl bg-primary-600 text-white flex items-center justify-center mb-3 shadow">
              <component :is="icons[h.icon] || Sparkles" class="w-5 h-5" />
            </div>
            <h3 class="font-bold text-slate-900">{{ h.title }}</h3>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">{{ h.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= QUICK NAV ================= -->
    <div
      v-if="richItems.length"
      class="sticky top-20 z-30 bg-white/95 backdrop-blur border-y border-slate-200"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
          <span class="shrink-0 text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">Jump to</span>
          <a
            v-for="p in richItems"
            :key="p.id"
            :href="`#${p.id}`"
            class="shrink-0 px-3.5 py-1.5 rounded-full text-sm font-semibold transition whitespace-nowrap"
            :class="activeId === p.id
              ? 'bg-primary-600 text-white shadow'
              : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-primary-600'"
            @click.prevent="scrollTo(p.id)"
          >{{ p.name }}</a>
        </div>
      </div>
    </div>

    <!-- ================= PRODUCT RANGE ================= -->
    <section id="range" class="py-16 sm:py-20 bg-slate-50 scroll-mt-36">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest mb-1">Our Range</p>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900">{{ category.label }} Products</h2>
        </div>

        <!-- Rich product feature blocks -->
        <div class="space-y-10">
          <article
            v-for="(p, idx) in richItems"
            :id="p.id"
            :key="p.id"
            :ref="(el) => setSectionRef(p.id, el)"
            class="scroll-mt-40 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid lg:grid-cols-2"
          >
            <!-- Image -->
            <div
              class="relative bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center p-8 sm:p-12 min-h-[300px]"
              :class="idx % 2 === 1 ? 'lg:order-2' : ''"
            >
              <span class="absolute top-5 left-5 text-6xl font-black text-slate-200/80 select-none leading-none">
                {{ String(idx + 1).padStart(2, '0') }}
              </span>
              <span
                v-if="p.form"
                class="absolute top-5 right-5 px-3 py-1 text-xs font-bold rounded-full bg-primary-600 text-white shadow"
              >{{ p.form }}</span>
              <img
                :src="p.image"
                :alt="`${p.name} – ${p.genericName}`"
                loading="lazy"
                class="relative max-h-80 w-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
              />
            </div>

            <!-- Details -->
            <div class="p-7 sm:p-10 flex flex-col">
              <p class="text-emerald-600 text-xs font-bold uppercase tracking-widest">{{ p.tagline }}</p>
              <h3 class="text-3xl font-extrabold text-slate-900 mt-1">{{ p.name }}</h3>
              <p class="text-sm font-semibold text-primary-600 mt-1">{{ p.genericName }}</p>

              <p class="text-slate-600 text-sm leading-relaxed mt-4">{{ p.description }}</p>

              <!-- Benefits -->
              <div class="mt-6">
                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Key Benefits</h4>
                <ul class="grid sm:grid-cols-2 gap-x-5 gap-y-2.5">
                  <li v-for="(b, i) in p.benefits" :key="i" class="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{{ b }}</span>
                  </li>
                </ul>
              </div>

              <!-- Ingredients + Dosage -->
              <div class="mt-6 grid sm:grid-cols-2 gap-4">
                <div class="rounded-2xl bg-blue-50/70 border border-blue-100 p-4">
                  <div class="flex items-center gap-2 mb-2">
                    <FlaskConical class="w-4 h-4 text-primary-600" />
                    <h4 class="text-xs font-bold uppercase tracking-wider text-primary-700">Active Ingredients</h4>
                  </div>
                  <p class="text-[11px] text-slate-500 mb-1.5">{{ p.ingredientsLabel }}:</p>
                  <ul class="space-y-1">
                    <li v-for="(ing, i) in p.ingredients" :key="i" class="text-sm text-slate-800 font-medium">{{ ing }}</li>
                  </ul>
                </div>
                <div class="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-4">
                  <div class="flex items-center gap-2 mb-2">
                    <Clock class="w-4 h-4 text-emerald-600" />
                    <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-700">Dosage</h4>
                  </div>
                  <ul class="space-y-1">
                    <li v-for="(d, i) in p.dosage" :key="i" class="text-sm text-slate-800 font-medium">{{ d }}</li>
                  </ul>
                </div>
              </div>

              <div class="mt-7 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
                <router-link
                  :to="`/products/${p.slug}`"
                  class="inline-flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition"
                >
                  View Details <ArrowRight class="w-4 h-4" />
                </router-link>
                <router-link
                  to="/contact"
                  class="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold px-5 py-2.5 rounded-xl transition"
                >
                  Enquire
                </router-link>
              </div>
            </div>
          </article>
        </div>

        <!-- Other products in this category (no rich content) -->
        <div v-if="basicItems.length" :class="richItems.length ? 'mt-20' : ''">
          <h3 v-if="richItems.length" class="text-2xl font-bold text-slate-900 mb-6">
            More {{ category.label }} Products
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard v-for="p in basicItems" :key="p.id" :product="p" />
          </div>
        </div>

        <!-- Empty -->
        <div v-if="!items.length" class="text-center py-20 bg-white rounded-2xl border border-slate-200">
          <PackageSearch class="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p class="text-slate-700 text-lg font-bold">Products coming soon</p>
          <p class="text-slate-500 text-sm mt-1 max-w-md mx-auto">
            We're updating our {{ category.label }} range. Contact us for the latest product list and specifications.
          </p>
          <router-link
            to="/contact"
            class="inline-block mt-4 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold rounded-lg transition"
          >Enquire Now</router-link>
        </div>
      </div>
    </section>

    <!-- ================= SIGNS ================= -->
    <section v-if="content?.signs" class="py-16 bg-gradient-to-br from-primary-900 via-slate-900 to-primary-900 text-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-extrabold">{{ content.signsHeading }}</h2>
        <p class="text-slate-300 text-sm mt-3 max-w-2xl mx-auto leading-relaxed">{{ content.signsIntro }}</p>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <span
            v-for="s in content.signs"
            :key="s"
            class="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm font-semibold"
          >{{ s }}</span>
        </div>
      </div>
    </section>

    <!-- ================= FAQ ================= -->
    <section v-if="content?.faqs" class="py-16 sm:py-20 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest mb-1">FAQs</p>
          <h2 class="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        </div>
        <div class="space-y-3">
          <div
            v-for="(f, i) in content.faqs"
            :key="i"
            class="rounded-2xl border transition"
            :class="openFaq === i ? 'border-primary-200 bg-blue-50/40 shadow-sm' : 'border-slate-200 bg-white'"
          >
            <button
              class="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
              :aria-expanded="openFaq === i"
              @click="openFaq = openFaq === i ? null : i"
            >
              <span class="font-bold text-slate-900">{{ f.q }}</span>
              <ChevronDown
                class="w-5 h-5 text-primary-600 shrink-0 transition-transform duration-300"
                :class="openFaq === i ? 'rotate-180' : ''"
              />
            </button>
            <div v-show="openFaq === i" class="px-6 pb-6 space-y-3">
              <p v-for="(a, j) in f.a" :key="j" class="text-sm text-slate-600 leading-relaxed">{{ a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= OTHER CATEGORIES ================= -->
    <section class="py-14 bg-slate-50 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-xl font-bold text-slate-900 mb-5 text-center">Explore Other Categories</h2>
        <div class="flex flex-wrap justify-center gap-2">
          <router-link
            v-for="c in otherCategories"
            :key="c.key"
            :to="`/products/category/${c.slug}`"
            class="px-4 py-2 rounded-full text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:border-primary-400 hover:text-primary-600 transition"
          >{{ c.label }}</router-link>
        </div>
      </div>
    </section>

    <!-- ================= CTA ================= -->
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

  <!-- Unknown category -->
  <div v-else class="py-32 text-center">
    <h1 class="text-2xl font-bold text-slate-900">Category not found</h1>
    <router-link to="/products" class="mt-4 inline-block px-5 py-2.5 bg-primary-600 text-white font-bold rounded-xl text-sm">
      Back to Products
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
import { productCategories, findCategory, productInCategory } from '../data/productCategories'
import { categoryContent } from '../data/categoryContent'
import {
  ArrowRight, ArrowDown, CheckCircle2, FlaskConical, Clock, Download, ChevronDown,
  PackageSearch, Sparkles, Utensils, ShieldCheck, Scale, Activity, HeartPulse, Droplet, Leaf, Baby, Heart
} from 'lucide-vue-next'

const icons = { Utensils, ShieldCheck, Scale, Activity, Sparkles, HeartPulse, Droplet, Leaf, Baby, Heart }

const route = useRoute()
const category = computed(() => findCategory(route.params.slug))
const content = computed(() => (category.value ? categoryContent[category.value.key] : null))

const items = computed(() =>
  category.value ? products.filter((p) => productInCategory(p, category.value)) : []
)
// Products with full content (description, benefits, ingredients, dosage) get feature blocks
const richItems = computed(() =>
  items.value.filter((p) => p.category === category.value.key && p.description && p.benefits)
)
// When a category has its own dedicated rich product range, show only those products
const basicItems = computed(() =>
  richItems.value.length ? [] : items.value.filter((p) => !richItems.value.includes(p))
)
const displayedCount = computed(() => richItems.value.length || basicItems.value.length)
const otherCategories = computed(() => productCategories.filter((c) => c.key !== category.value?.key))

const openFaq = ref(0)

// ---- Page title ----
watch(category, (c) => {
  document.title = c ? `${content.value?.title || c.label} | Prosafe Biologicals` : 'Products | Prosafe Biologicals'
  openFaq.value = 0
}, { immediate: true })

// ---- Smooth scroll + active quick-nav pill ----
function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

const activeId = ref(null)
const sectionEls = new Map()
let observer

function setSectionRef(id, el) {
  if (el) sectionEls.set(id, el)
  else sectionEls.delete(id)
}

function observeSections() {
  observer?.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => { if (e.isIntersecting) activeId.value = e.target.id })
    },
    { rootMargin: '-45% 0px -50% 0px' }
  )
  sectionEls.forEach((el) => observer.observe(el))
}

onMounted(async () => {
  await nextTick()
  observeSections()
  if (route.hash) setTimeout(() => scrollTo(route.hash.slice(1)), 150)
})
watch(() => route.params.slug, async () => { await nextTick(); observeSections() })
onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
</style>

