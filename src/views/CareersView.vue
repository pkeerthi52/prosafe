<template>
  <div ref="pageRoot">
    <!-- Page Header -->
    <div class="careers-page-header">
      <div class="careers-page-header-box">
        <div data-anim="hero" class="careers-page-header-row">
          <router-link to="/" class="careers-page-header-link">Home</router-link>
          <span>/</span>
          <span class="careers-page-header-label-2">Careers</span>
        </div>
        <h1 data-anim="hero" class="careers-page-header-title">Careers at Prosafe Biologicals</h1>
        <p data-anim="hero" class="careers-page-header-text">
          Join our mission to engineer groundbreaking biopharmaceutical and probiotic solutions that transform lives worldwide.
        </p>
      </div>
    </div>

    <!-- Culture Section -->
    <section class="careers-culture">
      <div class="careers-culture-box">
        <div class="careers-culture-grid">
          <div data-anim="reveal-left" class="careers-culture-box-2">
            <div class="careers-culture-box-3">Work With Us</div>
            <h2 class="careers-culture-title">
              Build the Future of Life Sciences
            </h2>
            <p class="careers-culture-text">
              At Prosafe Biologicals, our people are our biggest strength. We foster an environment of continuous scientific learning, operational discipline, and rapid professional growth. Whether you are an experienced microbiologist, quality assurance specialist, or regulatory affairs professional, your contributions make a tangible impact on global health.
            </p>

            <div class="careers-culture-grid-2">
              <div class="careers-culture-card">
                <h4 class="careers-culture-title-2">World-Class Mentorship</h4>
                <p class="careers-culture-text-2">Directly learn and collaborate alongside veteran scientists with decades of biotechnology leadership.</p>
              </div>
              <div class="careers-culture-card-2">
                <h4 class="careers-culture-title-3">Cutting-Edge Equipment</h4>
                <p class="careers-culture-text-3">Hands-on experience with BFS automation, modern bioreactors, and Class 100 cleanroom environments.</p>
              </div>
            </div>
          </div>

          <div data-anim="reveal-right" class="careers-culture-box-4">
            <div class="careers-culture-card-3">
              <img
                src="/career/1.png"
                alt="Careers at Prosafe"
                class="careers-culture-img"
                @error="(e) => e.target.src = '/facilities/3.png'"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Current Openings & Apply Now CTA -->
    <section class="careers-current-openings-apply">
      <div data-anim="reveal" class="careers-current-openings-apply-box">
        <div class="careers-current-openings-apply-box-2">
          <p class="careers-current-openings-apply-text">Current Openings</p>
          <h3 class="careers-current-openings-apply-title">
            Interested in Joining the Prosafe Family?
          </h3>
          <p class="careers-current-openings-apply-text-2">
            Looking for full-time opportunities or internships? Submit your details and resume online, or reach out to our team directly.
          </p>
        </div>

        <div class="careers-current-openings-apply-card">
          <div>
            <button
              type="button"
              @click="openApplyModal('')"
              class="careers-current-openings-apply-btn"
            >
              <span>Apply Now</span>
              <ArrowRight class="careers-current-openings-apply-icon" />
            </button>
          </div>

          <div class="careers-current-openings-apply-box-4">
            <p class="careers-current-openings-apply-text-3">Or email your resume directly to:</p>
            <a
              href="mailto:info.prosafebiologicals@gmail.com?subject=Job%20Application%20-%20Prosafe%20Biologicals"
              class="careers-current-openings-apply-link"
              @click.prevent="openEmailClient({ subject: 'Job Application - Prosafe Biologicals' })"
            >
              <Mail class="careers-current-openings-apply-icon-2" />
              <span>info.prosafebiologicals@gmail.com</span>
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
          class="careers-career-application-modal-row"
          @click.self="closeApplyModal"
        >
          <div class="careers-career-application-modal-card">
            <!-- Modal Header -->
            <div class="careers-career-application-modal__modal-header">
              <div>
                <h3 class="careers-career-application-modal__modal-header-title">Apply to Prosafe Biologicals</h3>
                <p class="careers-career-application-modal__modal-header-text">Complete the form below to submit your application.</p>
              </div>
              <button
                type="button"
                @click="closeApplyModal"
                aria-label="Close application form"
                class="careers-career-application-modal__modal-header-btn"
              >
                <X class="careers-career-application-modal__modal-header-icon" />
              </button>
            </div>

            <!-- Modal Body -->
            <div class="careers-career-application-modal__modal-body">
              <!-- Success State -->
              <div v-if="submitted" class="careers-career-application-modal__modal-body__success-state">
                <div class="careers-career-application-modal__modal-body__success-state-circle">
                  <CheckCircle2 class="careers-career-application-modal__modal-body__success-state-icon" />
                </div>
                <div class="careers-career-application-modal__modal-body__success-state-box">
                  <h4 class="careers-career-application-modal__modal-body__success-state-title">Application Received!</h4>
                  <p class="careers-career-application-modal__modal-body__success-state-text">
                    Thank you, <strong>{{ form.firstName }} {{ form.lastName }}</strong>. Our recruitment team will review your resume and reach out via <strong>{{ form.email }}</strong>.
                  </p>
                </div>
                <div class="careers-career-application-modal__modal-body__success-state-row">
                  <a
                    :href="mailtoFallbackHref"
                    class="careers-career-application-modal__modal-body__success-state-link"
                    @click.prevent="openApplicationEmail"
                  >
                    <Mail class="careers-career-application-modal__modal-body__success-state-icon-2" />
                    <span>Also Send via Email (info.prosafebiologicals@gmail.com)</span>
                  </a>
                  <button
                    type="button"
                    @click="closeApplyModal"
                    class="careers-career-application-modal__modal-body__success-state-btn"
                  >
                    Done
                  </button>
                </div>
              </div>

              <!-- Application Form -->
              <form
                v-else
                novalidate
                name="career-application"
                method="POST"
                data-netlify="true"
                enctype="multipart/form-data"
                @submit.prevent="handleSubmit"
                class="careers-career-application-modal__modal-body__application-form"
              >
                <input type="hidden" name="form-name" value="career-application" />

                <!-- Email * -->
                <div>
                  <label for="apply-email" class="careers-career-application-modal__modal-body__application-form__email-label">
                    Email <span class="required-asterisk">*</span>
                  </label>
                  <input
                    id="apply-email"
                    name="email"
                    type="email"
                    v-model="form.email"
                    required
                    placeholder="you@example.com"
                    class="careers-career-application-modal__modal-body__application-form__email-field"
                    :class="{ 'input-invalid': errors.email }"
                    :aria-invalid="Boolean(errors.email)"
                    @input="clearError('email')"
                  />
                  <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
                </div>

                <!-- First name * & Last name * -->
                <div class="careers-career-application-modal__modal-body__application-form__first-name-last">
                  <div>
                    <label for="apply-first-name" class="careers-career-application-modal__modal-body__application-form__first-name-last-label">
                      First name <span class="required-asterisk">*</span>
                    </label>
                    <input
                      id="apply-first-name"
                      name="firstName"
                      type="text"
                      v-model="form.firstName"
                      required
                      placeholder="First name"
                      class="careers-career-application-modal__modal-body__application-form__first-name-last-field"
                      :class="{ 'input-invalid': errors.firstName }"
                      :aria-invalid="Boolean(errors.firstName)"
                      @input="clearError('firstName')"
                    />
                    <p v-if="errors.firstName" class="field-error">{{ errors.firstName }}</p>
                  </div>
                  <div>
                    <label for="apply-last-name" class="careers-career-application-modal__modal-body__application-form__first-name-last-label-3">
                      Last name <span class="required-asterisk">*</span>
                    </label>
                    <input
                      id="apply-last-name"
                      name="lastName"
                      type="text"
                      v-model="form.lastName"
                      required
                      placeholder="Last name"
                      class="careers-career-application-modal__modal-body__application-form__first-name-last-field-2"
                      :class="{ 'input-invalid': errors.lastName }"
                      :aria-invalid="Boolean(errors.lastName)"
                      @input="clearError('lastName')"
                    />
                    <p v-if="errors.lastName" class="field-error">{{ errors.lastName }}</p>
                  </div>
                </div>

                <!-- Resume * -->
                <div>
                  <label for="apply-resume" class="careers-career-application-modal__modal-body__application-form__resume-label">
                    Resume <span class="required-asterisk">*</span>
                  </label>
                  <label
                    for="apply-resume"
                    class="careers-career-application-modal__modal-body__application-form__resume-label-3 hover:border-primary-400"
                    :class="{ 'input-invalid': errors.resume }"
                  >
                    <div class="careers-career-application-modal__modal-body__application-form__resume-row">
                      <Upload class="careers-career-application-modal__modal-body__application-form__resume-icon" />
                      <span class="careers-career-application-modal__modal-body__application-form__resume-label-4" :class="resumeFileName ? 'careers-career-application-modal__modal-body__application-form__resume-label-4--m1' : 'careers-career-application-modal__modal-body__application-form__resume-label-4--m2'">
                        {{ resumeFileName || 'Choose Resume (PDF, DOC, DOCX)' }}
                      </span>
                    </div>
                    <span class="careers-career-application-modal__modal-body__application-form__resume-label-5">Browse</span>
                  </label>
                  <input
                    id="apply-resume"
                    name="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    @change="handleFileChange"
                    class="careers-career-application-modal__modal-body__application-form__resume-field"
                  />
                  <p v-if="errors.resume" class="field-error">{{ errors.resume }}</p>
                </div>

                <!-- Job title -->
                <div>
                  <label for="apply-job-title" class="careers-career-application-modal__modal-body__application-form__job-title-label">
                    Job title
                  </label>
                  <input
                    id="apply-job-title"
                    name="jobTitle"
                    type="text"
                    v-model="form.jobTitle"
                    placeholder="e.g. QC Microbiologist, R&D Scientist, Internship"
                    class="careers-career-application-modal__modal-body__application-form__job-title-field"
                  />
                </div>

                <!-- Submit Button -->
                <div class="careers-career-application-modal__modal-body__application-form__submit-button">
                  <button
                    type="button"
                    @click="closeApplyModal"
                    class="careers-career-application-modal__modal-body__application-form__submit-button-btn"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    :disabled="isSubmitting"
                    class="careers-career-application-modal__modal-body__application-form__submit-button-btn-2"
                  >
                    <span>{{ isSubmitting ? 'Submitting...' : 'Submit Application' }}</span>
                    <ArrowRight v-if="!isSubmitting" class="careers-career-application-modal__modal-body__application-form__submit-button-icon" />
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
import { usePageAnimations } from '../composables/usePageAnimations'
import { openEmailClient, buildMailtoUrl, FORMSUBMIT_AJAX_URL } from '../utils/mail'
import { Mail, ArrowRight, X, Upload, CheckCircle2 } from 'lucide-vue-next'

