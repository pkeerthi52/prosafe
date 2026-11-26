<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden py-10 sm:py-12 lg:py-14">
      <!-- Background decorative glow -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(2,76,199,0.28),transparent_60%)] pointer-events-none"></div>
      <div class="absolute -right-24 -bottom-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -left-24 top-1/2 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 min-[700px]:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          <!-- Left: Concise Responsive Copy & Actions -->
          <div class="min-[700px]:col-span-7 text-left space-y-4 sm:space-y-5">
            <div class="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-400/30 text-blue-300 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
              <span>Pioneering Probiotics Biotechnology</span>
            </div>

            <h1 class="text-2xl sm:text-3xl md:text-[2rem] lg:text-[2.6rem] xl:text-5xl font-extrabold tracking-tight leading-[1.14] text-white">
              Next Generation Probiotics
              <span class="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-200 mt-1">
                for the Overall Human Health
              </span>
            </h1>

            <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Prosafe Biologicals develops and manufactures clinically backed probiotic formulations—from strain selection to finished dosage forms—for healthcare and wellness brands worldwide.
            </p>

            <!-- Key Highlights -->
            <div class="flex flex-wrap items-center gap-x-4 lg:gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-200">
              <div class="flex items-center space-x-1.5">
                <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WHO-GMP &amp; ISO 9001:2015</span>
              </div>
              <div class="flex items-center space-x-1.5">
                <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Aseptic BFS Facility</span>
              </div>
              <div class="flex items-center space-x-1.5">
                <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Exports to 17+ Nations</span>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <router-link
                to="/products"
                class="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-0.5 text-xs sm:text-sm"
              >
                <span>Explore Formulations</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>

              <router-link
                to="/contact"
                class="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl backdrop-blur-md transition transform hover:-translate-y-0.5 text-xs sm:text-sm"
              >
                <span>Request Quote</span>
              </router-link>

              <button
                type="button"
                @click="showVideoModal = true"
                class="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl shadow-lg shadow-sky-500/30 transition transform hover:-translate-y-0.5 text-xs sm:text-sm group"
              >
                <span class="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-white/20 group-hover:bg-white/30 transition">
                  <Play class="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white text-white ml-0.5" />
                </span>
                <span>Watch Video</span>
              </button>
            </div>
          </div>

          <!-- Right: Biotechnology Hero Visual -->
          <div class="min-[700px]:col-span-5">
            <div class="relative max-w-md min-[700px]:max-w-full mx-auto">
              <!-- Soft ambient halo behind image -->
              <div class="absolute -inset-2 bg-gradient-to-tr from-blue-600/25 via-sky-400/15 to-indigo-500/20 rounded-3xl blur-xl pointer-events-none"></div>

              <div class="relative rounded-2xl overflow-hidden border border-sky-400/20 shadow-2xl shadow-blue-950/70 bg-slate-950/60">
                <img
                  src="/hero-products.jpg"
                  alt="Prosafe Biologicals probiotic formulations and product range"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  class="w-full aspect-video object-cover"
                />
                <!-- Subtle floating pill badge -->
                <div class="absolute top-3 right-3 inline-flex items-center space-x-1.5 bg-slate-900/80 backdrop-blur-md border border-sky-400/30 text-sky-200 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide shadow-lg">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>WHO-GMP &bull; 100M+ Vials</span>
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
            <div class="text-3xl sm:text-4xl font-extrabold text-primary-600 tracking-tight">17+</div>
            <p class="text-sm font-medium text-slate-600 mt-1">Export Partner Countries</p>
          </div>
          <div class="pt-4 lg:pt-0">
            <div class="text-3xl sm:text-4xl font-extrabold text-primary-600 tracking-tight">6+</div>
            <p class="text-sm font-medium text-slate-600 mt-1">Probiotic Dosage Forms</p>
          </div>
          <div class="pt-4 lg:pt-0">
            <div class="text-3xl sm:text-4xl font-extrabold text-primary-600 tracking-tight">100%</div>
            <p class="text-sm font-medium text-slate-600 mt-1">Viability &amp; Stability Tested</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Divisions Overview (4 Active Divisions) -->
    <section class="py-20 bg-[#f5f2ec]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div class="text-primary-600 text-xs font-bold uppercase tracking-widest">Our Capabilities</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What We Formulate &amp; Manufacture
          </h2>
          <p class="text-slate-600 text-sm leading-relaxed">
            Prosafe engineers live probiotic solutions across four specialised divisions — from clinical formulations to custom private-label manufacturing.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="cat in categoryCards"
            :key="cat.key"
            class="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm card-hover group flex flex-col space-y-4" v-reveal="'fade-up'"
          >
            <div :class="cat.iconBg" class="w-14 h-14 rounded-full flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <component :is="cat.icon" class="w-7 h-7" :class="cat.iconColor" />
            </div>

            <h3 class="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors leading-snug">
              {{ cat.label }}
            </h3>

            <p class="text-slate-600 text-sm leading-relaxed flex-1">
              {{ cat.description }}
            </p>

            <router-link
              :to="cat.link"
              :class="cat.btnColor"
              class="inline-flex items-center justify-center space-x-2 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 shadow-sm w-fit mt-1"
            >
              <span>Learn More</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products Showcase -->
    <section class="py-12 sm:py-14 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Product Showcase</div>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              Popular Formulations &amp; Pack Shots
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
    <section class="py-12 sm:py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-6 space-y-6">
            <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Manufacturing Superiority</div>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              State-of-the-Art Aseptic Blow-Fill-Seal (BFS) Infrastructure
            </h2>
            <p class="text-slate-600 leading-relaxed">
              Our purpose-built facility in Telangana operates automated Blow-Fill-Seal (BFS), syrup-filling, sachet, capsule, and tablet lines under strict Class 100 / Grade A aseptic controls — delivering shelf-stable probiotic formulations across multiple dosage forms under one roof.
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
                <span>Automated oral liquid, syrup, sachet, capsule &amp; tablet manufacturing lines</span>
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
            <div class="rounded-2xl overflow-hidden shadow-md group cursor-pointer">
              <img src="/facilities/1.png" alt="Prosafe Quality Control" class="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div class="rounded-2xl overflow-hidden shadow-md group cursor-pointer">
              <img src="/facilities/2.png" alt="Prosafe Quality Assurance" class="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div class="rounded-2xl overflow-hidden shadow-md group cursor-pointer">
              <img src="/facilities/3.png" alt="Prosafe Manufacturing Plant" class="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div class="rounded-2xl overflow-hidden shadow-md group cursor-pointer">
              <img src="/facilities/4.png" alt="Prosafe R&D" class="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- We Deal With — Different Dosage Forms (Movable Left/Right Carousel) -->
    <section
      class="pt-8 pb-12 bg-gradient-to-b from-blue-50/50 via-white to-blue-50/40 border-t border-slate-200"
      @mouseenter="pauseDosageAutoplay"
      @mouseleave="startDosageAutoplay"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-6 space-y-1.5">
          <div class="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary-600 text-xs font-bold uppercase tracking-widest">
            Different Dosage Forms
          </div>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            We Deal With
          </h2>
          <p class="text-slate-600 text-sm">
            Versatile probiotic manufacturing across eight specialized dosage formats — engineered for stability and easy administration.
          </p>
        </div>

        <div class="relative flex items-center">
          <!-- Left Arrow -->
          <button
            type="button"
            aria-label="Previous dosage form"
            @click="prevDosage"
            class="absolute left-0 sm:-left-3 z-10 w-10 h-10 rounded-full bg-slate-800/85 hover:bg-primary-600 text-white flex items-center justify-center shadow-md transition"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <!-- Movable Dosage Forms Track -->
          <div class="overflow-hidden w-full mx-10 sm:mx-12 py-3">
            <div
              class="flex items-start"
              :class="dosageTransition ? 'transition-transform duration-500 ease-in-out' : ''"
              :style="{ transform: `translateX(-${dosageIndex * (100 / visibleDosages)}%)` }"
            >
              <div
                v-for="(item, idx) in loopedDosageForms"
                :key="`${item.label}-${idx}`"
                class="shrink-0 flex flex-col items-center text-center px-3 group"
                :style="{ width: `${100 / visibleDosages}%` }"
              >
                <router-link to="/products" class="flex flex-col items-center space-y-3 focus:outline-none">
                  <div class="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-white border-2 border-blue-100 group-hover:border-primary-500 shadow-[0_8px_24px_rgba(15,23,42,0.08)] group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-2 overflow-hidden">
                    <img
                      :src="item.image"
                      :alt="item.label"
                      loading="lazy"
                      class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <span class="text-sm sm:text-base font-bold text-slate-800 group-hover:text-primary-600 transition-colors leading-tight">
                    {{ item.label }}
                  </span>
                </router-link>
              </div>
            </div>
          </div>

          <!-- Right Arrow -->
          <button
            type="button"
            aria-label="Next dosage form"
            @click="nextDosage"
            class="absolute right-0 sm:-right-3 z-10 w-10 h-10 rounded-full bg-slate-800/85 hover:bg-primary-600 text-white flex items-center justify-center shadow-md transition"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>

    <!-- Client Trust Section (Always Full Color) -->
    <section class="py-16 bg-slate-50 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 class="text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
          Trusted By Leading Pharmaceutical &amp; Healthcare Brands Globally
        </h3>

        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 items-center justify-center">
          <div
            v-for="i in 16"
            :key="i"
            class="bg-white p-3 rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 flex items-center justify-center h-16 transition-all duration-300"
          >
            <img
              :src="`/clients/${i}.PNG`"
              :alt="`Client Partner ${i}`"
              class="max-h-10 w-auto object-contain transition-transform duration-300 hover:scale-105"
              @error="(e) => e.target.style.display = 'none'"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Our Certifications — Clean Badge Medallion Carousel (Bottom of Home Page) -->
    <section
      class="py-14 sm:py-16 bg-white border-t border-slate-200"
      @mouseenter="pauseCertAutoplay"
      @mouseleave="startCertAutoplay"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest mb-1">Quality &amp; Regulatory Standards</p>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Our Certifications</h2>
        </div>

        <div class="relative flex items-center">
          <!-- Left Arrow -->
          <button
            type="button"
            aria-label="Previous certification"
            @click="prevCert"
            class="absolute left-0 sm:-left-3 z-10 w-10 h-10 rounded-full bg-slate-700/80 hover:bg-primary-600 text-white flex items-center justify-center shadow-md transition"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <!-- Carousel Viewport -->
          <div class="overflow-hidden w-full mx-8 sm:mx-10 py-3">
            <div
              class="flex items-center"
              :class="certTransition ? 'transition-transform duration-700 ease-in-out' : ''"
              :style="{ transform: `translateX(-${certIndex * (100 / visibleCerts)}%)` }"
            >
              <div
                v-for="(cert, idx) in loopedCertifications"
                :key="`${cert.title}-${idx}`"
                class="shrink-0 flex items-center justify-center px-3 sm:px-4"
                :style="{ width: `${100 / visibleCerts}%` }"
              >
                <div
                  class="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-white border-4 border-white shadow-[0_8px_28px_rgba(15,23,42,0.12)] flex items-center justify-center p-1.5 overflow-hidden hover:scale-105 transition-transform duration-300"
                  :title="cert.title"
                >
                  <img
                    :src="cert.image"
                    :alt="cert.title"
                    loading="lazy"
                    class="w-full h-full object-contain rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Right Arrow -->
          <button
            type="button"
            aria-label="Next certification"
            @click="nextCert"
            class="absolute right-0 sm:-right-3 z-10 w-10 h-10 rounded-full bg-slate-400/80 hover:bg-primary-600 text-white flex items-center justify-center shadow-md transition"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>

    <!-- Customer Reviews — Seamless 3-Card Auto-Advancing Carousel -->
    <section
      class="py-16 sm:py-20 bg-slate-50 border-t border-slate-200"
      @mouseenter="pauseReviewAutoplay"
      @mouseleave="startReviewAutoplay"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div class="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary-600 text-xs font-bold uppercase tracking-widest">
            Our Customers
          </div>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Our Customers Say
          </h2>
          <p class="text-slate-500 text-sm">
            Real experiences from customers trusting Prosafe Biologicals probiotics every day.
          </p>
        </div>

        <div class="relative flex items-center">
          <!-- Left Arrow -->
          <button
            type="button"
            aria-label="Previous review"
            @click="prevReview"
            class="hidden sm:flex absolute -left-3 lg:-left-5 z-10 w-10 h-10 rounded-full bg-white hover:bg-primary-600 text-slate-600 hover:text-white border border-slate-200 hover:border-primary-600 items-center justify-center shadow-md transition"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>

          <!-- Carousel Viewport -->
          <div class="overflow-hidden w-full sm:mx-6 py-2">
            <div
              class="flex items-stretch"
              :class="reviewTransition ? 'transition-transform duration-500 ease-in-out' : ''"
              :style="{ transform: `translateX(-${reviewIndex * (100 / visibleReviews)}%)` }"
            >
              <div
                v-for="(review, idx) in loopedReviews"
                :key="`${review.name}-${idx}`"
                class="shrink-0 px-3 flex flex-col"
                :style="{ width: `${100 / visibleReviews}%` }"
              >
                <!-- Speech Bubble Card -->
                <div class="relative bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:shadow-lg transition-all duration-300 p-7 flex-1 flex flex-col justify-between min-h-[210px]">
                  <div>
                    <div class="flex items-center justify-between mb-4">
                      <div class="flex items-center space-x-1" aria-label="5 out of 5 stars">
                        <Star
                          v-for="n in 5"
                          :key="n"
                          class="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      </div>
                      <Quote class="w-6 h-6 text-blue-100 shrink-0" />
                    </div>
                    <p class="text-slate-600 text-sm leading-relaxed">
                      {{ review.text }}
                    </p>
                  </div>
                  <!-- Speech bubble pointer tail -->
                  <div class="w-4 h-4 bg-white border-r border-b border-slate-200/80 rotate-45 absolute -bottom-2 left-8"></div>
                </div>

                <!-- Reviewer Profile -->
                <div class="flex items-center space-x-3.5 mt-6 pl-3">
                  <div class="w-12 h-12 rounded-full bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-white shadow-md flex items-center justify-center text-primary-600 font-extrabold text-sm shrink-0">
                    {{ review.initials }}
                  </div>
                  <div>
                    <h4 class="text-base font-bold text-slate-900 leading-tight">{{ review.name }}</h4>
                    <p class="text-xs font-medium text-slate-500 mt-0.5">{{ review.role }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Arrow -->
          <button
            type="button"
            aria-label="Next review"
            @click="nextReview"
            class="hidden sm:flex absolute -right-3 lg:-right-5 z-10 w-10 h-10 rounded-full bg-white hover:bg-primary-600 text-slate-600 hover:text-white border border-slate-200 hover:border-primary-600 items-center justify-center shadow-md transition"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>

        <!-- Dot Indicators -->
        <div class="flex items-center justify-center space-x-2 mt-8">
          <button
            v-for="(review, idx) in customerReviews"
            :key="review.name"
            type="button"
            :aria-label="`Go to review by ${review.name}`"
            @click="goToReview(idx)"
            class="h-2 rounded-full transition-all duration-300"
            :class="(reviewIndex % customerReviews.length) === idx
              ? 'w-7 bg-primary-600'
              : 'w-2 bg-slate-300 hover:bg-slate-400'"
          ></button>
        </div>
      </div>
    </section>

    <!-- Video Modal (Mobile & Desktop Optimized) -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="showVideoModal"
          class="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
          @click.self="showVideoModal = false"
        >
          <div class="absolute inset-0 bg-slate-950/90 backdrop-blur-md" @click="showVideoModal = false"></div>

          <div class="relative w-full max-w-4xl z-10 rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
            <!-- Modal Header -->
            <div class="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-white/10 gap-3">
              <span class="text-white text-xs sm:text-sm font-semibold truncate">
                Prosafe Biologicals — Corporate Video
              </span>
              <div class="flex items-center space-x-2 shrink-0">
                <a
                  href="https://drive.google.com/file/d/14jIvtQXE3k_SNV7M0Fj72HgotUxFWcWx/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center space-x-1.5 text-sky-300 hover:text-white bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 px-2.5 py-1.5 rounded-lg transition text-xs font-semibold"
                >
                  <ExternalLink class="w-3.5 h-3.5" />
                  <span>Open Fullscreen</span>
                </a>
                <button
                  type="button"
                  @click="showVideoModal = false"
                  class="inline-flex items-center space-x-1 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 px-2.5 py-1.5 rounded-lg transition text-xs font-semibold"
                >
                  <X class="w-4 h-4" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <!-- Responsive 16:9 Video Iframe (removed ?autoplay=1 so mobile browsers don't freeze playback) -->
            <div class="relative w-full aspect-video min-h-[220px] sm:min-h-[380px] bg-black">
              <iframe
                v-if="showVideoModal"
                src="https://drive.google.com/file/d/14jIvtQXE3k_SNV7M0Fj72HgotUxFWcWx/preview"
                class="absolute inset-0 w-full h-full border-0"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowfullscreen
                title="Prosafe Biologicals Introduction Video"
              ></iframe>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, markRaw, onMounted, onBeforeUnmount } from 'vue'
import { products } from '../data/products'
import {
  ArrowRight,
  CheckCircle2,
  Pill,
  HeartPulse,
  Check,
  Play,
  ExternalLink,
  X,
  Stethoscope,
  Tag,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote
} from 'lucide-vue-next'

const showVideoModal = ref(false)

const popularProductIds = [
  'bacilumax-suspension',
  'enterovar-plus',
  'enterobion',
  'verispore-syrup',
  'lee-biotic-forte',
  'floraguard',
  'combiflora-gg-dry-syrup',
  'prospore-plus',
  'gutlogic-mom'
]

const featuredProducts = computed(() => {
  const byId = new Map(products.map((p) => [p.id, p]))
  return popularProductIds.map((id) => byId.get(id)).filter(Boolean)
})

const certifications = [
  { image: '/certifications/fssai.jpg', title: 'FSSAI Licensed' },
  { image: '/certifications/glp.jpg', title: 'GLP Quality System' },
  { image: '/certifications/who-gmp.jpg', title: 'WHO-GMP Certified' },
  { image: '/certifications/halal.jpg', title: '100% Halal Certified' },
  { image: '/certifications/haccp.jpg', title: 'HACCP Certified' },
  { image: '/certifications/iso-9001.jpg', title: 'ISO 9001:2015 Certified' }
]

// ---- Seamless Auto-Advancing Medallion Carousel (shows 5 on desktop, 4 on tablet, 2 on mobile) ----
const loopedCertifications = [...certifications, ...certifications]
const certIndex = ref(0)
const certTransition = ref(true)
const visibleCerts = ref(5)
let certTimer = null

function updateVisibleCerts() {
  if (typeof window === 'undefined') return
  const w = window.innerWidth
  visibleCerts.value = w >= 1024 ? 5 : w >= 640 ? 4 : 2
}

// Slide badges one slot to the LEFT
function nextCert() {
  certTransition.value = true
  certIndex.value += 1
  if (certIndex.value >= certifications.length) {
    setTimeout(() => {
      certTransition.value = false
      certIndex.value = 0
    }, 700)
  }
}

// Slide badges one slot to the RIGHT
function prevCert() {
  if (certIndex.value <= 0) {
    certTransition.value = false
    certIndex.value = certifications.length
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        certTransition.value = true
        certIndex.value -= 1
      })
    })
  } else {
    certTransition.value = true
    certIndex.value -= 1
    if (certIndex.value === 0) {
      setTimeout(() => {
        certTransition.value = false
        certIndex.value = certifications.length
      }, 700)
    }
  }
}

