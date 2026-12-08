<template>
  <div ref="pageRoot">
    <!-- Page Header -->
    <div class="faq-page-header">
      <div class="faq-page-header-box">
        <div data-anim="hero" class="faq-page-header-row">
          <router-link to="/" class="faq-page-header-link">Home</router-link>
          <span>/</span>
          <span class="faq-page-header-label-2">F.A.Q</span>
        </div>
        <h1 data-anim="hero" class="faq-page-header-title">Frequently Asked Questions</h1>
        <p data-anim="hero" class="faq-page-header-text">
          Get answers to common scientific, technical, and regulatory questions regarding probiotics and contract manufacturing.
        </p>
      </div>
    </div>

    <!-- FAQ Section -->
    <section class="faq-2">
      <div data-anim="reveal" class="faq-2-box">
        <!-- Search -->
        <div class="faq-2__search">
          <div class="faq-2__search-box">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search frequently asked questions..."
              class="faq-2__search-field"
            />
            <Search class="faq-2__search-icon" />
          </div>
        </div>

        <!-- Accordion List -->
        <div class="faq-2__accordion-list">
          <div
            v-for="(faq, idx) in filteredFaqs"
            :key="idx"
            class="faq-2__accordion-list-card shadow-xs"
          >
            <button
              @click="toggleFaq(idx)"
              class="faq-2__accordion-list-btn"
            >
              <div class="faq-2__accordion-list-row">
                <span class="faq-2__accordion-list-label">
                  {{ idx + 1 }}
                </span>
                <span class="faq-2__accordion-list-label-2">{{ faq.question }}</span>
              </div>
              <ChevronDown
                class="faq-2__accordion-list-icon"
                :class="{ 'faq-2__accordion-list-icon--m1': openIndices.includes(idx) }"
              />
            </button>

            <transition
              enter-active-class="transition duration-200 ease-out"
              enter-from-class="opacity-0 -translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-150 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <div v-show="openIndices.includes(idx)" class="faq-2__accordion-list-box-2">
                <div class="faq-2__accordion-list-box-3">
                  <span class="faq-2__accordion-list-label-3">
                    {{ faq.category }}
                  </span>

                  <div v-if="faq.paragraphs && faq.paragraphs.length" class="faq-2__accordion-list-box-4">
                    <p v-for="(para, pIdx) in faq.paragraphs" :key="pIdx">
                      {{ para }}
                    </p>
                  </div>
                  <p v-else>{{ faq.answer }}</p>

                  <!-- Structured Bullet Signs Grid -->
                  <ul
                    v-if="faq.bullets && faq.bullets.length"
                    class="faq-2__accordion-list__structured-bullet-signs"
                  >
                    <li
                      v-for="(item, bIdx) in faq.bullets"
                      :key="bIdx"
                      class="faq-2__accordion-list__structured-bullet-signs-item"
                    >
                      <span class="faq-2__accordion-list__structured-bullet-signs-label"></span>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </transition>
          </div>
        </div>

        <!-- Fallback if no questions matched -->
        <div v-if="filteredFaqs.length === 0" class="faq-2__fallback-if-no">
          <p class="faq-2__fallback-if-no-text">No matching questions found.</p>
          <button
            @click="searchQuery = ''"
            class="faq-2__fallback-if-no-btn"
          >
            Clear Search
          </button>
        </div>

        <!-- Contact Box -->
        <div class="faq-2__contact-box">
          <h3 class="faq-2__contact-box-title">Still Have Unanswered Questions?</h3>
          <p class="faq-2__contact-box-text">
            Our technical microbiology and regulatory consultants are available to assist with formulation viability questions.
          </p>
          <div class="faq-2__contact-box-box">
            <router-link
              to="/contact"
              class="faq-2__contact-box-link"
            >
              Contact Our Scientific Team
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { usePageAnimations } from '../composables/usePageAnimations'
import { faqs } from '../data/faqs'
import { Search, ChevronDown } from 'lucide-vue-next'

const pageRoot = ref(null)
usePageAnimations(pageRoot)

const searchQuery = ref('')
const openIndices = ref([0, 1]) // first two open by default

const toggleFaq = (idx) => {
  if (openIndices.value.includes(idx)) {
    openIndices.value = openIndices.value.filter(i => i !== idx)
  } else {
    openIndices.value.push(idx)
  }
}

