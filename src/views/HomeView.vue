<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden py-10 sm:py-12 lg:py-14">
      <!-- Background decorative glow -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(2,76,199,0.28),transparent_60%)] pointer-events-none"></div>
      <div class="absolute -right-24 -bottom-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -left-24 top-1/2 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <!-- Left: Concise Responsive Copy & Actions -->
          <div class="lg:col-span-7 text-left space-y-4 sm:space-y-5">
            <div class="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-400/30 text-blue-300 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Pioneering Probiotics Biotechnology</span>
            </div>

            <h1 class="text-2xl sm:text-4xl lg:text-[2.6rem] xl:text-5xl font-extrabold tracking-tight leading-[1.14] text-white">
              Science-Driven Probiotics
              <span class="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-200 mt-1">
                for Better Health &amp; Wellness
              </span>
            </h1>

            <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Prosafe Biologicals develops and manufactures clinically backed probiotic formulations—from strain selection to finished dosage forms—for healthcare and wellness brands worldwide.
            </p>

            <!-- Key Highlights -->
            <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-200">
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
                <span>Exports to 13+ Nations</span>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <router-link
                to="/products"
                class="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-0.5 text-xs sm:text-sm"
              >
                <span>Explore Formulations</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>

              <router-link
                to="/contact"
                class="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl backdrop-blur-md transition transform hover:-translate-y-0.5 text-xs sm:text-sm"
              >
                <span>Request Quote</span>
              </router-link>

              <button
                type="button"
                @click="showVideoModal = true"
                class="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-500/20 to-blue-600/20 hover:from-sky-500/35 hover:to-blue-600/35 text-sky-200 hover:text-white border border-sky-400/50 hover:border-sky-300 font-semibold px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl backdrop-blur-md transition transform hover:-translate-y-0.5 text-xs sm:text-sm group shadow-lg shadow-sky-500/10"
              >
                <span class="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-sky-400/20 group-hover:bg-sky-400/30 transition">
                  <span class="absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-40 animate-ping"></span>
                  <Play class="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-sky-300 text-sky-300 relative z-10 ml-0.5" />
                </span>
                <span>Watch Video</span>
              </button>
            </div>
          </div>

          <!-- Right: Biotechnology Hero Visual -->
          <div class="lg:col-span-5">
            <div class="relative max-w-md lg:max-w-full mx-auto">
              <!-- Soft ambient halo behind image -->
              <div class="absolute -inset-2 bg-gradient-to-tr from-blue-600/25 via-sky-400/15 to-indigo-500/20 rounded-3xl blur-xl pointer-events-none"></div>

              <div class="relative rounded-2xl overflow-hidden border border-sky-400/20 shadow-2xl shadow-blue-950/70 bg-slate-950/60">
                <img
                  src="/hero-biotech.jpg"
                  alt="Prosafe Biologicals aseptic probiotic ampoules, capsules and laboratory formulations"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  class="w-full aspect-[4/3] object-cover"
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
            <div class="text-3xl sm:text-4xl font-extrabold text-primary-600 tracking-tight">13+</div>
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

    <!-- About Us, Vision & Mission -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <!-- Left: About Narrative -->
          <div class="lg:col-span-7 space-y-5">
            <div class="inline-flex items-center space-x-2 text-primary-600 text-xs font-bold uppercase tracking-widest">
              <Sparkles class="w-4 h-4" />
              <span>About Prosafe Biologicals LLP</span>
            </div>

            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              End-to-End Probiotic Research, Development &amp; Manufacturing
            </h2>

            <p class="text-slate-600 leading-relaxed">
              Based in Telangana, India, <strong>Prosafe Biologicals LLP</strong> is a probiotic manufacturing company focused on developing innovative microbial solutions to support health and wellness through microbiome management. With deep expertise in strain selection, microbiological research, and formulation development, we deliver safe, reliable, and consistent probiotic products.
            </p>

            <p class="text-slate-600 leading-relaxed">
              Our comprehensive capabilities cover customized probiotic formulations, contract manufacturing, private labelling, and technical support across multiple dosage forms — including <strong>oral liquids, syrups, dry syrups, sachets, capsules, and tablets</strong> — while maintaining stability and viability throughout intended shelf life.
            </p>

            <!-- 4 Core Strengths -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-start space-x-3 hover:shadow-md transition">
                <FlaskConical class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">End-to-End R&amp;D</h4>
                  <p class="text-xs text-slate-500 mt-1">From strain selection and custom blends to validated finished dosage forms.</p>
                </div>
              </div>
              <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-start space-x-3 hover:shadow-md transition">
                <ShieldCheck class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Shelf-Life Viability</h4>
                  <p class="text-xs text-slate-500 mt-1">Robust QA/QC, formulation design, packaging and storage controls.</p>
                </div>
              </div>
              <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-start space-x-3 hover:shadow-md transition">
                <Award class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Contract &amp; Private Label</h4>
                  <p class="text-xs text-slate-500 mt-1">Trusted manufacturing partner for Medopharm, Leeford, Aurobindo &amp; Med Manor Organics.</p>
                </div>
              </div>
              <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-start space-x-3 hover:shadow-md transition">
                <GraduationCap class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Academic Research</h4>
                  <p class="text-xs text-slate-500 mt-1">Active collaboration with Penn State University linking probiotic science with manufacturing.</p>
                </div>
              </div>
            </div>

            <div class="pt-2">
              <router-link
                to="/about"
                class="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-bold text-sm group"
              >
                <span>Know More About Prosafe</span>
                <ArrowRight class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </router-link>
            </div>
          </div>

          <!-- Right: Vision, Mission & Global Reach -->
          <div class="lg:col-span-5 space-y-5">
            <!-- Vision Card -->
            <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition">
              <div class="inline-flex items-center space-x-2 text-primary-600 text-xs font-bold uppercase tracking-widest mb-2">
                <Eye class="w-4 h-4" />
                <span>Our Vision</span>
              </div>
              <p class="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                “To promote health and wellness through innovative, science-driven probiotic solutions that support microbial balance and contribute to better health and quality of life.”
              </p>
            </div>

            <!-- Mission Card -->
            <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition">
              <div class="inline-flex items-center space-x-2 text-emerald-600 text-xs font-bold uppercase tracking-widest mb-2">
                <Target class="w-4 h-4" />
                <span>Our Mission</span>
              </div>
              <p class="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                “To develop and deliver high-quality, science-driven probiotic solutions through innovation, research, and quality-focused manufacturing, supporting microbiome balance, digestive health, and overall well-being.”
              </p>
            </div>

            <!-- Global Presence Card -->
            <div class="bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white rounded-3xl p-6 shadow-lg">
              <div class="flex items-center space-x-2 text-sky-300 text-xs font-bold uppercase tracking-widest mb-2">
                <Globe class="w-4 h-4" />
                <span>Global Footprint</span>
              </div>
              <h3 class="text-lg font-extrabold mb-3">For you, we are across the globe</h3>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="country in exportCountries"
                  :key="country"
                  class="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-slate-100"
                >
                  {{ country }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Growth Milestones Timeline -->
    <section class="py-16 bg-white border-y border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-10">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest mb-1">Our Journey</p>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">A Decade of Manufacturing Excellence</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-for="m in milestones"
            :key="m.year"
            class="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 hover:bg-white hover:shadow-md transition"
          >
            <span class="inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-extrabold tracking-wider">
              {{ m.year }}
            </span>
            <h3 class="font-bold text-slate-900 text-sm mt-3">{{ m.title }}</h3>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">{{ m.desc }}</p>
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
    <section class="py-20 bg-slate-50">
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
    <section class="py-20 bg-white">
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

    <!-- Call To Action (Cohesive Dark Slate Banner Card) -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-slate-800 px-6 py-14 sm:px-12 sm:py-16 text-center text-white overflow-hidden shadow-xl">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(56,189,248,0.16),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(37,99,235,0.2),transparent_55%)] pointer-events-none"></div>

          <div class="relative z-10 max-w-3xl mx-auto space-y-5">
            <span class="inline-flex items-center space-x-2 bg-blue-500/15 border border-blue-400/30 text-sky-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              <span>Contract Manufacturing &amp; Private Label</span>
            </span>

            <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Ready to Develop or Scale Your Probiotics Line?
            </h2>

            <p class="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              From turnkey contract manufacturing to customized multi-strain private label formulations, Prosafe is your reliable biotechnology manufacturing partner.
            </p>

            <div class="pt-3 flex flex-wrap items-center justify-center gap-4">
              <router-link
                to="/contact"
                class="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-0.5 text-sm"
              >
                <span>Schedule a Technical Consultation</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
              <a
                href="tel:+918184855888"
                class="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold px-7 py-3.5 rounded-xl backdrop-blur-sm transition transform hover:-translate-y-0.5 text-sm"
              >
                <Phone class="w-4 h-4 text-sky-300" />
                <span>Call Us: +91 818 485 5888</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Certifications — Clean Badge Medallion Carousel (Bottom of Home Page) -->
    <section
      class="py-14 sm:py-16 bg-slate-50 border-t border-slate-200"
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
      class="py-16 sm:py-20 bg-white border-t border-slate-200"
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
                <div class="relative bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:shadow-lg transition-all duration-300 p-7 flex-1 flex flex-col justify-between min-h-[210px]">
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
                  <div class="w-4 h-4 bg-slate-50/90 border-r border-b border-slate-200/80 rotate-45 absolute -bottom-2 left-8"></div>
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

    <!-- Video Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="showVideoModal"
          class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          @click.self="showVideoModal = false"
        >
          <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="showVideoModal = false"></div>

          <div class="relative w-full max-w-4xl z-10">
            <button
              @click="showVideoModal = false"
              class="absolute -top-12 right-0 text-white hover:text-blue-300 transition flex items-center space-x-2 text-sm font-semibold"
            >
              <X class="w-5 h-5" />
              <span>Close</span>
            </button>

            <div class="relative w-full aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl">
              <iframe
                v-if="showVideoModal"
                src="https://drive.google.com/file/d/14jIvtQXE3k_SNV7M0Fj72HgotUxFWcWx/preview?autoplay=1"
                class="w-full h-full border-0"
                allow="autoplay; encrypted-media; fullscreen"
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
  Sparkles,
  Award,
  ShieldCheck,
  Pill,
  HeartPulse,
  Check,
  Play,
  X,
  Globe,
  FlaskConical,
  Stethoscope,
  Tag,
  Eye,
  Target,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  Phone,
  Star,
  Quote
} from 'lucide-vue-next'