function startCertAutoplay() {
  pauseCertAutoplay()
  // Automatically advance carousel every 3 seconds
  certTimer = setInterval(nextCert, 3000)
}

function pauseCertAutoplay() {
  if (certTimer) {
    clearInterval(certTimer)
    certTimer = null
  }
}

// ---- Seamless Auto-Advancing Customer Reviews Carousel (shows 3 on desktop, 2 on tablet, 1 on mobile) ----
const customerReviews = [
  {
    name: 'Balraju',
    initials: 'BR',
    role: 'Client',
    text: 'I have been using different brands of probiotics and can say for sure that Prosafe probiotics is the best one with the best performance.'
  },
  {
    name: 'K. Narayana',
    initials: 'KN',
    role: 'Client',
    text: 'I have used Prosafe probiotics for about 3 months. I got rid of my seasonal allergies, which appear every year. It helped me with constipation, as well.'
  },
  {
    name: 'Karthik',
    initials: 'KT',
    role: 'Client',
    text: "I remember my mum's frustration when we couldn't find a probiotic that worked. She was skeptical of every manufacturer until we tried Prosafe—it was life changing!"
  },
  {
    name: 'Rajesh Joshi',
    initials: 'RJ',
    role: 'Client',
    text: 'We have been taking probiotics every day for more than two years. We are very happy with this way of supplements and recommend it to our relatives.'
  }
]