const pageRoot = ref(null)
usePageAnimations(pageRoot)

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

const errors = ref({
  email: '',
  firstName: '',
  lastName: '',
  resume: ''
})

const clearError = (field) => {
  if (errors.value[field]) {
    errors.value[field] = ''
  }
}

const openApplyModal = (role = '') => {
  submitted.value = false
  errors.value = { email: '', firstName: '', lastName: '', resume: '' }
  form.value.jobTitle = role
  showApplyModal.value = true
}

const closeApplyModal = () => {
  showApplyModal.value = false
  errors.value = { email: '', firstName: '', lastName: '', resume: '' }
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
  if (file) clearError('resume')
}

const validateForm = () => {
  const nextErrors = { email: '', firstName: '', lastName: '', resume: '' }
  const emailVal = form.value.email.trim()
  const firstVal = form.value.firstName.trim()
  const lastVal = form.value.lastName.trim()

  if (!emailVal) {
    nextErrors.email = 'This field is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    nextErrors.email = 'Please enter a valid email address.'
  }

  if (!firstVal) {
    nextErrors.firstName = 'This field is required.'
  }

  if (!lastVal) {
    nextErrors.lastName = 'This field is required.'
  }

  if (!resumeFile.value) {
    nextErrors.resume = 'This field is required.'
  }

  errors.value = nextErrors
  return !nextErrors.email && !nextErrors.firstName && !nextErrors.lastName && !nextErrors.resume
}

