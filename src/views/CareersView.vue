<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">Careers</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Careers at Prosafe Biologicals</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          Join our mission to engineer groundbreaking biopharmaceutical and probiotic solutions that transform lives worldwide.
        </p>
      </div>
    </div>

    <!-- Culture Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-6 space-y-6">
            <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Work With Us</div>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Build the Future of Life Sciences
            </h2>
            <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
              At Prosafe Biologicals, our people are our biggest strength. We foster an environment of continuous scientific learning, operational discipline, and rapid professional growth. Whether you are an experienced microbiologist, quality assurance specialist, or regulatory affairs professional, your contributions make a tangible impact on global health.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h4 class="font-bold text-slate-900 text-sm">World-Class Mentorship</h4>
                <p class="text-xs text-slate-500 mt-1">Directly learn and collaborate alongside veteran scientists with decades of biotechnology leadership.</p>
              </div>
              <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h4 class="font-bold text-slate-900 text-sm">Cutting-Edge Equipment</h4>
                <p class="text-xs text-slate-500 mt-1">Hands-on experience with BFS automation, modern bioreactors, and Class 100 cleanroom environments.</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="rounded-3xl overflow-hidden shadow-xl bg-slate-100 p-2 border border-slate-200">
              <img
                src="/career/1.png"
                alt="Careers at Prosafe"
                class="rounded-2xl w-full h-auto object-cover"
                @error="(e) => e.target.src = '/facilities/3.png'"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Job Categories -->
    <section class="py-20 bg-slate-50 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="text-primary-600 text-sm font-bold uppercase tracking-wider">Opportunities</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            Departmental Openings
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(job, index) in jobCategories"
            :key="index"
            class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm card-hover flex items-start space-x-4"
          >
            <div class="w-12 h-12 rounded-xl bg-blue-50 text-primary-600 flex items-center justify-center shrink-0">
              <Briefcase class="w-6 h-6" />
            </div>
            <div>
              <h4 class="font-bold text-slate-900 text-base">{{ job.title }}</h4>
              <p class="text-xs text-slate-500 mt-1">{{ job.desc }}</p>
              <span class="inline-block mt-2 text-xs font-semibold text-primary-600">
                Location: Sangareddy, Telangana
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Application Form & Resume Submission -->
    <section class="py-20 bg-white border-t border-slate-200">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h3 class="text-3xl font-extrabold text-slate-900">
          Interested in Joining the Prosafe Family?
        </h3>
        <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
          Send your updated resume and curriculum vitae (CV) directly to our talent acquisition team. Please mention your desired role and years of pharmaceutical/biotech experience in the subject line.
        </p>

        <div class="bg-blue-50 border border-blue-200 rounded-2xl p-8 max-w-lg mx-auto space-y-4">
          <div class="flex items-center justify-center space-x-2 text-primary-600">
            <Mail class="w-6 h-6" />
            <span class="text-lg font-bold">hr@prosafebiologicals.com</span>
          </div>
          <p class="text-xs text-slate-500">
            Alternative: <a href="mailto:info@prosafebiologicals.com" class="underline font-semibold text-primary-700">info@prosafebiologicals.com</a>
          </p>
          <div class="pt-2">
            <a
              href="mailto:hr@prosafebiologicals.com?subject=Job Application - Prosafe Biologicals"
              class="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow transition"
            >
              Email Your Resume Now
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { Briefcase, Mail } from 'lucide-vue-next'

const jobCategories = [
  {
    title: 'Quality Assurance (QA) Executive',
    desc: 'Documentation, BMR review, and Schedule M / WHO-GMP compliance.'
  },
  {
    title: 'Quality Control (QC) Microbiologist',
    desc: 'Microbial limit assays, viable spore count verification, and HPLC testing.'
  },
  {
    title: 'BFS Machine Operations Officer',
    desc: 'Sterile Blow-Fill-Seal machinery setup, operation, and environmental monitoring.'
  },
  {
    title: 'Research & Development Scientist',
    desc: 'Strain isolation, thermal stability profiling, and novel synbiotic formulation.'
  },
  {
    title: 'Regulatory Affairs Manager',
    desc: 'CTD/ACTD export dossiers preparation and international health authority filings.'
  },
  {
    title: 'Institutional Sales & Marketing',
    desc: 'B2B pharmaceutical contract manufacturing relationships and client liaison.'
  }
]
</script>

