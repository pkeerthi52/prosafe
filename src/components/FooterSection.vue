<template>
  <footer class="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
        <!-- Col 1: About Prosafe -->
        <div class="lg:col-span-2 space-y-4">
          <div class="flex items-center space-x-3">
            <div class="bg-white p-2 rounded-xl inline-block shadow-sm">
              <img src="/prosafelogo.png" alt="Prosafe Biologicals" class="h-10 w-auto object-contain" />
            </div>
            <div>
              <span class="block text-lg font-bold text-white tracking-tight">Prosafe Biologicals</span>
              <span class="block text-xs text-blue-400 font-medium">Ensuring A Healthier Tomorrow</span>
            </div>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed pr-6">
            Prosafe Biologicals LLP, established under the visionary leadership of Dr. Anil Babu Korrapati, is a premier biotechnology pioneer specializing in research, development, and mass manufacturing of stable, high-potency probiotics for human health, nutraceuticals, animal wellness, and agriculture.
          </p>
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

        <!-- Col 2: Quick Links -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-blue-500 pl-2">Quick Links</h3>
          <ul class="space-y-2.5 text-sm">
            <li>
              <router-link to="/" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Home</span>
              </router-link>
            </li>
            <li>
              <router-link to="/about" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>About Company</span>
              </router-link>
            </li>
            <li>
              <router-link to="/facilities" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Facilities & Plant</span>
              </router-link>
            </li>
            <li>
              <router-link to="/services" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Contract Services</span>
              </router-link>
            </li>
            <li>
              <router-link to="/gallery" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Equipment Gallery</span>
              </router-link>
            </li>
            <li>
              <router-link to="/careers" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Careers & Jobs</span>
              </router-link>
            </li>
            <li>
              <router-link to="/faq" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>FAQ Knowledgebase</span>
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Col 3: Products Portfolio -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-blue-500 pl-2">Featured Formulations</h3>
          <ul class="space-y-2.5 text-sm">
            <li>
              <router-link to="/products/proflora-gg" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Proflora GG</span>
              </router-link>
            </li>
            <li>
              <router-link to="/products/prospor" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Prospor BFS 2B</span>
              </router-link>
            </li>
            <li>
              <router-link to="/products/spoci-suspension" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Spoci Suspension</span>
              </router-link>
            </li>
            <li>
              <router-link to="/products/probirise" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Probirise Synbiotic</span>
              </router-link>
            </li>
            <li>
              <router-link to="/products/prorena" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Prorena Renal Care</span>
              </router-link>
            </li>
            <li>
              <router-link to="/products/enterovor-2" class="hover:text-blue-400 transition flex items-center space-x-1.5">
                <span>&rsaquo;</span> <span>Enterovor 4 Billion</span>
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Col 4: Contact & Facility -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-blue-500 pl-2">Headquarters & Plant</h3>
          <div class="space-y-3 text-sm text-slate-400">
            <div class="flex items-start space-x-3">
              <MapPin class="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <span>Sy. No.: 237/EE/1, Mallepalle (V), G.P Kondapur (M), Sangareddy Dist., Telangana, India</span>
            </div>
            <div class="flex items-center space-x-3">
              <Phone class="w-4 h-4 text-blue-400 shrink-0" />
              <a href="tel:+918184855888" class="hover:text-white transition">+91 818 485 5888</a>
            </div>
            <div class="flex items-center space-x-3">
              <Mail class="w-4 h-4 text-blue-400 shrink-0" />
              <a href="mailto:info@prosafebiologicals.com" class="hover:text-white transition">info@prosafebiologicals.com</a>
            </div>
            <div class="pt-2">
              <span class="inline-block px-3 py-1 bg-slate-800 rounded-full text-xs text-blue-300 font-medium border border-slate-700">
                Exports to 10+ Global Markets
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>
          &copy; {{ currentYear }} Prosafe Biologicals LLP. All rights reserved.
        </div>
        <div class="flex items-center space-x-6">
          <span>WHO-GMP Compliant</span>
          <span>&bull;</span>
          <span>Schedule M Certified</span>
          <span>&bull;</span>
          <span>Blow-Fill-Seal (BFS) Clean Facility</span>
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
  Linkedin,
  Twitter,
  Instagram,
  Facebook
} from 'lucide-vue-next'

const currentYear = computed(() => new Date().getFullYear())
</script>
