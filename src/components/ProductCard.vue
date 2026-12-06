<template>
  <div class="product-card card-hover group">
    <div>
      <!-- Image -->
      <div class="product-card-image">
        <span
          v-if="product.badge"
          class="product-card-image-label"
        >
          {{ product.badge }}
        </span>
        <img
          :src="product.image"
          :alt="product.name"
          loading="lazy"
          class="product-card-image-img"
          @error="onImgError"
        />
      </div>

      <!-- Info -->
      <div class="product-card-info">
        <p class="product-card-info-text">{{ product.category }}</p>
        <h3 class="product-card-info-title">
          {{ product.name }}
        </h3>
        <p class="product-card-info-text-2">{{ product.genericName }}</p>
        <p class="product-card-info-text-3">{{ product.summary }}</p>

        <div class="product-card-info-box">
          <div
            v-for="(spec, i) in (product.specs || []).slice(0, 2)"
            :key="i"
            class="product-card-info-row"
          >
            <span class="product-card-info-label"></span>
            <span class="product-card-info-label-2">{{ spec }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="product-card-footer">
      <router-link
        :to="`/products/${product.slug}`"
        class="product-card-footer-link group/link"
      >
        <span>View Details</span>
        <ArrowRight class="product-card-footer-icon" />
      </router-link>
      <router-link
        to="/contact"
        class="product-card-footer-link-2"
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

<style lang="scss" scoped>
.product-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
}

.product-card-image {
  position: relative;
  display: flex;
  height: 15rem;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: rgba($slate-100, 0.6);
  padding: 1.5rem;
}

.product-card-image-label {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  border-radius: 9999px;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-left: 0.5rem;
  padding-right: 0.5rem;
  padding-top: 0.125rem;
  padding-bottom: 0.125rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 500;
  color: $slate-600;
}

.product-card-image-img {
  max-height: 13rem;
  width: auto;
  object-fit: contain;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 500ms;
  .group:hover & {
    transform: scale(1.1);
    filter: drop-shadow(0 20px 13px rgba($black, 0.03)) drop-shadow(0 8px 5px rgba($black, 0.08));
  }
}

.product-card-info {
  padding: 1.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.product-card-info-text {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $slate-400;
}

.product-card-info-title {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
  .group:hover & {
    color: $primary-700;
  }
}

.product-card-info-text-2 {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  color: $primary-600;
}

.product-card-info-text-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.product-card-info-box {
  padding-top: 0.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.25rem;
    margin-bottom: 0px;
  }
}

.product-card-info-row {
  display: flex;
  align-items: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.375rem;
  }
}

.product-card-info-label {
  height: 0.375rem;
  width: 0.375rem;
  flex-shrink: 0;
  border-radius: 9999px;
  background-color: $primary-600;
}

.product-card-info-label-2 {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top-width: 1px;
  border-color: $slate-100;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-bottom: 1.5rem;
  padding-top: 0.75rem;
}

.product-card-footer-link {
  display: inline-flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $primary-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.375rem;
  }
  &:hover {
    color: $primary-700;
  }
}

.product-card-footer-icon {
  height: 1rem;
  width: 1rem;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
  .group\/link:hover & {
    transform: translateX(0.25rem);
  }
}

.product-card-footer-link-2 {
  border-radius: 0.5rem;
  background-color: $slate-100;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $slate-700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $blue-50;
    color: $primary-600;
  }
}
</style>
