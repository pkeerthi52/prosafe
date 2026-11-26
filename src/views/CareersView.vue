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

    <!-- Current Openings & Apply Now CTA -->
    <section class="py-16 bg-slate-50 border-t border-slate-200">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div class="space-y-2">
          <p class="text-primary-600 text-xs font-bold uppercase tracking-widest">Current Openings</p>
          <h3 class="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Interested in Joining the Prosafe Family?
          </h3>
          <p class="text-slate-600 leading-relaxed text-sm sm:text-base max-w-xl mx-auto">
            Looking for full-time opportunities or internships? Submit your details and resume online, or reach out to our team directly.
          </p>
        </div>

        <div class="bg-blue-50/70 border border-blue-200/80 rounded-3xl p-8 max-w-lg mx-auto space-y-5 shadow-sm">
          <div>
            <button
              type="button"
              @click="openApplyModal('')"
              class="inline-flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md shadow-blue-600/25 transition transform hover:-translate-y-0.5 text-sm uppercase tracking-wider"
            >
              <span>Apply Now</span>
              <ArrowRight class="w-4 h-4" />
            </button>
          </div>

          <div class="pt-3 border-t border-blue-200/70 space-y-1.5">
            <p class="text-xs text-slate-500 font-medium">Or email your resume directly to:</p>
            <a
              href="mailto:info@prosafebiologicals.com?subject=Job%20Application%20-%20Prosafe%20Biologicals"
              class="inline-flex items-center justify-center space-x-2 text-primary-700 hover:text-primary-800 font-bold text-base hover:underline transition"
            >
              <Mail class="w-5 h-5" />
              <span>info@prosafebiologicals.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Career Application Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="showApplyModal"
          class="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 overflow-y-auto"
          @click.self="closeApplyModal"
        >
          <div class="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-auto">
            <!-- Modal Header -->
            <div class="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 text-white">
              <div>
                <h3 class="text-lg font-extrabold leading-tight">Apply to Prosafe Biologicals</h3>
                <p class="text-xs text-blue-200 mt-0.5">Complete the form below to submit your application.</p>
              </div>
              <button
                type="button"
                @click="closeApplyModal"
                aria-label="Close application form"
                class="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition"
              >
                <X class="w-5 h-5" />
              </button>
            </div>

            <!-- Modal Body -->
            <div class="p-6 sm:p-8">
              <!-- Success State -->
              <div v-if="submitted" class="text-center py-4 space-y-4">
                <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 class="w-8 h-8" />
                </div>
                <div class="space-y-1.5">
                  <h4 class="text-xl font-extrabold text-slate-900">Application Received!</h4>
                  <p class="text-sm text-slate-600 leading-relaxed">
                    Thank you, <strong>{{ form.firstName }} {{ form.lastName }}</strong>. Our recruitment team will review your resume and reach out via <strong>{{ form.email }}</strong>.
                  </p>
                </div>
                <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    :href="mailtoFallbackHref"
                    class="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-primary-700 font-semibold text-xs transition"
                  >
                    <Mail class="w-4 h-4" />
                    <span>Also Send via Email (info@prosafebiologicals.com)</span>
                  </a>
                  <button
                    type="button"
                    @click="closeApplyModal"
                    class="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs shadow transition"
                  >
                    Done
                  </button>
                </div>
              </div>

              <!-- Application Form -->
              <form
                v-else
                name="career-application"
                method="POST"
                data-netlify="true"
                enctype="multipart/form-data"
                @submit.prevent="handleSubmit"
                class="space-y-4"
              >
                <input type="hidden" name="form-name" value="career-application" />

                <!-- Email * -->
                <div>
                  <label for="apply-email" class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Email <span class="text-rose-500">*</span>
                  </label>
                  <input
                    id="apply-email"
                    name="email"
                    type="email"
                    v-model="form.email"
                    required
                    placeholder="you@example.com"
                    class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm transition"
                  />
                </div>

                <!-- First name * & Last name * -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label for="apply-first-name" class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      First name <span class="text-rose-500">*</span>
                    </label>
                    <input
                      id="apply-first-name"
                      name="firstName"
                      type="text"
                      v-model="form.firstName"
                      required
                      placeholder="First name"
                      class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm transition"
                    />
                  </div>
                  <div>
                    <label for="apply-last-name" class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Last name <span class="text-rose-500">*</span>
                    </label>
                    <input
                      id="apply-last-name"
                      name="lastName"
                      type="text"
                      v-model="form.lastName"
                      required
                      placeholder="Last name"
                      class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm transition"
                    />
                  </div>
                </div>

                <!-- Resume * -->
                <div>
                  <label for="apply-resume" class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Resume <span class="text-rose-500">*</span>
                  </label>
                  <label
                    for="apply-resume"
                    class="flex items-center justify-between w-full px-4 py-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 hover:bg-blue-50/50 hover:border-primary-400 cursor-pointer transition text-sm"
                  >
                    <div class="flex items-center space-x-2.5 min-w-0">
                      <Upload class="w-4 h-4 text-primary-600 shrink-0" />
                      <span class="truncate" :class="resumeFileName ? 'text-slate-800 font-semibold' : 'text-slate-500'">
                        {{ resumeFileName || 'Choose Resume (PDF, DOC, DOCX)' }}
                      </span>
                    </div>
                    <span class="text-xs font-bold text-primary-600 shrink-0 ml-2">Browse</span>
                  </label>
                  <input
                    id="apply-resume"
                    name="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    @change="handleFileChange"
                    class="sr-only"
                  />
                </div>

                <!-- Job title -->
                <div>
                  <label for="apply-job-title" class="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Job title
                  </label>
                  <input
                    id="apply-job-title"
                    name="jobTitle"
                    type="text"
                    v-model="form.jobTitle"
                    placeholder="e.g. QC Microbiologist, R&D Scientist, Internship"
                    class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm transition"
                  />
                </div>

                <!-- Submit Button -->
                <div class="pt-2 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    @click="closeApplyModal"
                    class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    :disabled="isSubmitting"
                    class="px-6 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm shadow-md transition disabled:opacity-50 inline-flex items-center space-x-2"
                  >
                    <span>{{ isSubmitting ? 'Submitting...' : 'Submit Application' }}</span>
                    <ArrowRight v-if="!isSubmitting" class="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Mail, ArrowRight, X, Upload, CheckCircle2 } from 'lucide-vue-next'

