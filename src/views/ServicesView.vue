<template>
  <div ref="pageRoot">
    <!-- Page Header -->
    <div class="services-page-header">
      <div class="services-page-header-box">
        <div data-anim="hero" class="services-page-header-row">
          <router-link to="/" class="services-page-header-link">Home</router-link>
          <span>/</span>
          <span class="services-page-header-label-2">Services</span>
        </div>
        <h1 data-anim="hero" class="services-page-header-title">Contract & Manufacturing Services</h1>
        <p data-anim="hero" class="services-page-header-text">
          From strain conceptualization to high-speed commercial packaging, we power the world's leading probiotic brands.
        </p>
      </div>
    </div>

    <!-- Services Detailed Section -->
    <section class="services-services-detailed">
      <div class="services-services-detailed-box">
        <div
          v-for="(service, index) in services"
          :key="service.id"
          class="services-services-detailed-grid"
        >
          <!-- Content Column (~60% on desktop) -->
          <div
            :data-anim="index % 2 === 1 ? 'reveal-right' : 'reveal-left'"
            :class="[
              'services-services-detailed__content-column--m1',
              index % 2 === 1 ? 'services-services-detailed__content-column--m2' : ''
            ]"
            class="services-services-detailed__content-column"
          >
            <div class="services-services-detailed__content-column-row">
              <span>Service 0{{ index + 1 }}</span>
            </div>

            <h2 class="services-services-detailed__content-column-title">
              {{ service.title }}
            </h2>

            <p class="services-services-detailed__content-column-text">
              {{ service.subtitle }}
            </p>

            <p class="services-services-detailed__content-column-text-2">
              {{ service.description }}
            </p>

            <div class="services-services-detailed__content-column-grid">
              <div>
                <h4 class="services-services-detailed__content-column-title-2">Key Deliverables:</h4>
                <ul class="services-services-detailed__content-column-list">
                  <li v-for="(del, dIdx) in service.deliverables" :key="dIdx" class="services-services-detailed__content-column-item">
                    <CheckCircle2 class="services-services-detailed__content-column-icon" />
                    <span>{{ del }}</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 class="services-services-detailed__content-column-title-3">Advantages:</h4>
                <ul class="services-services-detailed__content-column-list-2">
                  <li v-for="(feat, fIdx) in service.features" :key="fIdx" class="services-services-detailed__content-column-item-2">
                    <CheckCircle2 class="services-services-detailed__content-column-icon-2" />
                    <span>{{ feat }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="services-services-detailed__content-column-box-3">
              <router-link
                to="/contact"
                class="services-services-detailed__content-column-link"
              >
                <span>Request Custom Quote</span>
                <ArrowRight class="services-services-detailed__content-column-icon-3" />
              </router-link>
            </div>
          </div>

          <!-- Image Column (~40% on desktop) -->
          <div
            :data-anim="index % 2 === 1 ? 'reveal-left' : 'reveal-right'"
            :class="[
              'services-services-detailed__image-column--m1',
              index % 2 === 1 ? 'services-services-detailed__image-column--m2' : ''
            ]"
            class="services-services-detailed__image-column"
          >
            <div
              class="services-services-detailed__image-column-card group"
              :class="service.imageFit === 'contain' ? 'services-services-detailed__image-column-card--m1' : 'services-services-detailed__image-column-card--m2'"
            >
              <img
                :src="service.image"
                :alt="service.title"
                :class="service.imageFit === 'contain'
                  ? 'services-services-detailed__image-column-img--m1'
                  : 'services-services-detailed__image-column-img--m2'"
                @error="(e) => e.target.src = '/facilities/3.png'"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Consultation Banner -->
    <section class="services-consultation-banner">
      <div data-anim="reveal" class="services-consultation-banner-box">
        <h3 class="services-consultation-banner-title">
          Have a Custom Probiotics Formulation in Mind?
        </h3>
        <p class="services-consultation-banner-text">
          Our senior scientific team can evaluate your specifications and prepare stability trial protocols within 48 business hours.
        </p>
        <div class="services-consultation-banner-box-2">
          <router-link
            to="/contact"
            class="services-consultation-banner-link"
          >
            <span>Connect with Technical Team</span>
            <ArrowRight class="services-consultation-banner-icon" />
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePageAnimations } from '../composables/usePageAnimations'
import { services } from '../data/services'
import { CheckCircle2, ArrowRight } from 'lucide-vue-next'

