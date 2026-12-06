<template>
  <div class="app">
    <!-- Main Global Header -->
    <HeaderNavbar />

    <!-- Main Dynamic Route View -->
    <main class="app-main-dynamic-route">
      <router-view />
    </main>

    <!-- Main Global Footer -->
    <FooterSection />

    <!-- Floating Action Quick Contact (WhatsApp / Call) -->
    <div class="app-floating-action-quick">
      <!-- Back to Top Button -->
      <button
        v-show="showBackToTop"
        @click="scrollToTop"
        class="app-floating-action-quick__back-to-top"
        aria-label="Scroll to Top"
      >
        <ChevronUp class="app-floating-action-quick__back-to-top-icon" />
      </button>

      <!-- Quick Call Button -->
      <a
        href="tel:+918184855888"
        class="app-floating-action-quick__quick-call-button w-13 h-13"
        aria-label="Quick Phone Call"
        title="Call Prosafe Biologicals"
      >
        <Phone class="app-floating-action-quick__quick-call-button-icon" />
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

<style lang="scss" scoped>
.app {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  background-color: $slate-50;
  font-family: Inter, system-ui, sans-serif;
  color: $slate-900;
}

.app-main-dynamic-route {
  flex-grow: 1;
}

.app-floating-action-quick {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 40;
  display: flex;
  flex-direction: column;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.app-floating-action-quick__back-to-top {
  display: flex;
  height: 2.75rem;
  width: 2.75rem;
  transform: none;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: rgba($slate-900, 0.8);
  color: $white;
  box-shadow: 0 10px 15px -3px rgba($black, 0.1), 0 4px 6px -4px rgba($black, 0.1);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    transform: translateY(-0.25rem);
    background-color: $slate-900;
  }
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
}

.app-floating-action-quick__back-to-top-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.app-floating-action-quick__quick-call-button {
  display: flex;
  transform: none;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $emerald-500;
  padding: 0.75rem;
  color: $white;
  box-shadow: 0 0 0 0px $white, 0 0 0 4px rgba($emerald-500, 0.2), 0 20px 25px -5px rgba($black, 0.1), 0 8px 10px -6px rgba($black, 0.1);
  box-shadow: 0 0 0 0px $white, 0 0 0 4px rgba($emerald-500, 0.2), 0 20px 25px -5px rgba($black, 0.1), 0 8px 10px -6px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    transform: scale(1.1);
    background-color: $emerald-600;
  }
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
}

.app-floating-action-quick__quick-call-button-icon {
  height: 1.5rem;
  width: 1.5rem;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