const buildApplicationEmailOptions = () => {
  const role = form.value.jobTitle ? ` - ${form.value.jobTitle}` : ''
  return {
    subject: `Job Application${role} (${form.value.firstName} ${form.value.lastName})`,
    body:
      `Hello Prosafe Biologicals Team,\n\n` +
      `Name: ${form.value.firstName} ${form.value.lastName}\n` +
      `Email: ${form.value.email}\n` +
      `Job Title: ${form.value.jobTitle || 'General / Internship'}\n` +
      `Resume File: ${resumeFileName.value || 'Attached'}\n\n` +
      `Please find my resume attached.\n`
  }
}

const mailtoFallbackHref = computed(() => buildMailtoUrl(buildApplicationEmailOptions()))

const openApplicationEmail = () => {
  openEmailClient(buildApplicationEmailOptions())
}

const handleSubmit = async () => {
  if (!validateForm()) return
  isSubmitting.value = true
  try {
    const emailOpts = buildApplicationEmailOptions()
    const formData = new FormData()
    formData.append('_subject', emailOpts.subject)
    formData.append('_replyto', form.value.email.trim())
    formData.append('_template', 'table')
    formData.append('_captcha', 'false')
    formData.append('Email', form.value.email.trim())
    formData.append('First Name', form.value.firstName.trim())
    formData.append('Last Name', form.value.lastName.trim())
    formData.append('Job Title', form.value.jobTitle.trim() || 'General / Internship')
    if (resumeFile.value) {
      formData.append('attachment', resumeFile.value)
    }

    const res = await fetch(FORMSUBMIT_AJAX_URL, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData
    })

    if (!res.ok) {
      openApplicationEmail()
    }
  } catch {
    openApplicationEmail()
  } finally {
    isSubmitting.value = false
    submitted.value = true
  }
}
</script>