const loopedReviews = [...customerReviews, ...customerReviews]
const reviewIndex = ref(0)
const reviewTransition = ref(true)
const visibleReviews = ref(3)
let reviewTimer = null
let reviewResetTimeout = null

function updateVisibleReviews() {
  if (typeof window === 'undefined') return
  const w = window.innerWidth
  visibleReviews.value = w >= 1024 ? 3 : w >= 640 ? 2 : 1
}

function nextReview() {
  if (reviewResetTimeout) {
    clearTimeout(reviewResetTimeout)
    reviewResetTimeout = null
  }
  reviewTransition.value = true
  reviewIndex.value += 1
  if (reviewIndex.value >= customerReviews.length) {
    reviewResetTimeout = setTimeout(() => {
      reviewTransition.value = false
      reviewIndex.value = 0
    }, 520)
  }
}

function prevReview() {
  if (reviewResetTimeout) {
    clearTimeout(reviewResetTimeout)
    reviewResetTimeout = null
  }
  if (reviewIndex.value <= 0) {
    reviewTransition.value = false
    reviewIndex.value = customerReviews.length
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        reviewTransition.value = true
        reviewIndex.value -= 1
      })
    })
  } else {
    reviewTransition.value = true
    reviewIndex.value -= 1
  }
}

function goToReview(idx) {
  if (reviewResetTimeout) {
    clearTimeout(reviewResetTimeout)
    reviewResetTimeout = null
  }
  reviewTransition.value = true
  reviewIndex.value = idx
}

