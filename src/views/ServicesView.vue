<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">Services</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Contract & Manufacturing Services</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          From strain conceptualization to high-speed commercial packaging, we power the world's leading probiotic brands.
        </p>
      </div>
    </div>

    <!-- Services Detailed Section -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div
          v-for="(service, index) in services"
          :key="service.id"
          class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white p-7 sm:p-10 rounded-3xl border border-slate-200 shadow-sm"
        >
          <!-- Content Column (~60% on desktop) -->
          <div
            :class="[
              'lg:col-span-7',
              index % 2 === 1 ? 'lg:order-2' : ''
            ]"
            class="space-y-5"
          >
            <div class="inline-flex items-center space-x-2 bg-blue-50 text-primary-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <span>Service 0{{ index + 1 }}</span>
            </div>

            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {{ service.title }}
            </h2>

            <p class="text-sm sm:text-base font-semibold text-primary-600">
              {{ service.subtitle }}
            </p>

            <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
              {{ service.description }}
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div>
                <h4 class="font-bold text-slate-900 text-sm mb-2.5">Key Deliverables:</h4>
                <ul class="space-y-2 text-xs sm:text-sm text-slate-600">
                  <li v-for="(del, dIdx) in service.deliverables" :key="dIdx" class="flex items-start space-x-2">
                    <CheckCircle2 class="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                    <span>{{ del }}</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 class="font-bold text-slate-900 text-sm mb-2.5">Advantages:</h4>
                <ul class="space-y-2 text-xs sm:text-sm text-slate-600">
                  <li v-for="(feat, fIdx) in service.features" :key="fIdx" class="flex items-start space-x-2">
                    <CheckCircle2 class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{{ feat }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="pt-3">
              <router-link
                to="/contact"
                class="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow transition"
              >
                <span>Request Custom Quote</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
            </div>
          </div>

          <!-- Image Column (~40% on desktop) -->
          <div
            :class="[
              'lg:col-span-5',
              index % 2 === 1 ? 'lg:order-1' : ''
            ]"
            class="flex items-center justify-center"
          >
            <div
              class="w-full max-w-md lg:max-w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 group"
              :class="service.imageFit === 'contain' ? 'bg-white p-3' : 'bg-slate-100'"
            >
              <img
                :src="service.image"
                :alt="service.title"
                :class="service.imageFit === 'contain'
                  ? 'w-full h-auto object-contain rounded-xl'
                  : 'w-full h-72 sm:h-80 lg:h-96 object-cover group-hover:scale-105 transition duration-500'"
                @error="(e) => e.target.src = '/facilities/3.png'"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Consultation Banner -->
    <section class="py-16 bg-white border-t border-slate-200">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Have a Custom Probiotics Formulation in Mind?
        </h3>
        <p class="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
          Our senior scientific team can evaluate your specifications and prepare stability trial protocols within 48 business hours.
        </p>
        <div class="pt-2">
          <router-link
            to="/contact"
            class="inline-flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-7 py-3.5 rounded-xl transition"
          >
            <span>Connect with Technical Team</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { services } from '../data/services'
import { CheckCircle2, ArrowRight } from 'lucide-vue-next'
</script>

