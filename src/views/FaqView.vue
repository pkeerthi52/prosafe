<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">F.A.Q</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Frequently Asked Questions</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          Get answers to common scientific, technical, and regulatory questions regarding probiotics and contract manufacturing.
        </p>
      </div>
    </div>

    <!-- FAQ Section -->
    <section class="py-16 bg-slate-50 min-h-[600px]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Search -->
        <div class="mb-10">
          <div class="relative">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search frequently asked questions..."
              class="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 bg-white shadow-sm text-sm"
            />
            <Search class="w-5 h-5 text-slate-400 absolute left-4 top-4" />
          </div>
        </div>

        <!-- Accordion List -->
        <div class="space-y-4">
          <div
            v-for="(faq, idx) in filteredFaqs"
            :key="idx"
            class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition"
          >
            <button
              @click="toggleFaq(idx)"
              class="w-full text-left p-6 flex items-center justify-between space-x-4 focus:outline-none"
            >
              <div class="flex items-center space-x-3">
                <span class="w-7 h-7 rounded-lg bg-blue-50 text-primary-600 text-xs font-bold flex items-center justify-center shrink-0">
                  {{ idx + 1 }}
                </span>
                <span class="text-base sm:text-lg font-bold text-slate-900">{{ faq.question }}</span>
              </div>
              <ChevronDown
                class="w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0"
                :class="{ 'rotate-180 text-primary-600': openIndices.includes(idx) }"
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
              <div v-show="openIndices.includes(idx)" class="px-6 pb-6 pt-3 text-slate-600 text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
                <div class="pl-0 sm:pl-10 space-y-3">
                  <span class="inline-block px-2.5 py-0.5 bg-blue-100 text-primary-700 text-[11px] font-bold rounded-md">
                    {{ faq.category }}
                  </span>

                  <div v-if="faq.paragraphs && faq.paragraphs.length" class="space-y-3">
                    <p v-for="(para, pIdx) in faq.paragraphs" :key="pIdx">
                      {{ para }}
                    </p>
                  </div>
                  <p v-else>{{ faq.answer }}</p>

                  <!-- Structured Bullet Signs Grid -->
                  <ul
                    v-if="faq.bullets && faq.bullets.length"
                    class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2"
                  >
                    <li
                      v-for="(item, bIdx) in faq.bullets"
                      :key="bIdx"
                      class="flex items-center space-x-2.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 text-slate-700 font-medium text-xs sm:text-sm"
                    >
                      <span class="w-2 h-2 rounded-full bg-primary-600 shrink-0"></span>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </transition>
          </div>
        </div>

        <!-- Fallback if no questions matched -->
        <div v-if="filteredFaqs.length === 0" class="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p class="text-slate-500 text-sm">No matching questions found.</p>
          <button
            @click="searchQuery = ''"
            class="mt-2 text-xs font-bold text-primary-600 underline"
          >
            Clear Search
          </button>
        </div>

        <!-- Contact Box -->
        <div class="mt-16 bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-3xl p-8 sm:p-10 text-center space-y-4">
          <h3 class="text-2xl font-bold">Still Have Unanswered Questions?</h3>
          <p class="text-blue-200 text-sm max-w-lg mx-auto">
            Our technical microbiology and regulatory consultants are available to assist with formulation viability questions.
          </p>
          <div class="pt-2">
            <router-link
              to="/contact"
              class="inline-block bg-white hover:bg-slate-100 text-primary-700 font-bold px-6 py-3 rounded-xl shadow transition"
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
import { faqs } from '../data/faqs'
import { Search, ChevronDown } from 'lucide-vue-next'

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

