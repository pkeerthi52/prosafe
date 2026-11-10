<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden pt-8 sm:pt-10 lg:pt-12 pb-16 lg:pb-20">
      <!-- Background decorative glow -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(2,76,199,0.25),transparent_60%)] pointer-events-none"></div>
      <div class="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <!-- Left Column Content -->
          <div class="lg:col-span-6 space-y-6">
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

              <button
                @click="showVideoModal = true"
                class="inline-flex items-center space-x-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-semibold px-5 py-3 rounded-xl backdrop-blur-md transition text-sm group"
              >
                <span class="relative flex h-4 w-4 items-center justify-center">
                  <span class="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-50 animate-ping group-hover:opacity-75"></span>
                  <Play class="w-3.5 h-3.5 fill-blue-300 text-blue-300 relative z-10" />
                </span>
                <span>Play Video</span>
              </button>
            </div>
          </div>

          <!-- Right Column: Introduction Video Player (Neat, Borderless, Logo Cover) -->
          <div class="lg:col-span-6 flex justify-center lg:justify-end">
            <div class="w-full max-w-xl lg:max-w-[590px] relative">
              <!-- Ambient Subtle Glow -->
              <div class="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-xl opacity-25"></div>

              <!-- Poster with Logo (Displayed until the video is played) -->
              <div
                v-if="!isVideoPlaying"
                @click="isVideoPlaying = true"
                class="video-poster relative w-full aspect-video rounded-3xl overflow-hidden cursor-pointer group shadow-2xl flex flex-col items-center justify-center p-6 sm:p-8 text-center select-none"
              >
                <!-- Animated gradient background — sky blue / dark blue / white -->
                <div class="absolute inset-0 video-bg-anim"></div>

                <!-- Orbiting rings (logo animation feel) -->
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div class="orbit-ring orbit-ring-1"></div>
                  <div class="orbit-ring orbit-ring-2"></div>
                  <div class="orbit-ring orbit-ring-3"></div>
                </div>

                <!-- Centered Logo Box — no extra background -->
                <div class="relative z-10 bg-white/90 backdrop-blur-md px-7 py-4 rounded-2xl shadow-2xl group-hover:scale-105 transition duration-300 logo-pulse">
                  <img src="/prosafelogo.png" alt="Prosafe Biologicals" class="h-12 sm:h-16 w-auto object-contain" />
                </div>

                <!-- Tagline -->
                <div class="relative z-10 mt-4 text-center">
                  <p class="text-xs sm:text-sm font-bold uppercase tracking-widest text-sky-300 letter-glow">Corporate Introduction Video</p>
                  <p class="text-xs text-white/60 mt-1">Click to play facility &amp; R&amp;D tour</p>
                </div>

                <!-- Play Button — transparent outline style, no filled background -->
                <div class="relative z-10 mt-5 inline-flex items-center space-x-2 border-2 border-sky-400/80 hover:border-white text-white text-xs sm:text-sm font-bold px-7 py-2.5 rounded-full group-hover:scale-105 transition duration-300 play-btn-glow">
                  <Play class="w-4 h-4 fill-sky-300 text-sky-300" />
                  <span class="text-sky-200 group-hover:text-white transition">Play Video</span>
                </div>
              </div>

              <!-- Video Frame (Completely borderless, plays on click) -->
              <div
                v-else
                class="relative w-full aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl"
              >
                <iframe
                  src="https://drive.google.com/file/d/14jIvtQXE3k_SNV7M0Fj72HgotUxFWcWx/preview?autoplay=1"
                  class="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowfullscreen
                  title="Prosafe Biologicals Introduction Video"
                ></iframe>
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
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          <!-- Left: Certifications Column -->
          <div class="lg:col-span-4 space-y-5">
            <div class="inline-flex items-center space-x-2 text-primary-600 text-xs font-bold uppercase tracking-widest">
              <ShieldCheck class="w-4 h-4" />
              <span>Certifications &amp; Compliance</span>
            </div>
            <h3 class="text-2xl font-extrabold text-slate-900 leading-snug">Globally Recognised Quality Standards</h3>
            <div class="space-y-3">
              <div v-for="cert in certifications" :key="cert.title"
                class="flex items-start space-x-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group" v-reveal="'fade-up'">
                <div :class="cert.iconBg" class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white font-black text-xs leading-none text-center">
                  {{ cert.badge }}
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 text-sm group-hover:text-primary-600 transition-colors">{{ cert.title }}</h4>
                  <p class="text-xs text-slate-500 mt-0.5 leading-relaxed">{{ cert.desc }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Content Block -->
          <div class="lg:col-span-8 space-y-6">
            <div class="inline-flex items-center space-x-2 text-primary-600 text-sm font-bold uppercase tracking-wider">
              <Sparkles class="w-4 h-4" />
              <span>About Prosafe Biologicals</span>
            </div>

            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              A Trusted Pioneer in High-Potency Probiotic Solutions
            </h2>

            <p class="text-slate-600 leading-relaxed">
              Established in November 2016 under the visionary guidance of Dr. Anil Babu Korrapati, Prosafe Biologicals has rapidly grown into a cornerstone manufacturer in the biotech and life sciences sector. Our facility in Sangareddy District, Telangana, manufactures world-class probiotic solutions with pre-defined research standards.
            </p>

            <p class="text-slate-600 leading-relaxed">
              Our presence spans throughout India and stretches globally to nations including the <strong>USA, New Zealand, Kazakhstan, Philippines, Vietnam, Nepal, Sri Lanka, and Bangladesh</strong>.
            </p>

            <!-- Key pillars -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-start space-x-3 hover:shadow-md transition">
                <Award class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Quality-First Philosophy</h4>
                  <p class="text-xs text-slate-500 mt-1">Multi-stage testing for microbial limits, genetic integrity and thermal stability.</p>
                </div>
              </div>
              <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-start space-x-3 hover:shadow-md transition">
                <ShieldCheck class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Aseptic Automation</h4>
                  <p class="text-xs text-slate-500 mt-1">Blow-Fill-Seal lines for zero-particulate single-serve liquid vials.</p>
                </div>
              </div>
              <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-start space-x-3 hover:shadow-md transition">
                <Globe class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Global Export Reach</h4>
                  <p class="text-xs text-slate-500 mt-1">Supplying pharmaceutical-grade probiotics to 10+ countries worldwide.</p>
                </div>
              </div>
              <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-start space-x-3 hover:shadow-md transition">
                <FlaskConical class="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">R&amp;D Driven Innovation</h4>
                  <p class="text-xs text-slate-500 mt-1">Continuous fermentation, spray-drying, and spore viability research.</p>
                </div>
              </div>
            </div>

            <div class="pt-2">
              <router-link
                to="/about"
                class="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-bold text-sm group"
              >
                <span>Read Full Company Profile &amp; Vision</span>
                <ArrowRight class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Core Divisions Overview � Category Cards -->
    <section class="py-20 bg-[#f5f2ec]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div class="text-primary-600 text-xs font-bold uppercase tracking-widest">Our Capabilities</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What We Formulate &amp; Manufacture
          </h2>
          <p class="text-slate-600 text-sm leading-relaxed">
            Prosafe engineers live probiotic solutions across six distinct divisions � from clinical drugs to eco-agriculture biologicals.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="cat in categoryCards"
            :key="cat.key"
            class="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm card-hover group flex flex-col space-y-4" v-reveal="'fade-up'"
          >
            <!-- Icon Circle -->
            <div :class="cat.iconBg" class="w-14 h-14 rounded-full flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <component :is="cat.icon" class="w-7 h-7" :class="cat.iconColor" />
            </div>

            <!-- Title -->
            <h3 class="text-xl font-bold text-slate-900 group-hover:text-primary-600 transition-colors leading-snug">
              {{ cat.label }}
            </h3>

            <!-- Description -->
            <p class="text-slate-600 text-sm leading-relaxed flex-1">
              {{ cat.description }}
            </p>

            <!-- Learn More -->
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

    <!-- Video Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="showVideoModal"
          class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          @click.self="showVideoModal = false"
        >
          <!-- Backdrop -->
          <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="showVideoModal = false"></div>

          <!-- Modal Content -->
          <div class="relative w-full max-w-4xl z-10">
            <!-- Close Button -->
            <button
              @click="showVideoModal = false"
              class="absolute -top-12 right-0 text-white hover:text-blue-300 transition flex items-center space-x-2 text-sm font-semibold"
            >
              <X class="w-5 h-5" />
              <span>Close</span>
            </button>

            <!-- Video Frame -->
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
import { ref, computed, markRaw } from 'vue'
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
  Play,
  X,
  Globe,
  FlaskConical,
  Stethoscope,
  Tag
} from 'lucide-vue-next'