function startReviewAutoplay() {
  pauseReviewAutoplay()
  // Advance one card every 3 seconds; pauses on hover for comfortable reading
  reviewTimer = setInterval(nextReview, 3000)
}

function pauseReviewAutoplay() {
  if (reviewTimer) {
    clearInterval(reviewTimer)
    reviewTimer = null
  }
}

// ---- Seamless Movable Dosage Forms Carousel ("We Deal With") ----
const dosageForms = [
  { label: 'Syrups', image: '/products/popular/verispore-syrup.jpg' },
  { label: 'Suspension', image: '/products/popular/bacilumax-suspension.jpg' },
  { label: 'Dry Syrup', image: '/products/popular/combiflora-gg-dry-syrup.jpg' },
  { label: 'Capsules', image: '/products/popular/lee-biotic-forte.jpg' },
  { label: 'Tablets', image: '/products/gut/prospore-plus.jpg' },
  { label: 'Sachets', image: '/products/popular/floraguard.jpg' },
  { label: 'Protein Powders', image: '/products/women-children/gutlogic-mom.jpg' },
  { label: 'Gummies', image: '/products/popular/gummies.jpg' }
]

const loopedDosageForms = [...dosageForms, ...dosageForms]
const dosageIndex = ref(0)
const dosageTransition = ref(true)
const visibleDosages = ref(5)
let dosageTimer = null
let dosageResetTimeout = null

