<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden py-20 lg:py-28">
      <!-- Background decorative glow -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(2,76,199,0.25),transparent_60%)] pointer-events-none"></div>
      <div class="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <!-- Left Column Content -->
          <div class="lg:col-span-5 space-y-6">
            <div class="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-400/30 text-blue-300 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Pioneering Probiotics Biotechnology</span>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Ensuring A Healthier Tomorrow Through
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-200">
                Advanced Probiotics
              </span>
            </h1>

            <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Prosafe Biologicals is a premier manufacturer and contract partner in India, crafting clinically proven, shelf-stable probiotic formulations with aseptic Blow-Fill-Seal (BFS) technology and pharmaceutical-grade purity.
            </p>

            <!-- Key Points -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs sm:text-sm text-slate-200">
              <div class="flex items-center space-x-2">
                <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WHO-GMP Certified</span>
              </div>
              <div class="flex items-center space-x-2">
                <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Aseptic BFS Liquids</span>
              </div>
              <div class="flex items-center space-x-2">
                <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Exports to 10+ Nations</span>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-wrap gap-3.5 pt-2">
              <router-link
                to="/products"
                class="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-0.5 text-sm"
              >
                <span>Explore Formulations</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>

              <router-link
                to="/contact"
                class="inline-flex items-center space-x-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-semibold px-5 py-3 rounded-xl backdrop-blur-md transition text-sm"
              >
                <span>Request Quote</span>
              </router-link>
            </div>
          </div>

          <!-- Right Column: Introduction Video Player (Expanded & Arranged Neatly) -->
          <div class="lg:col-span-7 relative">
            <!-- Ambient Glow Behind Video -->
            <div class="absolute -inset-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 rounded-3xl blur-xl opacity-35"></div>

            <div class="relative rounded-3xl bg-slate-900/95 ring-1 ring-white/15 p-2 sm:p-3 shadow-2xl backdrop-blur-2xl">
              <!-- Video Header Bar -->
              <div class="flex items-center justify-between px-3 py-2 bg-slate-950/80 rounded-t-2xl border-b border-slate-800/80 mb-2">
                <div class="flex items-center space-x-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span class="text-xs font-bold text-white tracking-wide">Prosafe Biologicals &mdash; Corporate Introduction</span>
                </div>
                <div class="flex items-center space-x-2 text-slate-400">
                  <span class="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold text-[10px] tracking-wider uppercase">HD Video</span>
                  <a
                    href="https://drive.google.com/file/d/14jIvtQXE3k_SNV7M0Fj72HgotUxFWcWx/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hover:text-white transition flex items-center space-x-1 text-xs text-slate-400 hover:text-blue-300"
                    title="Open in Google Drive"
                  >
                    <ExternalLink class="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <!-- High-Definition Responsive Video Frame (16:9) -->
              <div class="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-inner">
                <iframe
                  src="https://drive.google.com/file/d/14jIvtQXE3k_SNV7M0Fj72HgotUxFWcWx/preview"
                  class="w-full h-full border-0 rounded-2xl"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowfullscreen
                  title="Prosafe Biologicals Introduction Video"
                ></iframe>
              </div>

              <!-- Video Footer Bar -->
              <div class="pt-2.5 pb-1 px-3 flex items-center justify-between text-xs text-slate-400">
                <div class="flex items-center space-x-2">
                  <PlayCircle class="w-4 h-4 text-blue-400 shrink-0" />
                  <span class="text-slate-300 font-medium">World-Class R&D, Fermentation & BFS Cleanroom Facility</span>
                </div>
                <div class="hidden sm:flex items-center space-x-1 text-emerald-400 font-semibold text-[11px]">
                  <span>Sangareddy, Telangana</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Metrics Ribbon -->
    <section class="bg-white border-b border-slate-100 py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          <div class="pt-4 lg:pt-0">
            <div class="text-3xl sm:text-4xl font-extrabold text-primary-600 tracking-tight">100M+</div>
            <p class="text-sm font-medium text-slate-600 mt-1">Single-Dose Vials Produced</p>
          </div>
          <div class="pt-4 lg:pt-0">
            <div class="text-3xl sm:text-4xl font-extrabold text-primary-600 tracking-tight">WHO-GMP</div>
            <p class="text-sm font-medium text-slate-600 mt-1">Schedule M Compliant Facility</p>
          </div>
          <div class="pt-4 lg:pt-0">
            <div class="text-3xl sm:text-4xl font-extrabold text-primary-600 tracking-tight">10+</div>
            <p class="text-sm font-medium text-slate-600 mt-1">Export Partner Countries</p>
          </div>
          <div class="pt-4 lg:pt-0">
            <div class="text-3xl sm:text-4xl font-extrabold text-primary-600 tracking-tight">100%</div>
            <p class="text-sm font-medium text-slate-600 mt-1">Spore Viability & Purity Tested</p>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section Teaser -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Image Block -->
          <div class="lg:col-span-5 relative">
            <div class="rounded-3xl overflow-hidden shadow-2xl bg-white border border-slate-100 p-2">
              <img
                src="/chairman400.png"
                alt="Dr. Anil Babu Korrapati, Chairman of Prosafe Biologicals"
                class="w-full h-auto object-cover rounded-2xl"
              />
            </div>
            <div class="mt-4 text-center lg:text-left bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <h4 class="font-bold text-slate-900 text-lg">Dr. Anil Babu Korrapati</h4>
              <p class="text-xs text-primary-600 font-semibold uppercase tracking-wider">Chairman & Founder</p>
              <p class="text-xs text-slate-500 mt-1">Former Scientist at Indian Immunologicals, ICGEB & Virchow Biotech</p>
            </div>
          </div>

          <!-- Right Content Block -->
          <div class="lg:col-span-7 space-y-6">
            <div class="inline-flex items-center space-x-2 text-primary-600 text-sm font-bold uppercase tracking-wider">
              <Sparkles class="w-4 h-4" />
              <span>About Prosafe Biologicals</span>
            </div>

            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              A Trusted Pioneer in High-Potency Probiotic Solutions
            </h2>

            <p class="text-slate-600 leading-relaxed">
              Established in November 2016 under the visionary guidance of Dr. Anil Babu Korrapati, Prosafe Biologicals has rapidly grown into a cornerstone manufacturer in the biotech and life sciences sector. Having pre-defined research standards, our facility in Sangareddy District, Telangana, manufactures world-class probiotic solutions.
            </p>

            <p class="text-slate-600 leading-relaxed">
              Our presence spans throughout India and stretches globally to nations including the <strong>USA, New Zealand, Kazakhstan, Philippines, Vietnam, Nepal, Sri Lanka, and Bangladesh</strong>.
            </p>

            <!-- Key pillars -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-start space-x-3">
                <Award class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Quality-First Philosophy</h4>
                  <p class="text-xs text-slate-500 mt-1">Multi-stage testing for microbial limits, genetic integrity and thermal stability.</p>
                </div>
              </div>
              <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-start space-x-3">
                <ShieldCheck class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Aseptic Automation</h4>
                  <p class="text-xs text-slate-500 mt-1">Blow-Fill-Seal lines for zero-particulate single-serve liquid vials.</p>
                </div>
              </div>
            </div>

            <div class="pt-4">
              <router-link
                to="/about"
                class="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-bold text-sm"
              >
                <span>Read Full Company Profile & Vision</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Divisions Overview -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Diverse Applications</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Probiotic Capabilities
          </h2>
          <p class="text-slate-600 text-base">
            We formulate and manufacture live probiotic solutions across key therapeutic and nutritional divisions.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Card 1 -->
          <div class="bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200 card-hover space-y-4">
            <div class="w-12 h-12 rounded-xl bg-blue-100 text-primary-600 flex items-center justify-center">
              <Pill class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-slate-900">Human Health Drugs</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Sterile liquid Bacillus clausii oral vials, enteric capsules, and synbiotics designed for clinical antibiotic recovery.
            </p>
            <router-link to="/products?category=Drugs" class="inline-flex items-center space-x-1.5 text-primary-600 font-bold text-sm">
              <span>View Drug Formulations</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </router-link>
          </div>

          <!-- Card 2 -->
          <div class="bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200 card-hover space-y-4">
            <div class="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <HeartPulse class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-slate-900">Nutraceuticals</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Functional dietary supplements, chewables, effervescent powders, and probiotic drops fortified with essential minerals.
            </p>
            <router-link to="/products?category=Nutraceuticals" class="inline-flex items-center space-x-1.5 text-emerald-600 font-bold text-sm">
              <span>View Nutraceuticals</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </router-link>
          </div>

          <!-- Card 3 -->
          <div class="bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200 card-hover space-y-4">
            <div class="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Fish class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-slate-900">Animal Health & Aqua</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Microbial feeds and water bioremediation formulas for aquaculture ponds, poultry farms, and dairy herds.
            </p>
            <router-link to="/products?category=Animal Health" class="inline-flex items-center space-x-1.5 text-amber-600 font-bold text-sm">
              <span>Explore Animal Health</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </router-link>
          </div>

          <!-- Card 4 -->
          <div class="bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200 card-hover space-y-4">
            <div class="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Sprout class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-slate-900">Agro-Biotechnology</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              Eco-safe nitrogen-fixing and phosphorus-solubilizing biological soil conditioners that revive agricultural ecosystems.
            </p>
            <router-link to="/products?category=Agriculture" class="inline-flex items-center space-x-1.5 text-indigo-600 font-bold text-sm">
              <span>Explore Agriculture</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products Showcase -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Product Showcase</div>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              Popular Formulations & Pack Shots
            </h2>
          </div>
          <router-link
            to="/products"
            class="mt-4 md:mt-0 inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-bold text-sm"
          >
            <span>View All {{ products.length }} Formulations</span>
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="product in featuredProducts"
            :key="product.id"
            class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-hover flex flex-col justify-between"
          >
            <div>
              <div class="p-6 bg-slate-100/60 flex items-center justify-center h-60 relative">
                <span class="absolute top-4 left-4 px-2.5 py-1 bg-blue-600 text-white text-xs font-semibold rounded-md shadow-sm">
                  {{ product.category }}
                </span>
                <span class="absolute top-4 right-4 text-xs font-medium text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                  {{ product.badge }}
                </span>
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="max-h-52 w-auto object-contain transition duration-300 hover:scale-105"
                  @error="(e) => e.target.src = '/newprod/1.png'"
                />
              </div>

              <div class="p-6 space-y-3">
                <h3 class="text-xl font-bold text-slate-900">{{ product.name }}</h3>
                <p class="text-xs font-semibold text-primary-600">{{ product.genericName }}</p>
                <p class="text-slate-600 text-sm line-clamp-2 leading-relaxed">
                  {{ product.summary }}
                </p>
              </div>
            </div>

            <div class="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
              <router-link
                :to="`/products/${product.slug}`"
                class="inline-flex items-center space-x-1.5 text-primary-600 hover:text-primary-700 font-bold text-sm"
              >
                <span>Full Specifications</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
              <router-link
                to="/contact"
                class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-primary-600 transition"
              >
                Inquire
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Facilities & Technological Edge -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-6 space-y-6">
            <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Manufacturing Superiority</div>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              State-of-the-Art Aseptic Blow-Fill-Seal (BFS) Infrastructure
            </h2>
            <p class="text-slate-600 leading-relaxed">
              Our advanced facility in Telangana operates continuous Class 100 / Grade A aseptic filling machines. Blow-Fill-Seal ensures that mini vials are formed, filled with live probiotic spore suspension, and sealed in a single continuous cycle without human touch.
            </p>

            <ul class="space-y-3 text-slate-700 text-sm">
              <li class="flex items-center space-x-3">
                <div class="w-6 h-6 rounded-full bg-blue-100 text-primary-600 flex items-center justify-center shrink-0">
                  <Check class="w-3.5 h-3.5" />
                </div>
                <span>Zero particulate contamination with Grade A continuous laminar airflow</span>
              </li>
              <li class="flex items-center space-x-3">
                <div class="w-6 h-6 rounded-full bg-blue-100 text-primary-600 flex items-center justify-center shrink-0">
                  <Check class="w-3.5 h-3.5" />
                </div>
                <span>Thermal stability profiling under stringent ICH Zone IVb conditions</span>
              </li>
              <li class="flex items-center space-x-3">
                <div class="w-6 h-6 rounded-full bg-blue-100 text-primary-600 flex items-center justify-center shrink-0">
                  <Check class="w-3.5 h-3.5" />
                </div>
                <span>Automated continuous industrial fermenters with digital DO & pH tracking</span>
              </li>
            </ul>

            <div class="pt-4 flex items-center space-x-4">
              <router-link
                to="/facilities"
                class="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow transition"
              >
                <span>Tour Our Facilities</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
              <router-link
                to="/gallery"
                class="inline-flex items-center space-x-2 text-slate-700 hover:text-primary-600 font-semibold px-4 py-3 rounded-xl transition"
              >
                <span>View Equipment Gallery</span>
              </router-link>
            </div>
          </div>

          <div class="lg:col-span-6 grid grid-cols-2 gap-4">
            <div class="rounded-2xl overflow-hidden shadow-md">
              <img src="/facilities/1.png" alt="Prosafe Quality Control" class="w-full h-52 object-cover hover:scale-105 transition" />
            </div>
            <div class="rounded-2xl overflow-hidden shadow-md">
              <img src="/facilities/2.png" alt="Prosafe Quality Assurance" class="w-full h-52 object-cover hover:scale-105 transition" />
            </div>
            <div class="rounded-2xl overflow-hidden shadow-md">
              <img src="/facilities/3.png" alt="Prosafe Manufacturing Plant" class="w-full h-52 object-cover hover:scale-105 transition" />
            </div>
            <div class="rounded-2xl overflow-hidden shadow-md">
              <img src="/facilities/4.png" alt="Prosafe R&D" class="w-full h-52 object-cover hover:scale-105 transition" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Client Trust Section -->
    <section class="py-16 bg-slate-50 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 class="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
          Trusted By Leading Pharmaceutical & Healthcare Brands Globally
        </h3>

        <!-- Logos Grid -->
        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 items-center justify-center opacity-85">
          <div
            v-for="i in 16"
            :key="i"
            class="bg-white p-3 rounded-xl border border-slate-200 shadow-xs flex items-center justify-center h-16 hover:opacity-100 transition"
          >
            <img
              :src="`/clients/${i}.PNG`"
              :alt="`Client Partner ${i}`"
              class="max-h-10 w-auto object-contain grayscale hover:grayscale-0 transition"
              @error="(e) => e.target.style.display = 'none'"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Call To Action -->
    <section class="py-20 bg-gradient-to-r from-blue-700 via-primary-600 to-indigo-800 text-white relative overflow-hidden">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Ready to Develop or Scale Your Probiotics Line?
        </h2>
        <p class="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto">
          From turnkey contract manufacturing to customized multi-strain private label formulations, Prosafe is your reliable biotechnology manufacturing partner.
        </p>
        <div class="pt-4 flex flex-wrap justify-center gap-4">
          <router-link
            to="/contact"
            class="bg-white hover:bg-slate-100 text-primary-700 font-bold px-8 py-4 rounded-xl shadow-lg transition transform hover:-translate-y-0.5"
          >
            Schedule a Technical Consultation
          </router-link>
          <a
            href="tel:+918184855888"
            class="bg-blue-900/60 hover:bg-blue-900 text-white border border-blue-400/40 font-bold px-8 py-4 rounded-xl backdrop-blur-sm transition"
          >
            Call Us: +91 818 485 5888
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { products } from '../data/products'
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Award,
  ShieldCheck,
  Pill,
  HeartPulse,
  Fish,
  Sprout,
  Check,
  ExternalLink,
  PlayCircle
} from 'lucide-vue-next'

const featuredProducts = computed(() => products.slice(0, 6))
</script>

