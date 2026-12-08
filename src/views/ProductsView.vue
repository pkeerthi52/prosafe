<template>
  <div ref="pageRoot">
    <!-- Page Header -->
    <div class="products-page-header">
      <div class="products-page-header-box">
        <nav data-anim="hero" class="products-page-header-nav">
          <router-link to="/" class="products-page-header-link">Home</router-link>
          <span>/</span>
          <span class="products-page-header-label-2">Products</span>
        </nav>
        <h1 data-anim="hero" class="products-page-header-title">Our Products</h1>
        <p data-anim="hero" class="products-page-header-text">
          Science-backed probiotic and nutraceutical formulations across 10 specialised health categories.
        </p>
      </div>
    </div>

    <!-- Category Cards -->
    <section class="products-category-cards">
      <div class="products-category-cards-box">
        <div data-anim="reveal" class="products-category-cards-box-2">
          <p class="products-category-cards-text">Browse By Category</p>
          <h2 class="products-category-cards-title">Our Product Categories</h2>
        </div>

        <div data-anim="stagger" class="products-category-cards-row">
          <router-link
            v-for="(cat, idx) in productCategories"
            :key="cat.key"
            :to="`/products/category/${cat.slug}`"
            data-anim-item
            class="products-category-cards-link group"
            :aria-label="`View ${cat.label} products`"
          >
            <!-- Background image (gradient fallback if missing) -->
            <div class="products-category-cards__background-image" :class="cat.fallback"></div>
            <img
              v-if="!failedImages[cat.key]"
              :src="cat.image"
              :alt="cat.label"
              loading="lazy"
              class="products-category-cards-img"
              @error="failedImages[cat.key] = true"
            />
            <div class="products-category-cards-overlay"></div>

            <span class="products-category-cards-label">
              {{ String(idx + 1).padStart(2, '0') }}
            </span>
            <div class="products-category-cards-stack">
              <h3 class="products-category-cards-title-2">
                {{ cat.label }}
              </h3>
              <p class="products-category-cards-text-2">
                {{ cat.tags.join(' · ') }}
              </p>
              <span
                class="products-category-cards-label-2"
              >
                {{ countFor(cat) ? `${countFor(cat)} product${countFor(cat) !== 1 ? 's' : ''}` : 'Coming soon' }}
                <ArrowRight class="products-category-cards-icon" />
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Download Product Dossier & Brochure -->
    <section class="products-download-product-dossier">
      <div data-anim="reveal" class="products-download-product-dossier-box">
        <h3 class="products-download-product-dossier-title">Need Complete Product Technical Dossiers?</h3>
        <p class="products-download-product-dossier-text">
          Download our comprehensive product catalogue including stability profiles, clinical citations, and regulatory certificates.
        </p>
        <div class="products-download-product-dossier-row">
          <a
            href="/products/Prosafe-Official-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="products-download-product-dossier-link"
          >
            <Download class="products-download-product-dossier-icon" />
            <span>Download Official Product Brochure</span>
          </a>
          <router-link
            to="/contact"
            class="products-download-product-dossier-link-2"
          >
            <span>Request Regulatory Dossier</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePageAnimations } from '../composables/usePageAnimations'
import { products } from '../data/products'
import { productCategories, findCategory, productInCategory } from '../data/productCategories'
import { ArrowRight, Download } from 'lucide-vue-next'

const pageRoot = ref(null)
usePageAnimations(pageRoot)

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

<style lang="scss" scoped>
.products-page-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.products-page-header-box {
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

.products-page-header-nav {
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $sky-200;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.products-page-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.products-page-header-label-2 {
  color: $white;
}

.products-page-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3rem;
    line-height: 1;
  }
}

.products-page-header-text {
  margin-top: 0.5rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba($white, 0.86);
}