function updateVisibleDosages() {
  if (typeof window === 'undefined') return
  const w = window.innerWidth
  visibleDosages.value = w >= 1024 ? 5 : w >= 640 ? 4 : 2
}

function nextDosage() {
  if (dosageResetTimeout) {
    clearTimeout(dosageResetTimeout)
    dosageResetTimeout = null
  }
  dosageTransition.value = true
  dosageIndex.value += 1
  if (dosageIndex.value >= dosageForms.length) {
    dosageResetTimeout = setTimeout(() => {
      dosageTransition.value = false
      dosageIndex.value = 0
    }, 520)
  }
}

function prevDosage() {
  if (dosageResetTimeout) {
    clearTimeout(dosageResetTimeout)
    dosageResetTimeout = null
  }
  if (dosageIndex.value <= 0) {
    dosageTransition.value = false
    dosageIndex.value = dosageForms.length
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        dosageTransition.value = true
        dosageIndex.value -= 1
      })
    })
  } else {
    dosageTransition.value = true
    dosageIndex.value -= 1
  }
}

function startDosageAutoplay() {
  pauseDosageAutoplay()
  dosageTimer = setInterval(nextDosage, 3000)
}

function pauseDosageAutoplay() {
  if (dosageTimer) {
    clearInterval(dosageTimer)
    dosageTimer = null
  }
}