const showApplyModal = ref(false)
const isSubmitting = ref(false)
const submitted = ref(false)
const resumeFile = ref(null)
const resumeFileName = ref('')

const form = ref({
  email: '',
  firstName: '',
  lastName: '',
  jobTitle: ''
})

const openApplyModal = (role = '') => {
  submitted.value = false
  form.value.jobTitle = role
  showApplyModal.value = true
}

const closeApplyModal = () => {
  showApplyModal.value = false
  if (submitted.value) {
    form.value = { email: '', firstName: '', lastName: '', jobTitle: '' }
    resumeFile.value = null
    resumeFileName.value = ''
    submitted.value = false
  }
}

const handleFileChange = (event) => {
  const file = event.target.files?.[0] || null
  resumeFile.value = file
  resumeFileName.value = file ? file.name : ''
}

const mailtoFallbackHref = computed(() => {
  const role = form.value.jobTitle ? ` - ${form.value.jobTitle}` : ''
  const subject = encodeURIComponent(`Job Application${role} (${form.value.firstName} ${form.value.lastName})`)
  const body = encodeURIComponent(
    `Hello Prosafe Biologicals Team,\n\n` +
      `Name: ${form.value.firstName} ${form.value.lastName}\n` +
      `Email: ${form.value.email}\n` +
      `Job Title: ${form.value.jobTitle || 'General / Internship'}\n` +
      `Resume File: ${resumeFileName.value || 'Attached'}\n\n` +
      `Please find my resume attached.\n`
  )
  return `mailto:info@prosafebiologicals.com?subject=${subject}&body=${body}`
})

const handleSubmit = async () => {
  isSubmitting.value = true
  try {
    const formData = new FormData()
    formData.append('form-name', 'career-application')
    formData.append('email', form.value.email)
    formData.append('firstName', form.value.firstName)
    formData.append('lastName', form.value.lastName)
    formData.append('jobTitle', form.value.jobTitle)
    if (resumeFile.value) {
      formData.append('resume', resumeFile.value)
    }
    await fetch('/', {
      method: 'POST',
      body: formData
    }).catch(() => {})
  } finally {
    isSubmitting.value = false
    submitted.value = true
  }
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
