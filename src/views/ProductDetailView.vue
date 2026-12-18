<template>
  <div v-if="product" ref="pageRoot">
    <!-- Breadcrumb Header -->
    <div class="product-detail-breadcrumb-header">
      <div class="product-detail-breadcrumb-header-box">
        <div data-anim="hero" class="product-detail-breadcrumb-header-row">
          <router-link to="/" class="product-detail-breadcrumb-header-link">Home</router-link>
          <span>/</span>
          <router-link to="/products" class="product-detail-breadcrumb-header-link-2">Products</router-link>
          <span>/</span>
          <span class="product-detail-breadcrumb-header-label-3">{{ product.name }}</span>
        </div>
        <div data-anim="hero" class="product-detail-breadcrumb-header-row-2">
          <h1 class="product-detail-breadcrumb-header-title">{{ product.name }}</h1>
          <span class="product-detail-breadcrumb-header-label-4">
            {{ product.category }}
          </span>
        </div>
        <p data-anim="hero" class="product-detail-breadcrumb-header-text">{{ product.genericName }}</p>
      </div>
    </div>

    <!-- Main Detail Section -->
    <section class="product-detail-main-detail">
      <div class="product-detail-main-detail-box">
        <div class="product-detail-main-detail-grid">
          <!-- Left: Product Image -->
          <div data-anim="reveal-left" class="product-detail-main-detail__left">
            <img
              :src="product.image"
              :alt="product.name"
              class="product-detail-main-detail__left-img"
              @error="(e) => e.target.src = '/newprod/1.png'"
            />
            <div class="product-detail-main-detail__left-box">
              <span class="product-detail-main-detail__left-label">
                {{ product.badge }}
              </span>
            </div>
          </div>

          <!-- Right: Details, Specs, Indications -->
          <div data-anim="reveal-right" class="product-detail-main-detail__right">
            <div>
              <span class="product-detail-main-detail__right-label">{{ product.division }}</span>
              <h2 class="product-detail-main-detail__right-title">{{ product.name }}</h2>
              <p class="product-detail-main-detail__right-text">{{ product.genericName }}</p>
            </div>

            <p class="product-detail-main-detail__right-text-2">
              {{ product.summary }}
            </p>

            <!-- Specifications -->
            <div class="product-detail-main-detail__right__specifications">
              <h3 class="product-detail-main-detail__right__specifications-title">
                <CheckCircle2 class="product-detail-main-detail__right__specifications-icon" />
                <span>Composition & Packaging Specs</span>
              </h3>
              <ul class="product-detail-main-detail__right__specifications-list">
                <li v-for="(spec, idx) in product.specs" :key="idx" class="product-detail-main-detail__right__specifications-item">
                  <span class="product-detail-main-detail__right__specifications-label-2"></span>
                  <span>{{ spec }}</span>
                </li>
              </ul>
            </div>

            <!-- Indications -->
            <div v-if="product.indications" class="product-detail-main-detail__right__indications">
              <h3 class="product-detail-main-detail__right__indications-title">
                <ShieldCheck class="product-detail-main-detail__right__indications-icon" />
                <span>Key Clinical / Functional Indications</span>
              </h3>
              <ul class="product-detail-main-detail__right__indications-list">
                <li v-for="(ind, idx) in product.indications" :key="idx" class="product-detail-main-detail__right__indications-item">
                  <Check class="product-detail-main-detail__right__indications-icon-2" />
                  <span>{{ ind }}</span>
                </li>
              </ul>
            </div>

            <!-- Directions -->
            <div v-if="product.directions" class="product-detail-main-detail__right__directions">
              <h3 class="product-detail-main-detail__right__directions-title">
                <Info class="product-detail-main-detail__right__directions-icon" />
                <span>Administration & Storage Guidelines</span>
              </h3>
              <ul class="product-detail-main-detail__right__directions-list">
                <li v-for="(dir, idx) in product.directions" :key="idx" class="product-detail-main-detail__right__directions-item">
                  <span class="product-detail-main-detail__right__directions-label-2">
                    {{ idx + 1 }}
                  </span>
                  <span>{{ dir }}</span>
                </li>
              </ul>
            </div>

            <!-- Action Buttons -->
            <div class="product-detail-main-detail__right__action-buttons">
              <router-link
                to="/contact"
                class="product-detail-main-detail__right__action-buttons-link"
              >
                <span>Inquire About Bulk / Private Label</span>
                <ArrowRight class="product-detail-main-detail__right__action-buttons-icon" />
              </router-link>
              <a
                href="/products/Prosafe-Official-Brochure.pdf"
                target="_blank"
                class="product-detail-main-detail__right__action-buttons-link-2"
              >
                <Download class="product-detail-main-detail__right__action-buttons-icon-2" />
                <span>Download Brochure</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        <div class="product-detail-main-detail__related-products">
          <h3 class="product-detail-main-detail__related-products-title">Other Formulations You May Need</h3>
          <div class="product-detail-main-detail__related-products-grid">
            <div
              v-for="rel in relatedProducts"
              :key="rel.id"
              class="product-detail-main-detail__related-products-stack card-hover"
            >
              <div>
                <div class="product-detail-main-detail__related-products-row">
                  <img :src="rel.image" :alt="rel.name" class="product-detail-main-detail__related-products-img" />
                </div>
                <h4 class="product-detail-main-detail__related-products-title-2">{{ rel.name }}</h4>
                <p class="product-detail-main-detail__related-products-text">{{ rel.genericName }}</p>
                <p class="product-detail-main-detail__related-products-text-2">{{ rel.summary }}</p>
              </div>

              <div class="product-detail-main-detail__related-products-row-2">
                <router-link
                  :to="`/products/${rel.slug}`"
                  class="product-detail-main-detail__related-products-link"
                >
                  <span>View Details</span>
                  <ArrowRight class="product-detail-main-detail__related-products-icon" />
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="product-detail-1">
    <h2 class="product-detail__title">Product Not Found</h2>
    <p class="product-detail__text">The requested formulation could not be located.</p>
    <router-link to="/products" class="product-detail__link">
      Return to Catalogue
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePageAnimations } from '../composables/usePageAnimations'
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
const pageRoot = ref(null)
usePageAnimations(pageRoot, () => route.params.id)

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