function handleResize() {
  updateVisibleCerts()
  updateVisibleReviews()
  updateVisibleDosages()
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
  startCertAutoplay()
  startReviewAutoplay()
  startDosageAutoplay()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  pauseCertAutoplay()
  pauseReviewAutoplay()
  pauseDosageAutoplay()
  if (reviewResetTimeout) clearTimeout(reviewResetTimeout)
  if (dosageResetTimeout) clearTimeout(dosageResetTimeout)
})

const categoryCards = [
  {
    key: 'Human Health',
    label: 'Human Health',
    description: 'Sterile Bacillus clausii oral vials, enteric capsules, synbiotics and therapeutic probiotics designed for clinical antibiotic recovery and gut restoration.',
    icon: markRaw(Pill),
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    btnColor: 'bg-blue-600 hover:bg-blue-700',
    link: '/products'
  },
  {
    key: 'Probiotics & Nutrition',
    label: 'Probiotics & Nutrition',
    description: 'Functional probiotic drops, effervescent sachets, synbiotic chewables and pediatric suspensions fortified with zinc, prebiotics and essential vitamins.',
    icon: markRaw(HeartPulse),
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    btnColor: 'bg-purple-600 hover:bg-purple-700',
    link: '/products'
  },
  {
    key: 'Healthcare & Medical Products',
    label: 'Healthcare & Medical Products',
    description: 'Specialised clinical formulations and regulated pharmaceutical products crafted for healthcare institutions, hospitals and prescription channels.',
    icon: markRaw(Stethoscope),
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    btnColor: 'bg-red-600 hover:bg-red-700',
    link: '/products'
  },
  {
    key: 'Other / Speciality',
    label: 'Other / Speciality Products',
    description: 'Custom contract manufacturing, private labelling, white-label probiotic solutions and bespoke formulation development for global pharma brands.',
    icon: markRaw(Tag),
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    btnColor: 'bg-indigo-600 hover:bg-indigo-700',
    link: '/products'
  }
]
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-active .relative,
.modal-leave-active .relative {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.94);
}
</style>
