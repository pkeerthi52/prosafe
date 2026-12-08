<template>
  <div v-if="category" ref="pageRoot">
    <!-- ================= HERO ================= -->
    <section class="category-hero">
      <img
        :src="category.image"
        :alt="category.label"
        class="category-hero-img"
      />
      <div class="category-hero-overlay"></div>

      <div class="category-hero-box">
        <nav data-anim="hero" class="category-hero-nav">
          <router-link to="/" class="category-hero-link">Home</router-link>
          <span>/</span>
          <router-link to="/products" class="category-hero-link-2">Products</router-link>
          <span>/</span>
          <span class="category-hero-label-3">{{ category.label }}</span>
        </nav>

        <p v-if="content" data-anim="hero" class="category-hero-text">
          {{ content.eyebrow }}
        </p>
        <h1 data-anim="hero" class="category-hero-title">
          {{ content?.title || category.label }}
        </h1>
        <p data-anim="hero" class="category-hero-text-2">
          {{ category.description }}
        </p>

        <div data-anim="hero" class="category-hero-row">
          <span
            v-for="tag in category.tags"
            :key="tag"
            class="category-hero-label-4"
          >{{ tag }}</span>
          <span v-if="displayedCount" class="category-hero-label-5">
            {{ displayedCount }} Product{{ displayedCount !== 1 ? 's' : '' }}
          </span>
        </div>

        <div data-anim="hero" class="category-hero-row-2">
          <a
            v-if="items.length"
            href="#range"
            class="category-hero-link-3"
            @click.prevent="scrollTo('range')"
          >
            Explore the Range <ArrowDown class="category-hero-icon" />
          </a>
          <router-link
            to="/contact"
            class="category-hero-link-4"
          >
            Enquire Now
          </router-link>
        </div>
      </div>
    </section>

    <!-- ================= INTRO ================= -->
    <section v-if="content" class="category-intro">
      <div data-anim="reveal" class="category-intro-grid">
        <div class="category-intro-box">
          <p class="category-intro-text">Understanding the Microbiome</p>
          <h2 class="category-intro-title">{{ content.introHeading }}</h2>
          <p
            v-for="(para, i) in content.intro"
            :key="i"
            class="category-intro-text-2"
            :class="i === 0 ? 'category-intro-text-2--m1' : 'category-intro-text-2--m2'"
          >{{ para }}</p>
        </div>

        <div class="category-intro-grid-2">
          <div
            v-for="h in content.highlights"
            :key="h.title"
            class="category-intro-card"
          >
            <div class="category-intro-card-2">
              <component :is="icons[h.icon] || Sparkles" class="category-intro-box-2" />
            </div>
            <h3 class="category-intro-title-2">{{ h.title }}</h3>
            <p class="category-intro-text-3">{{ h.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= QUICK NAV ================= -->
    <div
      v-if="richItems.length"
      class="category-quick-nav"
    >
      <div class="category-quick-nav-box">
        <div class="category-quick-nav-row no-scrollbar">
          <span class="category-quick-nav-label">Jump to</span>
          <a
            v-for="p in richItems"
            :key="p.id"
            :href="`#${p.id}`"
            class="category-quick-nav-link"
            :class="activeId === p.id
              ? 'category-quick-nav-link--m1'
              : 'category-quick-nav-link--m2'"
            @click.prevent="scrollTo(p.id)"
          >{{ p.name }}</a>
        </div>
      </div>
    </div>

    <!-- ================= PRODUCT RANGE ================= -->
    <section id="range" class="category-product-range">
      <div class="category-product-range-box">
        <div class="category-product-range-box-2">
          <p class="category-product-range-text">Our Range</p>
          <h2 class="category-product-range-title">{{ category.label }} Products</h2>
        </div>

        <!-- Rich product feature blocks -->
        <div class="category-product-range__rich-product-feature">
          <article
            v-for="(p, idx) in richItems"
            :id="p.id"
            :key="p.id"
            :ref="(el) => setSectionRef(p.id, el)"
            class="category-product-range__rich-product-feature-article"
          >
            <!-- Image -->
            <div
              class="category-product-range__rich-product-feature__image"
              :class="idx % 2 === 1 ? 'category-product-range__rich-product-feature__image--m1' : ''"
            >
              <span class="category-product-range__rich-product-feature__image-label">
                {{ String(idx + 1).padStart(2, '0') }}
              </span>
              <span
                v-if="p.form"
                class="category-product-range__rich-product-feature__image-label-2"
              >{{ p.form }}</span>
              <img
                :src="p.image"
                :alt="`${p.name} – ${p.genericName}`"
                loading="lazy"
                class="category-product-range__rich-product-feature__image-img"
              />
            </div>

            <!-- Details -->
            <div class="category-product-range__rich-product-feature__details">
              <p class="category-product-range__rich-product-feature__details-text">{{ p.tagline }}</p>
              <h3 class="category-product-range__rich-product-feature__details-title">{{ p.name }}</h3>
              <p class="category-product-range__rich-product-feature__details-text-2">{{ p.genericName }}</p>

              <p class="category-product-range__rich-product-feature__details-text-3">{{ p.description }}</p>

              <!-- Benefits -->
              <div class="category-product-range__rich-product-feature__details__benefits">
                <h4 class="category-product-range__rich-product-feature__details__benefits-title">Key Benefits</h4>
                <ul class="category-product-range__rich-product-feature__details__benefits-list">
                  <li v-for="(b, i) in p.benefits" :key="i" class="category-product-range__rich-product-feature__details__benefits-item">
                    <CheckCircle2 class="category-product-range__rich-product-feature__details__benefits-icon" />
                    <span>{{ b }}</span>
                  </li>
                </ul>
              </div>

              <!-- Ingredients + Dosage -->
              <div class="category-product-range__rich-product-feature__details__ingredients-dosage">
                <div class="category-product-range__rich-product-feature__details__ingredients-dosage-card">
                  <div class="category-product-range__rich-product-feature__details__ingredients-dosage-row">
                    <FlaskConical class="category-product-range__rich-product-feature__details__ingredients-dosage-icon" />
                    <h4 class="category-product-range__rich-product-feature__details__ingredients-dosage-title">Active Ingredients</h4>
                  </div>
                  <p class="category-product-range__rich-product-feature__details__ingredients-dosage-text">{{ p.ingredientsLabel }}:</p>
                  <ul class="category-product-range__rich-product-feature__details__ingredients-dosage-list">
                    <li v-for="(ing, i) in p.ingredients" :key="i" class="category-product-range__rich-product-feature__details__ingredients-dosage-item">{{ ing }}</li>
                  </ul>
                </div>
                <div class="category-product-range__rich-product-feature__details__ingredients-dosage-card-2">
                  <div class="category-product-range__rich-product-feature__details__ingredients-dosage-row-2">
                    <Clock class="category-product-range__rich-product-feature__details__ingredients-dosage-icon-2" />
                    <h4 class="category-product-range__rich-product-feature__details__ingredients-dosage-title-2">Dosage</h4>
                  </div>
                  <ul class="category-product-range__rich-product-feature__details__ingredients-dosage-list-2">
                    <li v-for="(d, i) in p.dosage" :key="i" class="category-product-range__rich-product-feature__details__ingredients-dosage-item-2">{{ d }}</li>
                  </ul>
                </div>
              </div>

              <div class="category-product-range__rich-product-feature__details-row">
                <router-link
                  :to="`/products/${p.slug}`"
                  class="category-product-range__rich-product-feature__details-link"
                >
                  View Details <ArrowRight class="category-product-range__rich-product-feature__details-icon" />
                </router-link>
                <router-link
                  to="/contact"
                  class="category-product-range__rich-product-feature__details-link-2"
                >
                  Enquire
                </router-link>
              </div>
            </div>
          </article>
        </div>

        <!-- Other products in this category (no rich content) -->
        <div v-if="basicItems.length" :class="richItems.length ? 'category-product-range__other-products-in--m1' : ''">
          <h3 v-if="richItems.length" class="category-product-range__other-products-in-title">
            More {{ category.label }} Products
          </h3>
          <div class="category-product-range__other-products-in-grid">
            <ProductCard v-for="p in basicItems" :key="p.id" :product="p" />
          </div>
        </div>

        <!-- Empty -->
        <div v-if="!items.length" class="category-product-range__empty">
          <PackageSearch class="category-product-range__empty-icon" />
          <p class="category-product-range__empty-text">Products coming soon</p>
          <p class="category-product-range__empty-text-2">
            We're updating our {{ category.label }} range. Contact us for the latest product list and specifications.
          </p>
          <router-link
            to="/contact"
            class="category-product-range__empty-link"
          >Enquire Now</router-link>
        </div>
      </div>
    </section>

    <!-- ================= SIGNS ================= -->
    <section v-if="content?.signs" class="category-signs">
      <div class="category-signs-box">
        <h2 class="category-signs-title">{{ content.signsHeading }}</h2>
        <p class="category-signs-text">{{ content.signsIntro }}</p>
        <div class="category-signs-row">
          <span
            v-for="s in content.signs"
            :key="s"
            class="category-signs-label"
          >{{ s }}</span>
        </div>
      </div>
    </section>

    <!-- ================= FAQ ================= -->
    <section v-if="content?.faqs" class="category-faq">
      <div class="category-faq-box">
        <div class="category-faq-box-2">
          <p class="category-faq-text">FAQs</p>
          <h2 class="category-faq-title">Frequently Asked Questions</h2>
        </div>
        <div class="category-faq-box-3">
          <div
            v-for="(f, i) in content.faqs"
            :key="i"
            class="category-faq-card"
            :class="openFaq === i ? 'category-faq-card--m1' : 'category-faq-card--m2'"
          >
            <button
              class="category-faq-btn"
              :aria-expanded="openFaq === i"
              @click="openFaq = openFaq === i ? null : i"
            >
              <span class="category-faq-label">{{ f.q }}</span>
              <ChevronDown
                class="category-faq-icon"
                :class="openFaq === i ? 'category-faq-icon--m1' : ''"
              />
            </button>
            <div v-show="openFaq === i" class="category-faq-box-4">
              <p v-for="(a, j) in f.a" :key="j" class="category-faq-text-2">{{ a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= OTHER CATEGORIES ================= -->
    <section class="category-other-categories">
      <div class="category-other-categories-box">
        <h2 class="category-other-categories-title">Explore Other Categories</h2>
        <div class="category-other-categories-row">
          <router-link
            v-for="c in otherCategories"
            :key="c.key"
            :to="`/products/category/${c.slug}`"
            class="category-other-categories-link hover:border-primary-400"
          >{{ c.label }}</router-link>
        </div>
      </div>
    </section>

    <!-- ================= CTA ================= -->
    <section class="category-cta">
      <div class="category-cta-box">
        <h3 class="category-cta-title">Need Complete Product Technical Dossiers?</h3>
        <p class="category-cta-text">
          Download our comprehensive product catalogue including stability profiles, clinical citations, and regulatory certificates.
        </p>
        <div class="category-cta-row">
          <a
            href="/products/Prosafe-Official-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="category-cta-link"
          >
            <Download class="category-cta-icon" />
            <span>Download Official Product Brochure</span>
          </a>
          <router-link
            to="/contact"
            class="category-cta-link-2"
          >
            <span>Request Regulatory Dossier</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>

  <!-- Unknown category -->
  <div v-else class="category-1">
    <h1 class="category__title">Category not found</h1>
    <router-link to="/products" class="category__link">
      Back to Products
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { usePageAnimations } from '../composables/usePageAnimations'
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
const pageRoot = ref(null)
usePageAnimations(pageRoot, () => route.params.slug)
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

<style lang="scss" scoped>
.category-hero {
  position: relative;
  overflow: hidden;
  color: $white;
}

.category-hero-img {
  position: absolute;
  inset: 0px;
  height: 100%;
  width: 100%;
  object-fit: cover;
}

.category-hero-overlay {
  position: absolute;
  inset: 0px;
  background-image: linear-gradient(to right, rgba($slate-950, 0.9), rgba($primary-900, 0.8), rgba($slate-900, 0.4) );
}

.category-hero-box {
  position: relative;
  margin-left: auto;
  margin-right: auto;
  max-width: 80rem;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 2rem;
  padding-bottom: 2rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
    padding-top: 2.5rem;
    padding-bottom: 2.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.category-hero-nav {
  margin-bottom: 1rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $blue-200;
}

.category-hero-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.category-hero-link-2 {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.category-hero-label-3 {
  color: $white;
}

.category-hero-text {
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: $emerald-300;
}

.category-hero-title {
  max-width: 48rem;
  font-size: 2.25rem;
  line-height: 2.5rem;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3.75rem;
    line-height: 1;
  }
}

.category-hero-text-2 {
  margin-top: 1rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  line-height: 1.625;
  color: $slate-200;
  @include sm {
    font-size: 1.125rem;
    line-height: 1.75rem;
  }
}

.category-hero-row {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.category-hero-label-4 {
  border-radius: 9999px;
  border-width: 1px;
  border-color: rgba($white, 0.2);
  background-color: rgba($white, 0.15);
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}

.category-hero-label-5 {
  border-radius: 9999px;
  background-color: rgba($emerald-500, 0.9);
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
}

.category-hero-row-2 {
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.category-hero-link-3 {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.75rem;
  background-color: $white;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  font-weight: 700;
  color: $primary-700;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    transform: translateY(-0.125rem);
  }
}

.category-hero-icon {
  height: 1rem;
  width: 1rem;
}

.category-hero-link-4 {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: rgba($white, 0.3);
  background-color: rgba($white, 0.1);
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  font-weight: 700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: rgba($white, 0.2);
  }
}

.category-intro {
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
  @include sm {
    padding-top: 2.25rem;
    padding-bottom: 2.25rem;
  }
}

.category-intro-grid {
  margin-left: auto;
  margin-right: auto;
  display: grid;
  max-width: 80rem;
  align-items: flex-start;
  gap: 3rem;
  padding-left: 1rem;
  padding-right: 1rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.category-intro-box {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.25rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 3 / span 3;
  }
}

.category-intro-text {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.category-intro-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  line-height: 1.25;
  color: $slate-900;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.category-intro-text-2 {
  line-height: 1.625;
  color: $slate-600;
}

.category-intro-text-2--m1 {
  font-size: 1.125rem;
  line-height: 1.75rem;
  color: $slate-700;
}

.category-intro-text-2--m2 {
  font-size: 1rem;
  line-height: 1.5rem;
}

.category-intro-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  @include lg {
    grid-column: span 2 / span 2;
  }
}

.category-intro-card {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-100;
  background-image: linear-gradient(to bottom right, $slate-50, $blue-50 );
  padding: 1.25rem;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    transform: translateY(-0.25rem);
    box-shadow: 0 10px 15px -3px rgba($black, 0.1), 0 4px 6px -4px rgba($black, 0.1);
  }
}

.category-intro-card-2 {
  margin-bottom: 0.75rem;
  display: flex;
  height: 2.75rem;
  width: 2.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  color: $white;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
}

.category-intro-box-2 {
  height: 1.25rem;
  width: 1.25rem;
}

.category-intro-title-2 {
  font-weight: 700;
  color: $slate-900;
}

.category-intro-text-3 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-500;
}

.category-quick-nav {
  position: sticky;
  top: 5rem;
  z-index: 30;
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-color: $slate-200;
  background-color: rgba($white, 0.95);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}

.category-quick-nav-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 80rem;
  padding-left: 1rem;
  padding-right: 1rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.category-quick-nav-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  overflow-x: auto;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.category-quick-nav-label {
  margin-right: 0.5rem;
  flex-shrink: 0;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $slate-400;
}

.category-quick-nav-link {
  flex-shrink: 0;
  white-space: nowrap;
  border-radius: 9999px;
  padding-left: 0.875rem;
  padding-right: 0.875rem;
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.category-quick-nav-link--m1 {
  background-color: $primary-600;
  color: $white;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
}

.category-quick-nav-link--m2 {
  background-color: $slate-100;
  color: $slate-600;
  &:hover {
    background-color: $blue-50;
    color: $primary-600;
  }
}

.category-product-range {
  scroll-margin-top: 9rem;
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
  @include sm {
    padding-top: 2.25rem;
    padding-bottom: 2.25rem;
  }
}

.category-product-range-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 80rem;
  padding-left: 1rem;
  padding-right: 1rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.category-product-range-box-2 {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 3.5rem;
  max-width: 42rem;
  text-align: center;
}

.category-product-range-text {
  margin-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.category-product-range-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  color: $slate-900;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.category-product-range__rich-product-feature {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 2.5rem;
    margin-bottom: 0px;
  }
}

.category-product-range__rich-product-feature-article {
  display: grid;
  scroll-margin-top: 10rem;
  overflow: hidden;
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  @include lg {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.category-product-range__rich-product-feature__image {
  position: relative;
  display: flex;
  min-height: 300px;
  align-items: center;
  justify-content: center;
  background-image: linear-gradient(to bottom right, $slate-50, $white, $blue-50 );
  padding: 2rem;
  @include sm {
    padding: 3rem;
  }
}

.category-product-range__rich-product-feature__image--m1 {
  @include lg {
    order: 2;
  }
}

.category-product-range__rich-product-feature__image-label {
  position: absolute;
  top: 1.25rem;
  left: 1.25rem;
  user-select: none;
  font-size: 3.75rem;
  font-weight: 900;
  line-height: 1;
  color: rgba($slate-200, 0.8);
}

.category-product-range__rich-product-feature__image-label-2 {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  border-radius: 9999px;
  background-color: $primary-600;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  color: $white;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
}

.category-product-range__rich-product-feature__image-img {
  position: relative;
  max-height: 20rem;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 20px 13px rgba($black, 0.03)) drop-shadow(0 8px 5px rgba($black, 0.08));
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 500ms;
  &:hover {
    transform: scale(1.05);
  }
}

.category-product-range__rich-product-feature__details {
  display: flex;
  flex-direction: column;
  padding: 1.75rem;
  @include sm {
    padding: 2.5rem;
  }
}

.category-product-range__rich-product-feature__details-text {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $emerald-600;
}

.category-product-range__rich-product-feature__details-title {
  margin-top: 0.25rem;
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  color: $slate-900;
}

.category-product-range__rich-product-feature__details-text-2 {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  color: $primary-600;
}

.category-product-range__rich-product-feature__details-text-3 {
  margin-top: 1rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.category-product-range__rich-product-feature__details__benefits {
  margin-top: 1.5rem;
}

.category-product-range__rich-product-feature__details__benefits-title {
  margin-bottom: 0.75rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $slate-400;
}

.category-product-range__rich-product-feature__details__benefits-list {
  display: grid;
  column-gap: 1.25rem;
  row-gap: 0.625rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.category-product-range__rich-product-feature__details__benefits-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-700;
}

.category-product-range__rich-product-feature__details__benefits-icon {
  margin-top: 0.125rem;
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $emerald-500;
}

.category-product-range__rich-product-feature__details__ingredients-dosage {
  margin-top: 1.5rem;
  display: grid;
  gap: 1rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.category-product-range__rich-product-feature__details__ingredients-dosage-card {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $blue-100;
  background-color: rgba($blue-50, 0.7);
  padding: 1rem;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-row {
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-icon {
  height: 1rem;
  width: 1rem;
  color: $primary-600;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-title {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-700;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-text {
  margin-bottom: 0.375rem;
  font-size: 11px;
  color: $slate-500;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-list {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.25rem;
    margin-bottom: 0px;
  }
}

.category-product-range__rich-product-feature__details__ingredients-dosage-item {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: $slate-800;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-card-2 {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $emerald-100;
  background-color: rgba($emerald-50, 0.7);
  padding: 1rem;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-row-2 {
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-icon-2 {
  height: 1rem;
  width: 1rem;
  color: $emerald-600;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-title-2 {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $emerald-700;
}

.category-product-range__rich-product-feature__details__ingredients-dosage-list-2 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.25rem;
    margin-bottom: 0px;
  }
}

.category-product-range__rich-product-feature__details__ingredients-dosage-item-2 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: $slate-800;
}

.category-product-range__rich-product-feature__details-row {
  margin-top: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  border-top-width: 1px;
  border-color: $slate-100;
  padding-top: 1.25rem;
}

.category-product-range__rich-product-feature__details-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $white;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $primary-700;
  }
}

.category-product-range__rich-product-feature__details-icon {
  height: 1rem;
  width: 1rem;
}

.category-product-range__rich-product-feature__details-link-2 {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  border-radius: 0.75rem;
  background-color: $slate-100;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-800;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $slate-200;
  }
}

.category-product-range__other-products-in--m1 {
  margin-top: 5rem;
}

.category-product-range__other-products-in-title {
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: $slate-900;
}

.category-product-range__other-products-in-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @include lg {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.category-product-range__empty {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2.5rem;
  padding-bottom: 2.5rem;
  text-align: center;
}

.category-product-range__empty-icon {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 0.75rem;
  height: 3rem;
  width: 3rem;
  color: $slate-300;
}

.category-product-range__empty-text {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-700;
}

.category-product-range__empty-text-2 {
  margin-left: auto;
  margin-right: auto;
  margin-top: 0.25rem;
  max-width: 28rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-500;
}

.category-product-range__empty-link {
  margin-top: 1rem;
  display: inline-block;
  border-radius: 0.5rem;
  background-color: $primary-600;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $white;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $primary-700;
  }
}

.category-signs {
  background-image: linear-gradient(to bottom right, $primary-900, $slate-900, $primary-900 );
  padding-top: 2rem;
  padding-bottom: 2rem;
  color: $white;
}

.category-signs-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 64rem;
  padding-left: 1rem;
  padding-right: 1rem;
  text-align: center;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.category-signs-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
}

.category-signs-text {
  margin-left: auto;
  margin-right: auto;
  margin-top: 0.75rem;
  max-width: 42rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-300;
}

.category-signs-row {
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

.category-signs-label {
  border-radius: 9999px;
  border-width: 1px;
  border-color: rgba($white, 0.15);
  background-color: rgba($white, 0.1);
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
}

.category-faq {
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
  @include sm {
    padding-top: 2.25rem;
    padding-bottom: 2.25rem;
  }
}

.category-faq-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 48rem;
  padding-left: 1rem;
  padding-right: 1rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.category-faq-box-2 {
  margin-bottom: 2.5rem;
  text-align: center;
}

.category-faq-text {
  margin-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.category-faq-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  color: $slate-900;
}

.category-faq-box-3 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.category-faq-card {
  border-radius: 1rem;
  border-width: 1px;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.category-faq-card--m1 {
  border-color: $primary-200;
  background-color: rgba($blue-50, 0.4);
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
}

.category-faq-card--m2 {
  border-color: $slate-200;
  background-color: $white;
}

.category-faq-btn {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 1.25rem;
  padding-bottom: 1.25rem;
  text-align: left;
}

.category-faq-label {
  font-weight: 700;
  color: $slate-900;
}

.category-faq-icon {
  height: 1.25rem;
  width: 1.25rem;
  flex-shrink: 0;
  color: $primary-600;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

.category-faq-icon--m1 {
  transform: rotate(180deg);
}

.category-faq-box-4 {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-bottom: 1.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.category-faq-text-2 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.category-other-categories {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
}

.category-other-categories-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 80rem;
  padding-left: 1rem;
  padding-right: 1rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.category-other-categories-title {
  margin-bottom: 1.25rem;
  text-align: center;
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.category-other-categories-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.category-other-categories-link {
  border-radius: 9999px;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  color: $slate-700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $primary-600;
  }
}

.category-cta {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.category-cta-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 56rem;
  padding-left: 1rem;
  padding-right: 1rem;
  text-align: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.category-cta-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: $slate-900;
}

.category-cta-text {
  margin-left: auto;
  margin-right: auto;
  max-width: 36rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-600;
}

.category-cta-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  padding-top: 0.5rem;
}

.category-cta-link {
  display: inline-flex;
  transform: none;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  font-weight: 600;
  color: $white;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    transform: translateY(-0.125rem);
    background-color: $primary-700;
  }
}

.category-cta-icon {
  height: 1rem;
  width: 1rem;
}

.category-cta-link-2 {
  display: inline-flex;
  transform: none;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $slate-100;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  font-weight: 600;
  color: $slate-800;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    transform: translateY(-0.125rem);
    background-color: $slate-200;
  }
}

.category-1 {
  padding-top: 3rem;
  padding-bottom: 3rem;
  text-align: center;
}

.category__title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: $slate-900;
}

.category__link {
  margin-top: 1rem;
  display: inline-block;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $white;
}

// ---- component-specific styles (pre-existing) ----
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
</style>
