<template>
  <div ref="pageRoot">
    <!-- Page Header -->
    <div class="gallery-page-header">
      <div class="gallery-page-header-box">
        <div data-anim="hero" class="gallery-page-header-row">
          <router-link to="/" class="gallery-page-header-link">Home</router-link>
          <span>/</span>
          <span class="gallery-page-header-label-2">Gallery</span>
        </div>
        <h1 data-anim="hero" class="gallery-page-header-title">Plant & Equipment Gallery</h1>
        <p data-anim="hero" class="gallery-page-header-text">
          A visual walkthrough of our biotechnology fermentation equipment, aseptic Blow-Fill-Seal machines, and analytical labs.
        </p>
      </div>
    </div>

    <!-- Category Filter -->
    <section class="gallery-category-filter shadow-xs">
      <div class="gallery-category-filter-row">
        <button
          v-for="cat in galleryCategories"
          :key="cat"
          @click="selectedCategory = cat"
          class="gallery-category-filter-btn"
          :class="selectedCategory === cat ? 'gallery-category-filter-btn--m1' : 'gallery-category-filter-btn--m2'"
        >
          {{ cat }}
        </button>
      </div>
    </section>

    <!-- Gallery Grid -->
    <section class="gallery-gallery-grid">
      <div class="gallery-gallery-grid-box">
        <div data-anim="stagger" class="gallery-gallery-grid-grid">
          <div
            v-for="item in filteredGallery"
            :key="item.id"
            data-anim-item
            class="gallery-gallery-grid-card card-hover group"
            @click="activeLightbox = item"
          >
            <div class="gallery-gallery-grid-box-2">
              <img
                :src="item.image"
                :alt="item.title"
                loading="lazy"
                class="gallery-gallery-grid-img"
              />
              <div class="gallery-gallery-grid-overlay">
                <span class="gallery-gallery-grid-label">
                  <Maximize2 class="gallery-gallery-grid-icon" />
                  <span>Click to Enlarge</span>
                </span>
              </div>
            </div>

            <div class="gallery-gallery-grid-box-3">
              <h3 class="gallery-gallery-grid-title">
                {{ item.title }}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div
      v-if="activeLightbox"
      class="gallery-lightbox-modal"
      @click="activeLightbox = null"
    >
      <div
        class="gallery-lightbox-modal-card"
        @click.stop
      >
        <button
          @click="activeLightbox = null"
          class="gallery-lightbox-modal-btn"
          aria-label="Close Preview"
        >
          <X class="gallery-lightbox-modal-icon" />
        </button>

        <div class="gallery-lightbox-modal-row">
          <img
            :src="activeLightbox.image"
            :alt="activeLightbox.title"
            class="gallery-lightbox-modal-img"
          />
        </div>

        <div class="gallery-lightbox-modal-box">
          <span class="gallery-lightbox-modal-label">
            {{ activeLightbox.category }}
          </span>
          <h3 class="gallery-lightbox-modal-title">{{ activeLightbox.title }}</h3>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { usePageAnimations } from '../composables/usePageAnimations'
import { galleryItems, galleryCategories } from '../data/gallery'
import { Maximize2, X } from 'lucide-vue-next'

const pageRoot = ref(null)
const selectedCategory = ref(galleryCategories[0])
const activeLightbox = ref(null)
usePageAnimations(pageRoot, () => selectedCategory.value)

const filteredGallery = computed(() => {
  return galleryItems.filter(g => g.category === selectedCategory.value)
})
</script>

<style lang="scss" scoped>
.gallery-page-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.gallery-page-header-box {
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

.gallery-page-header-row {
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

.gallery-page-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.gallery-page-header-label-2 {
  color: $white;
}

.gallery-page-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3rem;
    line-height: 1;
  }
}

.gallery-page-header-text {
  margin-top: 0.5rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba($white, 0.86);
}

.gallery-category-filter {
  position: sticky;
  top: 5rem;
  z-index: 30;
  border-bottom-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 1.25rem;
  padding-bottom: 1.25rem;
}

.gallery-category-filter-row {
  margin-left: auto;
  margin-right: auto;
  display: flex;
  max-width: 80rem;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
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

.gallery-category-filter-btn {
  border-radius: 0.75rem;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.gallery-category-filter-btn--m1 {
  background-color: $primary-600;
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
}

.gallery-category-filter-btn--m2 {
  background-color: $slate-100;
  color: $slate-700;
  &:hover {
    background-color: $slate-200;
  }
}

.gallery-gallery-grid {
  min-height: 500px;
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.gallery-gallery-grid-box {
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

.gallery-gallery-grid-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1.5rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @include lg {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.gallery-gallery-grid-card {
  cursor: pointer;
  overflow: hidden;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
}

.gallery-gallery-grid-box-2 {
  position: relative;
  height: 14rem;
  overflow: hidden;
  background-color: $slate-100;
}

.gallery-gallery-grid-img {
  display: block;
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 450ms cubic-bezier(0.4, 0, 0.2, 1);
  .group:hover & {
    transform: scale(1.06);
  }
}

.gallery-gallery-grid-overlay {
  position: absolute;
  inset: 0px;
  display: flex;
  align-items: flex-end;
  background-image: linear-gradient(to top, rgba($slate-950, 0.8), transparent, transparent );
  padding: 1rem;
  opacity: 0;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  .group:hover & {
    opacity: 1;
  }
}

.gallery-gallery-grid-label {
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $white;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.25rem;
  }
}

.gallery-gallery-grid-icon {
  height: 0.875rem;
  width: 0.875rem;
}

.gallery-gallery-grid-box-3 {
  padding: 0.875rem 1rem;
  text-align: center;
}

.gallery-gallery-grid-title {
  font-size: 0.9375rem;
  line-height: 1.35rem;
  font-weight: 700;
  color: $slate-900;
  transition: color 150ms ease;
  .group:hover & {
    color: $primary-600;
  }
}

.gallery-lightbox-modal {
  position: fixed;
  inset: 0px;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba($slate-950, 0.9);
  padding: 1rem;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}

.gallery-lightbox-modal-card {
  position: relative;
  width: 100%;
  max-width: 48rem;
  overflow: hidden;
  border-radius: 1.5rem;
  background-color: $white;
  box-shadow: 0 25px 50px -12px rgba($black, 0.25);
}

.gallery-lightbox-modal-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  display: flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: rgba($slate-900, 0.7);
  color: $white;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $slate-900;
  }
}

.gallery-lightbox-modal-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.gallery-lightbox-modal-row {
  display: flex;
  max-height: 70vh;
  align-items: center;
  justify-content: center;
  background-color: $slate-950;
}

.gallery-lightbox-modal-img {
  max-height: 70vh;
  width: auto;
  object-fit: contain;
}

.gallery-lightbox-modal-box {
  background-color: $white;
  padding: 1.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
}

.gallery-lightbox-modal-label {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.gallery-lightbox-modal-title {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}
</style>
