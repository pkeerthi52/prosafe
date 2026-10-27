<template>
  <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
    <!-- Main Global Header -->
    <HeaderNavbar />

    <!-- Main Dynamic Route View -->
    <main class="flex-grow">
      <router-view />
    </main>

    <!-- Main Global Footer -->
    <FooterSection />

    <!-- Floating Action Quick Contact (WhatsApp / Call) -->
    <div class="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      <!-- Back to Top Button -->
      <button
        v-show="showBackToTop"
        @click="scrollToTop"
        class="w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white shadow-lg backdrop-blur-sm flex items-center justify-center transition transform hover:-translate-y-1 focus:outline-none"
        aria-label="Scroll to Top"
      >
        <ChevronUp class="w-5 h-5" />
      </button>

      <!-- Quick Call Button -->
      <a
        href="tel:+918184855888"
        class="w-13 h-13 p-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl flex items-center justify-center transition transform hover:scale-110 focus:outline-none ring-4 ring-emerald-500/20"
        aria-label="Quick Phone Call"
        title="Call Prosafe Biologicals"
      >
        <Phone class="w-6 h-6 animate-pulse" />
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import HeaderNavbar from './components/HeaderNavbar.vue'
import FooterSection from './components/FooterSection.vue'
import { ChevronUp, Phone } from 'lucide-vue-next'

const showBackToTop = ref(false)

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 400
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

