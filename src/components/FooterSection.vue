<template>
  <footer class="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Main Footer Content (2-Column Balanced & Neatly Arranged) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800 items-start">
        <!-- Left Column: About Prosafe, Badges, Social -->
        <div class="lg:col-span-7 space-y-5">
          <!-- Logo & Brand Name -->
          <div class="flex items-center space-x-3.5">
            <div class="bg-white p-2.5 rounded-xl inline-block shadow-sm">
              <img src="/prosafelogo.png" alt="Prosafe Biologicals" class="h-10 w-auto object-contain" />
            </div>
            <div>
              <span class="block text-xl font-bold text-white tracking-tight">Prosafe Biologicals</span>
              <span class="block text-xs text-blue-400 font-semibold tracking-wide">Ensuring A Healthier Tomorrow</span>
            </div>
          </div>

          <!-- Description -->
          <p class="text-sm text-slate-400 leading-relaxed max-w-2xl">
            Prosafe Biologicals LLP, established under the visionary leadership of Dr. Anil Babu Korrapati, is a premier biotechnology pioneer specializing in research, development, and mass manufacturing of stable, high-potency probiotics for human health, nutraceuticals, animal wellness, and agriculture.
          </p>

          <!-- Key Highlights Badges -->
          <div class="flex flex-wrap gap-2 pt-1">
            <span class="px-3 py-1 bg-slate-800/90 text-blue-300 text-xs font-semibold rounded-lg border border-slate-700/70">
              WHO-GMP Certified
            </span>
            <span class="px-3 py-1 bg-slate-800/90 text-blue-300 text-xs font-semibold rounded-lg border border-slate-700/70">
              Schedule M Compliant
            </span>
            <span class="px-3 py-1 bg-slate-800/90 text-blue-300 text-xs font-semibold rounded-lg border border-slate-700/70">
              Blow-Fill-Seal (BFS) Clean Facility
            </span>
            <span class="px-3 py-1 bg-slate-800/90 text-emerald-400 text-xs font-semibold rounded-lg border border-slate-700/70">
              Exports to 10+ Global Markets
            </span>
          </div>

          <!-- Social Links -->
          <div class="pt-2 flex items-center space-x-3">
            <a
              href="https://www.linkedin.com/in/prosafe-biologicals-63b629263"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition"
              aria-label="LinkedIn"
            >
              <Linkedin class="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com/ProsafeBiologi1"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-500 text-slate-300 hover:text-white flex items-center justify-center transition"
              aria-label="Twitter / X"
            >
              <Twitter class="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/prosafe_biologicals"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition"
              aria-label="Instagram"
            >
              <Instagram class="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/profile.html?id=100090103101893"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-700 text-slate-300 hover:text-white flex items-center justify-center transition"
              aria-label="Facebook"
            >
              <Facebook class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Right Column: Headquarters & Manufacturing Plant Card -->
        <div class="lg:col-span-5">
          <div class="bg-slate-800/50 rounded-2xl p-6 sm:p-7 border border-slate-700/80 shadow-sm space-y-4">
            <h3 class="text-white text-sm font-bold uppercase tracking-wider border-l-2 border-blue-500 pl-2.5">
              Headquarters & Manufacturing Plant
            </h3>

            <div class="space-y-3.5 text-sm text-slate-300">
              <div class="flex items-start space-x-3">
                <MapPin class="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span class="leading-relaxed text-slate-300">
                  Sy. No.: 237/EE/1, Mallepalle (V), G.P Kondapur (M), Sangareddy Dist., Telangana - 502295, India
                </span>
              </div>

              <div class="flex items-center space-x-3">
                <Phone class="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+918184855888" class="hover:text-white transition font-medium text-slate-200">
                  +91 818 485 5888
                </a>
              </div>

              <div class="flex items-center space-x-3">
                <Mail class="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:info@prosafebiologicals.com" class="hover:text-white transition font-medium text-slate-200">
                  info@prosafebiologicals.com
                </a>
              </div>

              <div class="flex items-center space-x-3 text-xs text-slate-400 pt-2 border-t border-slate-700/60">
                <Clock class="w-4 h-4 text-blue-400 shrink-0" />
                <span>Working Hours: Mon - Sat: 9:00 AM - 6:00 PM IST</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>
          &copy; {{ currentYear }} Prosafe Biologicals LLP. All rights reserved.
        </div>
        <div class="flex items-center space-x-4 sm:space-x-6 text-slate-400">
          <span>WHO-GMP Compliant</span>
          <span>&bull;</span>
          <span>Schedule M Certified</span>
          <span>&bull;</span>
          <span>BFS Aseptic Clean Facility</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Linkedin,
  Twitter,
  Instagram,
  Facebook
} from 'lucide-vue-next'

const currentYear = computed(() => new Date().getFullYear())
</script>