const isVideoPlaying = ref(false)
const showVideoModal = ref(false)
const featuredProducts = computed(() => products.slice(0, 6))

const certifications = [
  {
    badge: 'WHO',
    iconBg: 'bg-blue-600',
    title: 'WHO-GMP Certified',
    desc: 'Meets World Health Organization Good Manufacturing Practice standards for pharmaceutical production.'
  },
  {
    badge: 'SCH M',
    iconBg: 'bg-sky-600',
    title: 'Schedule M Compliant',
    desc: 'Full compliance with India\'s Schedule M revised GMP requirements under the Drugs & Cosmetics Act.'
  },
  {
    badge: 'ISO',
    iconBg: 'bg-indigo-600',
    title: 'ISO 9001:2015',
    desc: 'Quality management systems certified for consistent product quality and continuous improvement.'
  },
  {
    badge: 'FSSAI',
    iconBg: 'bg-emerald-600',
    title: 'FSSAI Licensed',
    desc: 'Food Safety and Standards Authority of India licence for nutraceutical and food supplement manufacturing.'
  },
  {
    badge: 'BFS',
    iconBg: 'bg-primary-600',
    title: 'Aseptic BFS Technology',
    desc: 'Blow-Fill-Seal Class 100 / Grade A aseptic filling — zero particulate contamination guaranteed.'
  }
]

