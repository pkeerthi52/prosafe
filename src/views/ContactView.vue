<template>
  <div>
    <!-- Page Header -->
    <div class="bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 text-xs text-blue-300 font-semibold mb-2 uppercase tracking-wider">
          <router-link to="/" class="hover:text-white transition">Home</router-link>
          <span>/</span>
          <span class="text-white">Contact</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight">Get in Touch With Us</h1>
        <p class="text-slate-300 mt-2 max-w-2xl text-base">
          Our team is here to assist you with contract manufacturing inquiries, sample requests, and regulatory documentation.
        </p>
      </div>
    </div>

    <!-- Contact & Form Section -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <!-- Left: Contact Details -->
          <div class="lg:col-span-5 space-y-8">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-primary-600">Prosafe Biologicals LLP</span>
              <h2 class="text-3xl font-extrabold text-slate-900 mt-1">We'd Love to Hear From You</h2>
              <p class="text-slate-600 text-sm mt-3 leading-relaxed">
                Whether you require third-party manufacturing, private label quotes, or custom spore formulation trials, our experts respond to all corporate inquiries within 24 business hours.
              </p>
            </div>

            <div class="space-y-6">
              <!-- Item 1: Plant Address -->
              <div class="flex items-start space-x-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div class="w-12 h-12 rounded-xl bg-blue-50 text-primary-600 flex items-center justify-center shrink-0">
                  <MapPin class="w-6 h-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Manufacturing Plant & Corporate Office</h4>
                  <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                    Sy. No.: 237/EE/1, Mallepalle (V), G.P Kondapur (M),<br />
                    Sangareddy District, Telangana - 502295, India.
                  </p>
                </div>
              </div>

              <!-- Item 2: Phone -->
              <div class="flex items-start space-x-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone class="w-6 h-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Direct Phone & WhatsApp</h4>
                  <p class="text-xs text-slate-600 mt-1">
                    Call: <a href="tel:+918184855888" class="font-bold text-primary-600 hover:underline">+91 818 485 5888</a>
                  </p>
                  <p class="text-[11px] text-slate-400 mt-0.5">Monday to Saturday: 9:00 AM - 6:00 PM IST</p>
                </div>
              </div>

              <!-- Item 3: Email -->
              <div class="flex items-start space-x-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Mail class="w-6 h-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 text-sm">Email Inquiries</h4>
                  <p class="text-xs text-slate-600 mt-1">
                    General: <a href="mailto:info@prosafebiologicals.com" class="font-bold text-primary-600 hover:underline">info@prosafebiologicals.com</a>
                  </p>
                </div>
              </div>
            </div>

            <!-- Global Export Notice -->
            <div class="p-5 bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-2xl shadow-md">
              <h4 class="text-sm font-bold flex items-center space-x-2">
                <Globe class="w-4 h-4 text-blue-300" />
                <span>International Regulatory Support</span>
              </h4>
              <p class="text-xs text-blue-200 mt-1.5 leading-relaxed">
                Export dossiers available in CTD/ACTD format for partners across the US, Southeast Asia, CIS, and Middle East.
              </p>
            </div>
          </div>

          <!-- Right: Interactive Inquiry Form -->
          <div class="lg:col-span-7">
            <div class="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
              <div class="mb-6">
                <h3 class="text-2xl font-extrabold text-slate-900">Request a Formulation Quote</h3>
                <p class="text-xs text-slate-500 mt-1">Fill out the details below and our technical director will get in touch.</p>
              </div>

              <!-- Success Alert -->
              <div v-if="submitted" class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start space-x-3">
                <CheckCircle2 class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p class="font-bold">Thank you for contacting Prosafe Biologicals!</p>
                  <p class="text-xs mt-0.5">Your inquiry has been logged. Our representative will follow up via email or phone shortly.</p>
                </div>
              </div>

              <form v-else @submit.prevent="handleSubmit" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Your Name *</label>
                    <input
                      type="text"
                      v-model="form.name"
                      required
                      placeholder="e.g. Dr. Ramesh Kumar"
                      class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
                    />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Work Email *</label>
                    <input
                      type="email"
                      v-model="form.email"
                      required
                      placeholder="name@company.com"
                      class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      v-model="form.phone"
                      required
                      placeholder="+91 98765 43210"
                      class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
                    />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Company / Organization</label>
                    <input
                      type="text"
                      v-model="form.company"
                      placeholder="Pharma / Nutraceutical Brand"
                      class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Service / Division of Interest</label>
                  <select
                    v-model="form.interest"
                    class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm bg-white"
                  >
                    <option value="Contract Manufacturing">Contract / Third Party Manufacturing</option>
                    <option value="Private Labelling">Private Labelling & OEM</option>
                    <option value="BFS Oral Suspensions">Blow-Fill-Seal (BFS) Liquid Vials</option>
                    <option value="Human Drugs">Human Health Drugs (Proflora, Prospor, etc.)</option>
                    <option value="Nutraceuticals">Nutraceutical Supplements & Prebiotics</option>
                    <option value="Animal Health">Animal Health & Aquaculture Probiotics</option>
                    <option value="Global Export">Global Export & Dossier Filing</option>
                    <option value="Other">Other / General Consultation</option>
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Detailed Requirements / Message</label>
                  <textarea
                    rows="4"
                    v-model="form.message"
                    required
                    placeholder="Specify batch size, format (BFS liquid, capsule, powder sachet), target CFU potency, and packaging preferences..."
                    class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
                  ></textarea>
                </div>

                <div class="pt-2">
                  <button
                    type="submit"
                    :disabled="isSubmitting"
                    class="w-full py-3.5 px-6 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm shadow-md transition disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    <span v-if="!isSubmitting">Submit Inquiry</span>
                    <span v-else>Processing Request...</span>
                    <ArrowRight v-if="!isSubmitting" class="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  CheckCircle2,
  ArrowRight
} from 'lucide-vue-next'

const form = ref({
  name: '',
  email: '',
  phone: '',
  company: '',
  interest: 'Contract Manufacturing',
  message: ''
})

const isSubmitting = ref(false)
const submitted = ref(false)

const handleSubmit = () => {
  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    submitted.value = true
  }, 1000)
}
</script>