const showVideoModal = ref(false)
const featuredProducts = computed(() => products.slice(0, 6))

const exportCountries = [
  'United States',
  'Canada',
  'New Zealand',
  'Ukraine',
  'Philippines',
  'Kenya',
  'Bangladesh',
  'Kazakhstan',
  'Nepal',
  'Sri Lanka',
  'Turkey',
  'Uzbekistan',
  'Vietnam'
]

const milestones = [
  {
    year: '2014 – 2016',
    title: 'R&D Foundation & Incorporation',
    desc: 'Founded Varnika Biosciences (2014) for core dosage R&D, then incorporated Prosafe Biologicals in Telangana on Nov 5, 2016.'
  },
  {
    year: '2020 – 2022',
    title: 'Multi-Dosage & In-House BFS',
    desc: 'Expanded into syrups, capsules, and sachets (2020), and assembled an automated Blow-Fill-Seal (BFS) line in-house (2022).'
  },
  {
    year: '2024',
    title: 'Own Manufacturing Facility',
    desc: 'Transitioned from rented premises into Prosafe’s own purpose-built manufacturing facility for scalable global supply.'
  },
  {
    year: '2025 – 2026',
    title: 'Syrup & Tablet Automation',
    desc: 'Installed automated syrup-filling machinery (2025) and tablet manufacturing lines (2026) under one integrated roof.'
  }
]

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

function handleResize() {
  updateVisibleCerts()
  updateVisibleReviews()
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
  startCertAutoplay()
  startReviewAutoplay()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  pauseCertAutoplay()
  pauseReviewAutoplay()
  if (reviewResetTimeout) clearTimeout(reviewResetTimeout)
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