<style lang="scss" scoped>
.careers-page-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.careers-page-header-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 80rem;
  padding-left: 1rem;
  padding-right: 1rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.careers-page-header-row {
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $sky-200;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.careers-page-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.careers-page-header-label-2 {
  color: $white;
}

.careers-page-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3rem;
    line-height: 1;
  }
}

.careers-page-header-text {
  margin-top: 0.5rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba($white, 0.86);
}

.careers-culture {
  background-color: $white;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.careers-culture-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 80rem;
  padding-left: 1rem;
  padding-right: 1rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.careers-culture-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  align-items: center;
  gap: 2.5rem;
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.careers-culture-box-2 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.25rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 7 / span 7;
  }
}

.careers-culture-box-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.careers-culture-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.careers-culture-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.careers-culture-grid-2 {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1rem;
  padding-top: 0.5rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.careers-culture-card {
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1rem;
}

.careers-culture-title-2 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.careers-culture-text-2 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.careers-culture-card-2 {
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1rem;
}

.careers-culture-title-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.careers-culture-text-3 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.careers-culture-box-4 {
  display: flex;
  justify-content: center;
  @include lg {
    grid-column: span 5 / span 5;
  }
}

.careers-culture-card-3 {
  width: 100%;
  max-width: 26rem;
  overflow: hidden;
  border-radius: 1.5rem;
  border: 1px solid $slate-200;
  background-color: $white;
  padding: 0.625rem;
  box-shadow: 0 16px 30px -8px rgba($slate-900, 0.12), 0 6px 12px -4px rgba($slate-900, 0.06);
}

.careers-culture-img {
  display: block;
  width: 100%;
  max-height: 25rem;
  border-radius: 1rem;
  object-fit: contain;
}

.careers-current-openings-apply {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.careers-current-openings-apply-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 48rem;
  padding-left: 1rem;
  padding-right: 1rem;
  text-align: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.5rem;
    margin-bottom: 0px;
  }
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.careers-current-openings-apply-box-2 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
}

