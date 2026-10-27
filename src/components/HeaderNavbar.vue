<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 transition-all">
    <!-- Top Announcement & Contact Bar -->
    <div class="hidden lg:block bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-slate-300 text-xs py-2 px-6">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex items-center space-x-6">
          <div class="flex items-center space-x-1.5">
            <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span class="text-slate-200 font-medium">WHO-GMP & Schedule M Certified Facility</span>
          </div>
          <div class="flex items-center space-x-2 text-slate-300">
            <MapPin class="w-3.5 h-3.5 text-blue-400" />
            <span>Mallepalle, Kondapur (M), Sangareddy, Telangana</span>
          </div>
        </div>

        <div class="flex items-center space-x-6">
          <a href="tel:+918184855888" class="flex items-center space-x-2 text-slate-200 hover:text-white transition">
            <Phone class="w-3.5 h-3.5 text-blue-400" />
            <span>+91 818 485 5888</span>
          </a>
          <a href="mailto:info@prosafebiologicals.com" class="flex items-center space-x-2 text-slate-200 hover:text-white transition">
            <Mail class="w-3.5 h-3.5 text-blue-400" />
            <span>info@prosafebiologicals.com</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Main Navigation Bar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-3 group">
          <img src="/prosafelogo.png" alt="Prosafe Biologicals Logo" class="h-14 w-auto object-contain transition group-hover:scale-105" />
        </router-link>

        <!-- Desktop Navigation Links -->
        <nav class="hidden lg:flex items-center space-x-1 xl:space-x-2">
          <router-link
            to="/"
            class="px-3 py-2 rounded-lg text-sm font-semibold transition"
            :class="isActive('/') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
          >
            Home
          </router-link>

          <router-link
            to="/about"
            class="px-3 py-2 rounded-lg text-sm font-semibold transition"
            :class="isActive('/about') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
          >
            About Us
          </router-link>

          <router-link
            to="/facilities"
            class="px-3 py-2 rounded-lg text-sm font-semibold transition"
            :class="isActive('/facilities') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
          >
            Facilities
          </router-link>

          <router-link
            to="/services"
            class="px-3 py-2 rounded-lg text-sm font-semibold transition"
            :class="isActive('/services') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
          >
            Services
          </router-link>

          <!-- Products Dropdown -->
          <div class="relative group" @mouseenter="isProductDropdownOpen = true" @mouseleave="isProductDropdownOpen = false">
            <router-link
              to="/products"
              class="px-3 py-2 rounded-lg text-sm font-semibold inline-flex items-center space-x-1 transition"
              :class="route.path.startsWith('/products') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
            >
              <span>Products</span>
              <ChevronDown class="w-4 h-4 transition-transform group-hover:rotate-180" />
            </router-link>

            <!-- Dropdown Menu -->
            <div
              v-show="isProductDropdownOpen"
              class="absolute left-0 mt-1 w-64 rounded-xl bg-white shadow-xl border border-slate-100 p-2 z-50 transform transition-all duration-200"
            >
              <div class="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">Human Health</div>
              <router-link
                to="/products?category=Drugs"
                class="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-primary-600"
                @click="isProductDropdownOpen = false"
              >
                Drugs (Therapeutic Probiotics)
              </router-link>
              <router-link
                to="/products?category=Nutraceuticals"
                class="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-primary-600"
                @click="isProductDropdownOpen = false"
              >
                Nutraceuticals & Prebiotics
              </router-link>

              <div class="my-1 border-t border-slate-100"></div>
              <div class="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">Other Divisions</div>
              <router-link
                to="/products?category=Animal Health"
                class="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-primary-600"
                @click="isProductDropdownOpen = false"
              >
                Animal Health (Aqua / Vet)
              </router-link>
              <router-link
                to="/products?category=Agriculture"
                class="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-primary-600"
                @click="isProductDropdownOpen = false"
              >
                Agriculture & Soil Probiotics
              </router-link>
            </div>
          </div>

          <router-link
            to="/gallery"
            class="px-3 py-2 rounded-lg text-sm font-semibold transition"
            :class="isActive('/gallery') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
          >
            Gallery
          </router-link>

          <router-link
            to="/careers"
            class="px-3 py-2 rounded-lg text-sm font-semibold transition"
            :class="isActive('/careers') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
          >
            Careers
          </router-link>

          <router-link
            to="/faq"
            class="px-3 py-2 rounded-lg text-sm font-semibold transition"
            :class="isActive('/faq') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
          >
            F.A.Q
          </router-link>

          <router-link
            to="/contact"
            class="px-3 py-2 rounded-lg text-sm font-semibold transition"
            :class="isActive('/contact') ? 'text-primary-600 bg-blue-50' : 'text-slate-700 hover:text-primary-600 hover:bg-slate-50'"
          >
            Contact
          </router-link>
        </nav>

        <!-- CTA Action Button -->
        <div class="hidden lg:flex items-center space-x-3">
          <router-link
            to="/contact"
            class="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
          >
            <span>Partner With Us</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>

        <!-- Mobile Menu Toggle Button -->
        <div class="flex lg:hidden items-center">
          <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="p-2 rounded-xl text-slate-700 hover:text-primary-600 hover:bg-slate-100 transition focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
            <X v-else class="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer Navigation -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-show="isMobileMenuOpen" class="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-2 pb-6 space-y-1">
        <router-link
          to="/"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          Home
        </router-link>
        <router-link
          to="/about"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          About Us
        </router-link>
        <router-link
          to="/facilities"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          Facilities
        </router-link>
        <router-link
          to="/services"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          Services
        </router-link>
        <router-link
          to="/products"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          Products Catalogue
        </router-link>
        <router-link
          to="/gallery"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          Plant & Equipment Gallery
        </router-link>
        <router-link
          to="/careers"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          Careers
        </router-link>
        <router-link
          to="/faq"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          Frequently Asked Questions
        </router-link>
        <router-link
          to="/contact"
          class="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-blue-50 hover:text-primary-600"
          @click="isMobileMenuOpen = false"
        >
          Contact Us
        </router-link>

        <div class="pt-4 border-t border-slate-100 flex flex-col space-y-3">
          <a href="tel:+918184855888" class="flex items-center space-x-3 text-slate-700 px-3 py-2 rounded-lg bg-slate-50 text-sm font-medium">
            <Phone class="w-4 h-4 text-primary-600" />
            <span>+91 818 485 5888</span>
          </a>
          <router-link
            to="/contact"
            class="text-center w-full bg-blue-600 text-white font-semibold py-3 rounded-xl shadow"
            @click="isMobileMenuOpen = false"
          >
            Request Quotation
          </router-link>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
  Menu,
  X
} from 'lucide-vue-next'

const route = useRoute()
const isMobileMenuOpen = ref(false)
const isProductDropdownOpen = ref(false)

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

