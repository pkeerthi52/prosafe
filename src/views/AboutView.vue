<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">About Us</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">About Prosafe Biologicals</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          Ensuring A Healthier Tomorrow Through Scientific Innovation, Purity & Global Reach.
        </p>
      </div>
    </div>

    <!-- Company Overview -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-5 relative">
            <div class="rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-100 to-slate-100 p-3">
              <img
                src="/faqimgs/about-lab.jpg"
                alt="Prosafe Biologicals Probiotics Research Laboratory"
                loading="lazy"
                decoding="async"
                class="rounded-2xl w-full aspect-square object-cover"
                @error="(e) => e.target.src = '/facilities/1.png'"
              />
            </div>
            <div class="absolute -bottom-6 -right-4 bg-primary-600 text-white p-5 rounded-2xl shadow-xl hidden sm:block">
              <p class="text-xs uppercase font-bold tracking-wider text-blue-200">Established In</p>
              <p class="text-3xl font-extrabold">2016</p>
              <p class="text-xs text-blue-100 mt-0.5">Sangareddy, Telangana</p>
            </div>
          </div>

          <div class="lg:col-span-7 space-y-6">
            <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Our Heritage & Experience</div>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              Two Decades of Probiotics Research & Dedicated Excellence
            </h2>
            <p class="text-slate-600 leading-relaxed">
              <strong>Prosafe Biologicals LLP</strong> was established in November 2016 under the visionary leadership of Dr. Anil Babu Korrapati. Our mission from inception has been to engineer world-class, clinically verified probiotic strains and formulations that genuinely improve human and animal health.
            </p>
            <p class="text-slate-600 leading-relaxed">
              Considered a rising star in the life sciences and biopharmaceutical ecosystem, Prosafe Biologicals operates with predefined, meticulous protocols. Our footprints extend beyond domestic Indian distribution into 17+ strategic international markets including the <strong>United States, Canada, Honduras, Peru, New Zealand, Ukraine, Turkey, Kenya, Oman, Kazakhstan, Uzbekistan, Nepal, Bangladesh, Sri Lanka, Myanmar, Vietnam, and the Philippines</strong>.
            </p>

            <div class="grid grid-cols-2 gap-4 pt-2">
              <div class="border-l-4 border-primary-600 pl-4">
                <h4 class="font-bold text-slate-900 text-base">Client Focused</h4>
                <p class="text-xs text-slate-500 mt-1">Flexible OEM, custom formulations, and turnkey contract manufacturing.</p>
              </div>
              <div class="border-l-4 border-emerald-500 pl-4">
                <h4 class="font-bold text-slate-900 text-base">Quality Products</h4>
                <p class="text-xs text-slate-500 mt-1">Spore viability testing under stringent climatic stability conditions.</p>
              </div>
              <div class="border-l-4 border-amber-500 pl-4">
                <h4 class="font-bold text-slate-900 text-base">Expert Staff</h4>
                <p class="text-xs text-slate-500 mt-1">Headed by seasoned PhD microbiologists and bioprocess engineers.</p>
              </div>
              <div class="border-l-4 border-indigo-500 pl-4">
                <h4 class="font-bold text-slate-900 text-base">Affordable Pricing</h4>
                <p class="text-xs text-slate-500 mt-1">State-of-the-art medicine made commercially accessible worldwide.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- End-to-End Probiotic Research, Development & Manufacturing (Moved from Home) -->
    <section class="py-20 bg-slate-50 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left: About Narrative & Core Strengths -->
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
          </div>

          <!-- Right: Vision & Mission Cards -->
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
          </div>
        </div>
      </div>
    </section>

    <!-- Chairman's Message -->
    <section class="py-20 bg-white border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-5 text-center">
            <div class="relative w-full max-w-md lg:max-w-full mx-auto">
              <div class="w-full aspect-[4/3] mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="/chairman.jpg"
                  alt="Dr. Anil Babu Korrapati, Chairman of Prosafe Biologicals"
                  class="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <h3 class="text-2xl font-bold text-slate-900 mt-5">Dr. Anil Babu Korrapati</h3>
            <p class="text-sm font-semibold text-primary-600">Chairman & Founder</p>
            <p class="text-xs text-slate-500 mt-1">Ph.D in Biotechnology & Microbiology</p>
          </div>

          <div class="lg:col-span-7 space-y-6">
            <div class="inline-flex items-center space-x-2 text-primary-600 text-sm font-bold uppercase tracking-wider">
              <Quote class="w-4 h-4" />
              <span>Chairman's Vision</span>
            </div>

            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              "Innovating Solutions for Tomorrow's Health Challenges"
            </h2>

            <div class="space-y-4 text-slate-700 text-base leading-relaxed">
              <p>
                Under the auspices of <strong>Dr. Anil Babu Korrapati</strong>, Prosafe is excelling within the biotech domain continuously. Professing the vision of this entrepreneurial venture, Dr. Anil asserts that goals for the company are predefined, scientifically anchored, and well-planned to meet each objective.
              </p>
              <p>
                Dr. Anil possesses years of deep research & development experience while serving at <strong>Indian Immunologicals Ltd (Hyderabad)</strong>. Being associated with the renowned <strong>ICGEB (International Centre for Genetic Engineering and Biotechnology, New Delhi)</strong>, he developed innovative technologies, and his subsequent industry experience at <strong>Virchow Biotech</strong> allowed him to scale up new heights in commercial biomanufacturing.
              </p>
              <p>
                <em>
                  "The ingenious instincts behind incorporating Prosafe in November 2016 was to allow people and healthcare providers worldwide to benefit from truly innovative, robust probiotics products that combat gastrointestinal diseases, dysbiosis, and antibiotic side effects."
                </em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Growth Milestones Timeline (Moved from Home) -->
    <section class="py-16 bg-slate-50 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-10">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest mb-1">Our Journey</p>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">A Decade of Manufacturing Excellence</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-for="m in milestones"
            :key="m.year"
            class="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition"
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

    <!-- Vision, Mission, Values -->
    <section class="py-20 bg-slate-50 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Guiding Principles</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            Vision, Mission & What We Stand For
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 card-hover">
            <div class="w-12 h-12 rounded-xl bg-blue-100 text-primary-600 flex items-center justify-center">
              <Eye class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-slate-900">Our Vision</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              To be a globally leading life-science company originating from India, serving as an indispensable global player by providing high quality, affordable and innovative solutions in medicine and treatments.
            </p>
          </div>

          <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 card-hover">
            <div class="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Target class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-slate-900">Our Mission</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              To be the most trusted biopharmaceutical partner, applying our technical expertise and empirical research to deliver genuine customer value, and taking pride in our reputation as a comprehensive service provider.
            </p>
          </div>

          <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 card-hover">
            <div class="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Heart class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-slate-900">Our Values</h3>
            <p class="text-slate-600 text-sm leading-relaxed">
              We are respectful, trustworthy, proactive, and scientifically rigorous. We uphold ethical practices defined by our team, reflected in every batch produced across our sterile production lines.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Work Process Section -->
    <section class="py-20 bg-white border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Methodology</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            How We Execute Projects With Accuracy
          </h2>
          <p class="text-slate-600 text-base mt-2">
            A standardized, validated workflow designed to eliminate risk from strain conception to global delivery.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
            <div class="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
              1
            </div>
            <h4 class="text-lg font-bold text-slate-900">Make Schedule & Scoping</h4>
            <p class="text-slate-600 text-xs leading-relaxed">
              Detailed technical alignment on strain composition, CFU count, format (BFS liquid / powder / capsules), and volume timelines.
            </p>
          </div>

          <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
            <div class="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
              2
            </div>
            <h4 class="text-lg font-bold text-slate-900">R&D & Strain Validation</h4>
            <p class="text-slate-600 text-xs leading-relaxed">
              Acid & bile tolerance profiling, compatibility assaying, and pilot formulation trials in our dedicated R&D laboratory.
            </p>
          </div>

          <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
            <div class="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
              3
            </div>
            <h4 class="text-lg font-bold text-slate-900">Aseptic Production</h4>
            <p class="text-slate-600 text-xs leading-relaxed">
              Industrial batch fermentation, centrifugation, freeze-drying or sterile Blow-Fill-Seal packaging under Grade A cleanroom conditions.
            </p>
          </div>

          <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
            <div class="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
              4
            </div>
            <h4 class="text-lg font-bold text-slate-900">QC Release & Dispatch</h4>
            <p class="text-slate-600 text-xs leading-relaxed">
              Complete batch release testing (COA), microbiological checks, tamper-proof packaging, and secure domestic or export freight delivery.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Global Export World Map (Moved from Home) -->
    <GlobalPresenceMap />
  </div>
</template>

<script setup>
import GlobalPresenceMap from '../components/GlobalPresenceMap.vue'
import {
  Quote,
  Eye,
  Target,
  Heart,
  Sparkles,
  FlaskConical,
  ShieldCheck,
  Award,
  GraduationCap
} from 'lucide-vue-next'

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
</script>