.careers-current-openings-apply-text {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.careers-current-openings-apply-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  color: $slate-900;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.careers-current-openings-apply-text-2 {
  margin-left: auto;
  margin-right: auto;
  max-width: 36rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.careers-current-openings-apply-card {
  margin-left: auto;
  margin-right: auto;
  max-width: 32rem;
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: rgba($blue-200, 0.8);
  background-color: rgba($blue-50, 0.7);
  padding: 2rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.25rem;
    margin-bottom: 0px;
  }
}

.careers-current-openings-apply-btn {
  display: inline-flex;
  transform: none;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 2rem;
  padding-right: 2rem;
  padding-top: 0.875rem;
  padding-bottom: 0.875rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($blue-600, 0.25), 0 2px 4px -2px rgba($blue-600, 0.25);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    transform: translateY(-0.125rem);
    background-color: $primary-700;
  }
}

.careers-current-openings-apply-icon {
  height: 1rem;
  width: 1rem;
}

.careers-current-openings-apply-box-4 {
  border-top-width: 1px;
  border-color: rgba($blue-200, 0.7);
  padding-top: 0.75rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.375rem;
    margin-bottom: 0px;
  }
}

.careers-current-openings-apply-text-3 {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 500;
  color: $slate-500;
}

.careers-current-openings-apply-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $primary-700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    color: $primary-800;
    text-decoration-line: underline;
  }
}

.careers-current-openings-apply-icon-2 {
  height: 1.25rem;
  width: 1.25rem;
}

.careers-career-application-modal-row {
  position: fixed;
  inset: 0px;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  background-color: rgba($slate-950, 0.8);
  padding: 1rem;
}

.careers-career-application-modal-card {
  position: relative;
  margin-top: auto;
  margin-bottom: auto;
  width: 100%;
  max-width: 32rem;
  overflow: hidden;
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  box-shadow: 0 25px 50px -12px rgba($black, 0.25);
}

.careers-career-application-modal__modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-image: linear-gradient(to right, $slate-900, $primary-900, $slate-900 );
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 1rem;
  padding-bottom: 1rem;
  color: $white;
}

.careers-career-application-modal__modal-header-title {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 800;
  line-height: 1.25;
}

.careers-career-application-modal__modal-header-text {
  margin-top: 0.125rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $blue-200;
}

.careers-career-application-modal__modal-header-btn {
  border-radius: 0.5rem;
  padding: 0.375rem;
  color: $slate-300;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: rgba($white, 0.1);
    color: $white;
  }
}

.careers-career-application-modal__modal-header-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.careers-career-application-modal__modal-body {
  padding: 1.5rem;
  @include sm {
    padding: 2rem;
  }
}

.careers-career-application-modal__modal-body__success-state {
  padding-top: 1rem;
  padding-bottom: 1rem;
  text-align: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.careers-career-application-modal__modal-body__success-state-circle {
  margin-left: auto;
  margin-right: auto;
  display: flex;
  height: 3.5rem;
  width: 3.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $emerald-100;
  color: $emerald-600;
}

.careers-career-application-modal__modal-body__success-state-icon {
  height: 2rem;
  width: 2rem;
}

.careers-career-application-modal__modal-body__success-state-box {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.375rem;
    margin-bottom: 0px;
  }
}

.careers-career-application-modal__modal-body__success-state-title {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 800;
  color: $slate-900;
}

.careers-career-application-modal__modal-body__success-state-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.careers-career-application-modal__modal-body__success-state-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding-top: 0.5rem;
}

.careers-career-application-modal__modal-body__success-state-link {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $blue-50;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $primary-700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    background-color: $blue-100;
  }
}

.careers-career-application-modal__modal-body__success-state-icon-2 {
  height: 1rem;
  width: 1rem;
}

.careers-career-application-modal__modal-body__success-state-btn {
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  color: $white;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $primary-700;
  }
}