const filteredFaqs = computed(() => {
  if (!searchQuery.value.trim()) return faqs
  const q = searchQuery.value.toLowerCase()
  return faqs.filter((f) => {
    const inQuestion = f.question.toLowerCase().includes(q)
    const inAnswer = (f.answer || '').toLowerCase().includes(q)
    const inParagraphs = (f.paragraphs || []).some((p) => p.toLowerCase().includes(q))
    const inBullets = (f.bullets || []).some((b) => b.toLowerCase().includes(q))
    return inQuestion || inAnswer || inParagraphs || inBullets
  })
})
</script>

<style lang="scss" scoped>
.faq-page-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.faq-page-header-box {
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

.faq-page-header-row {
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

.faq-page-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.faq-page-header-label-2 {
  color: $white;
}

.faq-page-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3rem;
    line-height: 1;
  }
}

.faq-page-header-text {
  margin-top: 0.5rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba($white, 0.86);
}

.faq-2 {
  min-height: 600px;
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.faq-2-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 56rem;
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

.faq-2__search {
  margin-bottom: 2.5rem;
}

.faq-2__search-box {
  position: relative;
}

.faq-2__search-field {
  width: 100%;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 0.875rem;
  padding-bottom: 0.875rem;
  padding-left: 3rem;
  padding-right: 1rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600, 0 1px 2px 0 rgba($black, 0.05);
  }
}

.faq-2__search-icon {
  position: absolute;
  left: 1rem;
  top: 1rem;
  height: 1.25rem;
  width: 1.25rem;
  color: $slate-400;
}

.faq-2__accordion-list {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.faq-2__accordion-list-card {
  overflow: hidden;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.faq-2__accordion-list-btn {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  text-align: left;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 1rem;
  }
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
}

.faq-2__accordion-list-row {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.faq-2__accordion-list-label {
  display: flex;
  height: 1.75rem;
  width: 1.75rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  background-color: $blue-50;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  color: $primary-600;
}

.faq-2__accordion-list-label-2 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
  @include sm {
    font-size: 1.125rem;
    line-height: 1.75rem;
  }
}

.faq-2__accordion-list-icon {
  height: 1.25rem;
  width: 1.25rem;
  flex-shrink: 0;
  color: $slate-400;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

.faq-2__accordion-list-icon--m1 {
  transform: rotate(180deg);
  color: $primary-600;
}

.faq-2__accordion-list-box-2 {
  border-top-width: 1px;
  border-color: $slate-100;
  background-color: rgba($slate-50, 0.5);
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-bottom: 1.5rem;
  padding-top: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.faq-2__accordion-list-box-3 {
  padding-left: 0px;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
  @include sm {
    padding-left: 2.5rem;
  }
}

.faq-2__accordion-list-label-3 {
  display: inline-block;
  border-radius: 0.375rem;
  background-color: $blue-100;
  padding-left: 0.625rem;
  padding-right: 0.625rem;
  padding-top: 0.125rem;
  padding-bottom: 0.125rem;
  font-size: 11px;
  font-weight: 700;
  color: $primary-700;
}

.faq-2__accordion-list-box-4 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.faq-2__accordion-list__structured-bullet-signs {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 0.625rem;
  padding-top: 0.5rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.faq-2__accordion-list__structured-bullet-signs-item {
  display: flex;
  align-items: center;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.8);
  background-color: $white;
  padding-left: 0.875rem;
  padding-right: 0.875rem;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 500;
  color: $slate-700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.625rem;
  }
  @include sm {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

.faq-2__accordion-list__structured-bullet-signs-label {
  height: 0.5rem;
  width: 0.5rem;
  flex-shrink: 0;
  border-radius: 9999px;
  background-color: $primary-600;
}

.faq-2__fallback-if-no {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
  text-align: center;
}

.faq-2__fallback-if-no-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-500;
}

.faq-2__fallback-if-no-btn {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  color: $primary-600;
  text-decoration-line: underline;
}

.faq-2__contact-box {
  margin-top: 4rem;
  border-radius: 1.5rem;
  background-image: linear-gradient(to bottom right, $blue-900, $slate-900 );
  padding: 2rem;
  text-align: center;
  color: $white;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
  @include sm {
    padding: 2.5rem;
  }
}

.faq-2__contact-box-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
}

.faq-2__contact-box-text {
  margin-left: auto;
  margin-right: auto;
  max-width: 32rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $blue-200;
}

.faq-2__contact-box-box {
  padding-top: 0.5rem;
}

.faq-2__contact-box-link {
  display: inline-block;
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
    background-color: $slate-100;
  }
}
</style>