const pageRoot = ref(null)
usePageAnimations(pageRoot)
</script>

<style lang="scss" scoped>
.services-page-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.services-page-header-box {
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

.services-page-header-row {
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

.services-page-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.services-page-header-label-2 {
  color: $white;
}

.services-page-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3rem;
    line-height: 1;
  }
}

.services-page-header-text {
  margin-top: 0.5rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba($white, 0.86);
}

.services-services-detailed {
  background-color: $slate-50;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.services-services-detailed-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 80rem;
  padding-left: 1rem;
  padding-right: 1rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 5rem;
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

.services-services-detailed-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  align-items: center;
  gap: 2rem;
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 1.75rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  @include sm {
    padding: 2.5rem;
  }
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 2.5rem;
  }
}

.services-services-detailed__content-column {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.25rem;
    margin-bottom: 0px;
  }
}

.services-services-detailed__content-column--m1 {
  @include lg {
    grid-column: span 7 / span 7;
  }
}

.services-services-detailed__content-column--m2 {
  @include lg {
    order: 2;
  }
}

.services-services-detailed__content-column-row {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  background-color: $blue-50;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.services-services-detailed__content-column-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  @include lg {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.services-services-detailed__content-column-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  color: $primary-600;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.services-services-detailed__content-column-text-2 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.services-services-detailed__content-column-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1.25rem;
  padding-top: 0.25rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.services-services-detailed__content-column-title-2 {
  margin-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.services-services-detailed__content-column-list {
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
  @include sm {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

.services-services-detailed__content-column-item {
  display: flex;
  align-items: flex-start;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.services-services-detailed__content-column-icon {
  margin-top: 0.125rem;
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $primary-600;
}

.services-services-detailed__content-column-title-3 {
  margin-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.services-services-detailed__content-column-list-2 {
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
  @include sm {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

.services-services-detailed__content-column-item-2 {
  display: flex;
  align-items: flex-start;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.services-services-detailed__content-column-icon-2 {
  margin-top: 0.125rem;
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $emerald-500;
}

.services-services-detailed__content-column-box-3 {
  padding-top: 0.75rem;
}

.services-services-detailed__content-column-link {
  display: inline-flex;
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
    background-color: $primary-700;
  }
}

.services-services-detailed__content-column-icon-3 {
  height: 1rem;
  width: 1rem;
}

.services-services-detailed__image-column {
  display: flex;
  align-items: center;
  justify-content: center;
}

.services-services-detailed__image-column--m1 {
  @include lg {
    grid-column: span 5 / span 5;
  }
}

.services-services-detailed__image-column--m2 {
  @include lg {
    order: 1;
  }
}

.services-services-detailed__image-column-card {
  width: 100%;
  max-width: 28rem;
  overflow: hidden;
  border-radius: 1rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.8);
  box-shadow: 0 10px 15px -3px rgba($black, 0.1), 0 4px 6px -4px rgba($black, 0.1);
  @include lg {
    max-width: 100%;
  }
}

.services-services-detailed__image-column-card--m1 {
  background-color: $white;
  padding: 0.75rem;
}

.services-services-detailed__image-column-card--m2 {
  background-color: $slate-100;
}

.services-services-detailed__image-column-img--m1 {
  height: auto;
  width: 100%;
  border-radius: 0.75rem;
  object-fit: contain;
}

.services-services-detailed__image-column-img--m2 {
  height: 18rem;
  width: 100%;
  object-fit: cover;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 500ms;
  .group:hover & {
    transform: scale(1.05);
  }
  @include sm {
    height: 20rem;
  }
  @include lg {
    height: 24rem;
  }
}

.services-consultation-banner {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.services-consultation-banner-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 64rem;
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

.services-consultation-banner-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

.services-consultation-banner-text {
  margin-left: auto;
  margin-right: auto;
  max-width: 36rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-600;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.services-consultation-banner-box-2 {
  padding-top: 0.5rem;
}

.services-consultation-banner-link {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $slate-900;
  padding-left: 1.75rem;
  padding-right: 1.75rem;
  padding-top: 0.875rem;
  padding-bottom: 0.875rem;
  font-weight: 700;
  color: $white;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    background-color: $slate-800;
  }
}

.services-consultation-banner-icon {
  height: 1rem;
  width: 1rem;
}
</style>