.careers-career-application-modal__modal-body__application-form {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.careers-career-application-modal__modal-body__application-form__email-label {
  margin-bottom: 0.375rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  color: $slate-700;
}

.careers-career-application-modal__modal-body__application-form__email-label-2 {
  color: $rose-500;
}

.careers-career-application-modal__modal-body__application-form__email-field {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: rgba($slate-50, 0.6);
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:focus {
    background-color: $white;
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.careers-career-application-modal__modal-body__application-form__first-name-last {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.careers-career-application-modal__modal-body__application-form__first-name-last-label {
  margin-bottom: 0.375rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  color: $slate-700;
}

.careers-career-application-modal__modal-body__application-form__first-name-last-label-2 {
  color: $rose-500;
}

.careers-career-application-modal__modal-body__application-form__first-name-last-field {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: rgba($slate-50, 0.6);
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:focus {
    background-color: $white;
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.careers-career-application-modal__modal-body__application-form__first-name-last-label-3 {
  margin-bottom: 0.375rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  color: $slate-700;
}

.careers-career-application-modal__modal-body__application-form__first-name-last-label-4 {
  color: $rose-500;
}

.careers-career-application-modal__modal-body__application-form__first-name-last-field-2 {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: rgba($slate-50, 0.6);
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:focus {
    background-color: $white;
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.careers-career-application-modal__modal-body__application-form__resume-label {
  margin-bottom: 0.375rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  color: $slate-700;
}

.careers-career-application-modal__modal-body__application-form__resume-label-2 {
  color: $rose-500;
}

.careers-career-application-modal__modal-body__application-form__resume-label-3 {
  display: flex;
  width: 100%;
  cursor: pointer;
  align-items: center;
  justify-content: space-between;
  border-radius: 0.75rem;
  border-width: 1px;
  border-style: dashed;
  border-color: $slate-300;
  background-color: rgba($slate-50, 0.7);
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: rgba($blue-50, 0.5);
  }
}

.careers-career-application-modal__modal-body__application-form__resume-row {
  display: flex;
  min-width: 0px;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.625rem;
  }
}

.careers-career-application-modal__modal-body__application-form__resume-icon {
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $primary-600;
}

.careers-career-application-modal__modal-body__application-form__resume-label-4 {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.careers-career-application-modal__modal-body__application-form__resume-label-4--m1 {
  font-weight: 600;
  color: $slate-800;
}

.careers-career-application-modal__modal-body__application-form__resume-label-4--m2 {
  color: $slate-500;
}

.careers-career-application-modal__modal-body__application-form__resume-label-5 {
  margin-left: 0.5rem;
  flex-shrink: 0;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  color: $primary-600;
}

.careers-career-application-modal__modal-body__application-form__resume-field {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.careers-career-application-modal__modal-body__application-form__job-title-label {
  margin-bottom: 0.375rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  color: $slate-700;
}

.careers-career-application-modal__modal-body__application-form__job-title-field {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: rgba($slate-50, 0.6);
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:focus {
    background-color: $white;
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.careers-career-application-modal__modal-body__application-form__submit-button {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 0.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.careers-career-application-modal__modal-body__application-form__submit-button-btn {
  border-radius: 0.75rem;
  background-color: $slate-100;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  color: $slate-700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $slate-200;
  }
}

.careers-career-application-modal__modal-body__application-form__submit-button-btn-2 {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    background-color: $primary-700;
  }
  &:disabled {
    opacity: 0.5;
  }
}

.careers-career-application-modal__modal-body__application-form__submit-button-icon {
  height: 1rem;
  width: 1rem;
}

// ---- component-specific styles (pre-existing) ----
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.required-asterisk {
  color: #dc2626;
  font-weight: 700;
}

.input-invalid {
  border-color: #dc2626 !important;
  background-color: #fef2f2;
  &:focus {
    box-shadow: 0 0 0 0px $white, 0 0 0 2px #dc2626 !important;
  }
}

.field-error {
  margin-top: 0.35rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: #dc2626;
}
</style>