.products-category-cards {
  background-color: $slate-100;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.products-category-cards-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 72rem;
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

.products-category-cards-box-2 {
  margin-bottom: 2.5rem;
  text-align: center;
}

.products-category-cards-text {
  margin-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.products-category-cards-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

.products-category-cards-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  @include lg {
    gap: 2.5rem;
  }
}

.products-category-cards-link {
  position: relative;
  display: block;
  aspect-ratio: 3/2;
  width: 100%;
  overflow: hidden;
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  &:hover {
    transform: translateY(-0.25rem);
    box-shadow: 0 25px 50px -12px rgba($black, 0.25);
  }
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
  &:focus-visible {
    box-shadow: 0 0 0 0px $white, 0 0 0 4px $primary-500, 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  }
  @include sm {
    width: calc(50% - 0.75rem);
  }
  @include lg {
    width: calc(33.333% - 1.75rem);
  }
}

.products-category-cards__background-image {
  position: absolute;
  inset: 0px;

  &.fallback--gut { background-image: linear-gradient(to bottom right, $teal-700, $emerald-500); }
  &.fallback--immunity { background-image: linear-gradient(to bottom right, $amber-600, $yellow-400); }
  &.fallback--women-children { background-image: linear-gradient(to bottom right, $pink-600, $rose-400); }
  &.fallback--cardiovascular { background-image: linear-gradient(to bottom right, $red-700, $rose-500); }
  &.fallback--bone-joint { background-image: linear-gradient(to bottom right, $slate-600, $sky-500); }
  &.fallback--metabolic { background-image: linear-gradient(to bottom right, $lime-700, $green-500); }
  &.fallback--cognitive { background-image: linear-gradient(to bottom right, $indigo-700, $violet-500); }
  &.fallback--sports { background-image: linear-gradient(to bottom right, $orange-600, $amber-500); }
  &.fallback--renal { background-image: linear-gradient(to bottom right, $cyan-700, $blue-500); }
  &.fallback--recovery { background-image: linear-gradient(to bottom right, $sky-600, $cyan-400); }
}

.products-category-cards-img {
  position: absolute;
  inset: 0px;
  height: 100%;
  width: 100%;
  object-fit: cover;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 700ms;
  .group:hover & {
    transform: scale(1.1);
  }
}

.products-category-cards-overlay {
  position: absolute;
  inset: 0px;
  background-color: rgba($black, 0.5);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  .group:hover & {
    background-color: rgba($black, 0.6);
  }
}

.products-category-cards-label {
  position: absolute;
  top: 0.75rem;
  left: 1rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: rgba($white, 0.7);
}

.products-category-cards-stack {
  position: relative;
  display: flex;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  text-align: center;
}

.products-category-cards-title-2 {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 800;
  text-transform: uppercase;
  line-height: 1.375;
  letter-spacing: 0.025em;
  color: $white;
  filter: drop-shadow(0 10px 8px rgba($black, 0.04)) drop-shadow(0 4px 3px rgba($black, 0.1));
  @include sm {
    font-size: 1.5rem;
    line-height: 2rem;
  }
}

.products-category-cards-text-2 {
  margin-top: 0.375rem;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: rgba($white, 0.8);
  @include sm {
    font-size: 0.75rem;
    line-height: 1rem;
  }
}

.products-category-cards-label-2 {
  margin-top: 0.75rem;
  display: inline-flex;
  transform: translateY(0.5rem);
  align-items: center;
  gap: 0.375rem;
  border-radius: 9999px;
  background-color: rgba($white, 0.15);
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: rgba($white, 0.9);
  opacity: 0;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  .group:hover & {
    transform: none;
    opacity: 1;
  }
}

.products-category-cards-icon {
  height: 0.875rem;
  width: 0.875rem;
}

.products-download-product-dossier {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.products-download-product-dossier-box {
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

.products-download-product-dossier-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: $slate-900;
}

.products-download-product-dossier-text {
  margin-left: auto;
  margin-right: auto;
  max-width: 36rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-600;
}

.products-download-product-dossier-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  padding-top: 0.5rem;
}

.products-download-product-dossier-link {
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

.products-download-product-dossier-icon {
  height: 1rem;
  width: 1rem;
}

.products-download-product-dossier-link-2 {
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
</style>