<style lang="scss" scoped>
.product-detail-breadcrumb-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.product-detail-breadcrumb-header-box {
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

.product-detail-breadcrumb-header-row {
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

.product-detail-breadcrumb-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.product-detail-breadcrumb-header-link-2 {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.product-detail-breadcrumb-header-label-3 {
  color: $white;
}

.product-detail-breadcrumb-header-row-2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.product-detail-breadcrumb-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.product-detail-breadcrumb-header-label-4 {
  border-radius: 9999px;
  border-width: 1px;
  border-color: rgba($blue-400, 0.3);
  background-color: rgba($blue-500, 0.2);
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  color: $blue-200;
}

.product-detail-breadcrumb-header-text {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: $blue-200;
}

.product-detail-main-detail {
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.product-detail-main-detail-box {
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

.product-detail-main-detail-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 3rem;
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 2rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  @include sm {
    padding: 3rem;
  }
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.product-detail-main-detail__left {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-100;
  background-color: $slate-50;
  padding: 2rem;
  @include lg {
    grid-column: span 5 / span 5;
  }
}

.product-detail-main-detail__left-img {
  max-height: 24rem;
  width: auto;
  object-fit: contain;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  &:hover {
    transform: scale(1.05);
  }
}

.product-detail-main-detail__left-box {
  margin-top: 1.5rem;
  text-align: center;
}

.product-detail-main-detail__left-label {
  border-radius: 9999px;
  background-color: $blue-100;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $primary-700;
}

.product-detail-main-detail__right {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.5rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 7 / span 7;
  }
}

.product-detail-main-detail__right-label {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.product-detail-main-detail__right-title {
  margin-top: 0.25rem;
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

.product-detail-main-detail__right-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  color: $slate-500;
}

.product-detail-main-detail__right-text-2 {
  font-size: 1rem;
  line-height: 1.5rem;
  line-height: 1.625;
  color: $slate-600;
}

.product-detail-main-detail__right__specifications {
  border-top-width: 1px;
  border-color: $slate-100;
  padding-top: 1.25rem;
}

.product-detail-main-detail__right__specifications-title {
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $slate-900;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.product-detail-main-detail__right__specifications-icon {
  height: 1rem;
  width: 1rem;
  color: $primary-600;
}

.product-detail-main-detail__right__specifications-list {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
}

.product-detail-main-detail__right__specifications-item {
  display: flex;
  align-items: flex-start;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.product-detail-main-detail__right__specifications-label-2 {
  margin-top: 0.5rem;
  height: 0.375rem;
  width: 0.375rem;
  flex-shrink: 0;
  border-radius: 9999px;
  background-color: $primary-600;
}

.product-detail-main-detail__right__indications {
  border-top-width: 1px;
  border-color: $slate-100;
  padding-top: 1.25rem;
}

.product-detail-main-detail__right__indications-title {
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $slate-900;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.product-detail-main-detail__right__indications-icon {
  height: 1rem;
  width: 1rem;
  color: $emerald-600;
}

.product-detail-main-detail__right__indications-list {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
}

.product-detail-main-detail__right__indications-item {
  display: flex;
  align-items: flex-start;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.product-detail-main-detail__right__indications-icon-2 {
  margin-top: 0.125rem;
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $emerald-500;
}

.product-detail-main-detail__right__directions {
  border-top-width: 1px;
  border-color: $slate-100;
  padding-top: 1.25rem;
}

.product-detail-main-detail__right__directions-title {
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $slate-900;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.product-detail-main-detail__right__directions-icon {
  height: 1rem;
  width: 1rem;
  color: $amber-600;
}

.product-detail-main-detail__right__directions-list {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
}

.product-detail-main-detail__right__directions-item {
  display: flex;
  align-items: flex-start;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.product-detail-main-detail__right__directions-label-2 {
  display: flex;
  height: 1.25rem;
  width: 1.25rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $amber-100;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  color: $amber-800;
}

.product-detail-main-detail__right__action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  border-top-width: 1px;
  border-color: $slate-100;
  padding-top: 1.5rem;
}

.product-detail-main-detail__right__action-buttons-link {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.875rem;
  padding-bottom: 0.875rem;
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
    background-color: $primary-700;
  }
}

.product-detail-main-detail__right__action-buttons-icon {
  height: 1rem;
  width: 1rem;
}

.product-detail-main-detail__right__action-buttons-link-2 {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $slate-100;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.875rem;
  padding-bottom: 0.875rem;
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
    background-color: $slate-200;
  }
}

.product-detail-main-detail__right__action-buttons-icon-2 {
  height: 1rem;
  width: 1rem;
}

.product-detail-main-detail__related-products {
  margin-top: 4rem;
}

.product-detail-main-detail__related-products-title {
  margin-bottom: 2rem;
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: $slate-900;
}

.product-detail-main-detail__related-products-grid {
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

.product-detail-main-detail__related-products-stack {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 1.5rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
}

.product-detail-main-detail__related-products-row {
  margin-bottom: 1rem;
  display: flex;
  height: 11rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $slate-50;
}

.product-detail-main-detail__related-products-img {
  max-height: 9rem;
  width: auto;
  object-fit: contain;
}

.product-detail-main-detail__related-products-title-2 {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.product-detail-main-detail__related-products-text {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $primary-600;
}

.product-detail-main-detail__related-products-text-2 {
  margin-top: 0.5rem;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-600;
}

.product-detail-main-detail__related-products-row-2 {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top-width: 1px;
  border-color: $slate-100;
  padding-top: 0.75rem;
}

.product-detail-main-detail__related-products-link {
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  color: $primary-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.25rem;
  }
  &:hover {
    color: $primary-700;
  }
}

.product-detail-main-detail__related-products-icon {
  height: 0.875rem;
  width: 0.875rem;
}

.product-detail-1 {
  background-color: $slate-50;
  padding-top: 2.5rem;
  padding-bottom: 2.5rem;
  text-align: center;
}

.product-detail__title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: $slate-800;
}

.product-detail__text {
  margin-top: 0.5rem;
  color: $slate-500;
}

.product-detail__link {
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
</style>
