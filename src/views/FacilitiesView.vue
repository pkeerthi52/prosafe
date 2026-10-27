<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">Facilities</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Our Manufacturing & Lab Facilities</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          Cutting-edge biotechnology infrastructure designed exclusively for probiotics development and sterile Blow-Fill-Seal packaging.
        </p>
      </div>
    </div>

    <!-- Facility Navigation Tabs -->
    <section class="py-12 bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap gap-2 justify-center">
          <button
            v-for="item in facilities"
            :key="item.id"
            @click="activeFacility = item.id"
            class="px-5 py-2.5 rounded-xl font-bold text-sm transition"
            :class="activeFacility === item.id ? 'bg-primary-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
          >
            {{ item.name }}
          </button>
        </div>
      </div>
    </section>

    <!-- Active Facility Detailed View -->
    <section class="py-16 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          v-for="item in currentFacilityList"
          :key="item.id"
          class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm"
        >
          <div class="lg:col-span-6 space-y-6">
            <span class="px-3 py-1 bg-blue-100 text-primary-700 rounded-full text-xs font-bold uppercase tracking-wider">
              {{ item.badge }}
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {{ item.name }}
            </h2>
            <p class="text-base font-semibold text-primary-600">
              {{ item.subtitle }}
            </p>
            <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
              {{ item.description }}
            </p>

            <div class="space-y-3 pt-2">
              <h4 class="font-bold text-slate-900 text-sm">Key Capabilities & Standards:</h4>
              <ul class="space-y-2 text-sm text-slate-700">
                <li v-for="(pt, idx) in item.points" :key="idx" class="flex items-start space-x-3">
                  <CheckCircle2 class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{{ pt }}</span>
                </li>
              </ul>
            </div>

            <div class="pt-4 flex flex-wrap gap-4">
              <router-link
                to="/contact"
                class="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow transition"
              >
                <span>Inquire About Production Slots</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
              <a
                href="/products/DOC-20200213-WA0055. (1).pdf"
                target="_blank"
                class="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-5 py-3 rounded-xl transition"
              >
                <Download class="w-4 h-4 text-slate-600" />
                <span>Download Tech Brochure</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-100 bg-slate-900">
              <img
                :src="item.image"
                :alt="item.name"
                class="w-full h-80 sm:h-96 object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Facility Highlights Grid -->
    <section class="py-20 bg-white border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Advanced Instrumentation</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            Engineered For Microbial Safety & Quality Control
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
            <h4 class="font-bold text-slate-900 text-base">Continuous Fermenters</h4>
            <p class="text-slate-600 text-xs leading-relaxed">
              Automated sanitary bioreactors with closed sterile steam-in-place (SIP) and clean-in-place (CIP) loops.
            </p>
          </div>
          <div class="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
            <h4 class="font-bold text-slate-900 text-base">Aseptic BFS Machinery</h4>
            <p class="text-slate-600 text-xs leading-relaxed">
              Sterile Blow-Fill-Seal system forming, filling and hermetically sealing liquid probiotic mini vials.
            </p>
          </div>
          <div class="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
            <h4 class="font-bold text-slate-900 text-base">Zone IVb Stability Testing</h4>
            <p class="text-slate-600 text-xs leading-relaxed">
              Climatic chambers simulating 40°C / 75% RH for rigorous tropical zone shelf-life certification.
            </p>
          </div>
          <div class="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
            <h4 class="font-bold text-slate-900 text-base">Class 100 Clean Zones</h4>
            <p class="text-slate-600 text-xs leading-relaxed">
              Multi-tiered HEPA air handling systems preventing any microbial cross-contamination during handling.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { facilities } from '../data/facilities'
import { CheckCircle2, ArrowRight, Download } from 'lucide-vue-next'

const activeFacility = ref('quality-control')

const currentFacilityList = computed(() => {
  return facilities.filter(f => f.id === activeFacility.value)
})
</script>