const categoryCards = [
  {
    key: 'Human Health',
    label: 'Human Health',
    description: 'Sterile Bacillus clausii oral vials, enteric capsules, synbiotics and therapeutic probiotics designed for clinical antibiotic recovery and gut restoration.',
    icon: markRaw(Pill),
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    btnColor: 'bg-blue-600 hover:bg-blue-700',
    link: '/products?category=Human Health'
  },
  {
    key: 'Animal Health',
    label: 'Animal Health',
    description: 'High-density spore solutions for poultry gut health, aquaculture water bioremediation, livestock digestion and milk yield improvement.',
    icon: markRaw(Fish),
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    btnColor: 'bg-amber-500 hover:bg-amber-600',
    link: '/products?category=Animal Health'
  },
  {
    key: 'Agriculture',
    label: 'Agriculture',
    description: 'Eco-safe nitrogen-fixing, phosphate-solubilizing biological soil conditioners that revive soil health and reduce chemical pesticide dependency.',
    icon: markRaw(Sprout),
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    btnColor: 'bg-emerald-600 hover:bg-emerald-700',
    link: '/products?category=Agriculture'
  },
  {
    key: 'Probiotics & Nutrition',
    label: 'Probiotics & Nutrition',
    description: 'Functional probiotic drops, effervescent sachets, synbiotic chewables and pediatric suspensions fortified with zinc, prebiotics and essential vitamins.',
    icon: markRaw(HeartPulse),
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    btnColor: 'bg-purple-600 hover:bg-purple-700',
    link: '/products?category=Probiotics & Nutrition'
  },
  {
    key: 'Healthcare & Medical Products',
    label: 'Healthcare & Medical Products',
    description: 'Specialised clinical formulations and regulated pharmaceutical products crafted for healthcare institutions, hospitals and prescription channels.',
    icon: markRaw(Stethoscope),
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    btnColor: 'bg-red-600 hover:bg-red-700',
    link: '/products?category=Healthcare & Medical Products'
  },
  {
    key: 'Other / Speciality',
    label: 'Other / Speciality Products',
    description: 'Custom contract manufacturing, private labelling, white-label probiotic solutions and bespoke formulation development for global pharma brands.',
    icon: markRaw(Tag),
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    btnColor: 'bg-indigo-600 hover:bg-indigo-700',
    link: '/products?category=Other Products / Speciality Products'
  }
]
</script>

<style scoped>
/* =============================================
   Video Poster Animations (Logo Brand Colors)
   Sky Blue #38BDF8, Dark Blue #024CC7, White
   ============================================= */

/* Animated gradient background */
.video-bg-anim {
  background: linear-gradient(135deg,
    #0a1628 0%,
    #0c2a5a 20%,
    #024CC7 40%,
    #0284c7 55%,
    #38bdf8 70%,
    #0284c7 82%,
    #0c2a5a 92%,
    #0a1628 100%
  );
  background-size: 300% 300%;
  animation: gradientShift 8s ease infinite;
}

@keyframes gradientShift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* Orbiting decorative rings */
.orbit-ring {
  position: absolute;
  border-radius: 50%;
  border: 1.5px solid rgba(56, 189, 248, 0.25);
  animation: orbit 6s linear infinite;
}
.orbit-ring-1 {
  width: 160px; height: 160px;
  animation-duration: 5s;
  border-color: rgba(56, 189, 248, 0.3);
}
.orbit-ring-2 {
  width: 240px; height: 240px;
  animation-duration: 8s;
  animation-direction: reverse;
  border-color: rgba(2, 76, 199, 0.3);
}
.orbit-ring-3 {
  width: 340px; height: 340px;
  animation-duration: 12s;
  border-color: rgba(255, 255, 255, 0.08);
}
@keyframes orbit {
  from { transform: rotate(0deg) scaleY(0.4); }
  to   { transform: rotate(360deg) scaleY(0.4); }
}

/* Logo gentle pulse */
.logo-pulse {
  animation: logoPulse 3s ease-in-out infinite;
}
@keyframes logoPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
  50%       { box-shadow: 0 0 20px 6px rgba(56, 189, 248, 0.25); }
}

/* Letter glow on tagline */
.letter-glow {
  text-shadow: 0 0 12px rgba(56, 189, 248, 0.6);
}

/* Play button outline glow */
.play-btn-glow {
  box-shadow: 0 0 0 0 rgba(56, 189, 248, 0);
  animation: playGlow 2.5s ease-in-out infinite;
}
@keyframes playGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
  50%       { box-shadow: 0 0 14px 4px rgba(56, 189, 248, 0.35); }
}

/* Modal transition */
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
