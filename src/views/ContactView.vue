<template>
  <div ref="pageRoot">
    <!-- Page Header -->
    <div class="contact-page-header">
      <div class="contact-page-header-box">
        <div data-anim="hero" class="contact-page-header-row">
          <router-link to="/" class="contact-page-header-link">Home</router-link>
          <span>/</span>
          <span class="contact-page-header-label-2">Contact</span>
        </div>
        <h1 data-anim="hero" class="contact-page-header-title">Get in Touch With Us</h1>
        <p data-anim="hero" class="contact-page-header-text">
          Our team is here to assist you with contract manufacturing inquiries, sample requests, and regulatory documentation.
        </p>
      </div>
    </div>

    <!-- Contact & Form Section -->
    <section class="contact-contact-form">
      <div class="contact-contact-form-box">
        <div class="contact-contact-form-grid">
          <!-- Left: Contact Details -->
          <div data-anim="reveal-left" class="contact-contact-form__left">
            <div>
              <span class="contact-contact-form__left-label">Prosafe Biologicals LLP</span>
              <h2 class="contact-contact-form__left-title">We'd Love to Hear From You</h2>
              <p class="contact-contact-form__left-text">
                Whether you require third-party manufacturing, private label quotes, or custom spore formulation trials, our experts respond to all corporate inquiries within 24 business hours.
              </p>
            </div>

            <div class="contact-contact-form__left-box-2">
              <!-- Item 1: Plant Address -->
              <div class="contact-contact-form__left__item-1 shadow-xs">
                <div class="contact-contact-form__left__item-1-row">
                  <MapPin class="contact-contact-form__left__item-1-icon" />
                </div>
                <div>
                  <h4 class="contact-contact-form__left__item-1-title">Manufacturing Plant & Corporate Office</h4>
                  <p class="contact-contact-form__left__item-1-text">
                    Sy. No.: 237/EE/1, Mallepalle (V), G.P Kondapur (M),<br />
                    Sangareddy District, Telangana - 502295, India.
                  </p>
                </div>
              </div>

              <!-- Item 2: Phone -->
              <div class="contact-contact-form__left__item-2 shadow-xs">
                <div class="contact-contact-form__left__item-2-row">
                  <Phone class="contact-contact-form__left__item-2-icon" />
                </div>
                <div>
                  <h4 class="contact-contact-form__left__item-2-title">Direct Phone & WhatsApp</h4>
                  <p class="contact-contact-form__left__item-2-text">
                    Call: <a href="tel:+918184855888" class="contact-contact-form__left__item-2-link">+91 81848 55888</a>
                  </p>
                  <p class="contact-contact-form__left__item-2-text-2">Monday to Saturday: 9:00 AM - 6:00 PM IST</p>
                </div>
              </div>

              <!-- Item 3: Email -->
              <div class="contact-contact-form__left__item-3 shadow-xs">
                <div class="contact-contact-form__left__item-3-row">
                  <Mail class="contact-contact-form__left__item-3-icon" />
                </div>
                <div>
                  <h4 class="contact-contact-form__left__item-3-title">Email Inquiries</h4>
                  <p class="contact-contact-form__left__item-3-text">
                    General: <a href="mailto:info.prosafebiologicals@gmail.com" class="contact-contact-form__left__item-3-link" @click.prevent="openEmailClient({ subject: 'Inquiry - Prosafe Biologicals' })">info.prosafebiologicals@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            <!-- Global Export Notice -->
            <div class="contact-contact-form__left__global-export-notice">
              <h4 class="contact-contact-form__left__global-export-notice-title">
                <Globe class="contact-contact-form__left__global-export-notice-icon" />
                <span>International Regulatory Support</span>
              </h4>
              <p class="contact-contact-form__left__global-export-notice-text">
                Export dossiers available in CTD/ACTD format for partners across the US, Southeast Asia, CIS, and Middle East.
              </p>
            </div>
          </div>

          <!-- Right: Interactive Inquiry Form -->
          <div data-anim="reveal-right" class="contact-contact-form__right">
            <div class="contact-contact-form__right-card">
              <div class="contact-contact-form__right-box">
                <h3 class="contact-contact-form__right-title">Request a Formulation Quote</h3>
                <p class="contact-contact-form__right-text">Fill out the details below and our technical director will get in touch.</p>
              </div>

              <!-- Success Alert -->
              <div v-if="submitted" class="contact-contact-form__right__success-alert">
                <CheckCircle2 class="contact-contact-form__right__success-alert-icon" />
                <div>
                  <p class="contact-contact-form__right__success-alert-text">Thank you for contacting Prosafe Biologicals!</p>
                  <p class="contact-contact-form__right__success-alert-text-2">Your inquiry has been logged. Our representative will follow up via email or phone shortly.</p>
                </div>
              </div>

              <form v-else novalidate @submit.prevent="handleSubmit" class="contact-contact-form__right-form">
                <div class="contact-contact-form__right-grid">
                  <div>
                    <label class="contact-contact-form__right-label">Your Name <span class="required-asterisk">*</span></label>
                    <input
                      type="text"
                      v-model="form.name"
                      required
                      placeholder="e.g. Dr. Ramesh Kumar"
                      class="contact-contact-form__right-field"
                      :class="{ 'input-invalid': errors.name }"
                      :aria-invalid="Boolean(errors.name)"
                      @input="clearError('name')"
                    />
                    <p v-if="errors.name" class="field-error">{{ errors.name }}</p>
                  </div>
                  <div>
                    <label class="contact-contact-form__right-label-2">Work Email <span class="required-asterisk">*</span></label>
                    <input
                      type="email"
                      v-model="form.email"
                      required
                      placeholder="name@company.com"
                      class="contact-contact-form__right-field-2"
                      :class="{ 'input-invalid': errors.email }"
                      :aria-invalid="Boolean(errors.email)"
                      @input="clearError('email')"
                    />
                    <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
                  </div>
                </div>

                <div class="contact-contact-form__right-grid-2">
                  <div>
                    <label class="contact-contact-form__right-label-3">Phone / WhatsApp Number <span class="required-asterisk">*</span></label>
                    <input
                      type="tel"
                      v-model="form.phone"
                      required
                      placeholder="+91 98765 43210"
                      class="contact-contact-form__right-field-3"
                      :class="{ 'input-invalid': errors.phone }"
                      :aria-invalid="Boolean(errors.phone)"
                      @input="clearError('phone')"
                    />
                    <p v-if="errors.phone" class="field-error">{{ errors.phone }}</p>
                  </div>
                  <div>
                    <label class="contact-contact-form__right-label-4">Company / Organization</label>
                    <input
                      type="text"
                      v-model="form.company"
                      placeholder="Pharma / Nutraceutical Brand"
                      class="contact-contact-form__right-field-4"
                    />
                  </div>
                </div>

                <div>
                  <label class="contact-contact-form__right-label-5">Service / Division of Interest</label>
                  <select
                    v-model="form.interest"
                    class="contact-contact-form__right-field-5"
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
                  <label class="contact-contact-form__right-label-6">Detailed Requirements / Message</label>
                  <textarea
                    rows="4"
                    v-model="form.message"
                    placeholder="Specify batch size, format (BFS liquid, capsule, powder sachet), target CFU potency, and packaging preferences..."
                    class="contact-contact-form__right-field-6"
                  ></textarea>
                </div>

                <div class="contact-contact-form__right-box-8">
                  <button
                    type="submit"
                    :disabled="isSubmitting"
                    class="contact-contact-form__right-btn"
                  >
                    <span v-if="!isSubmitting">Submit Inquiry</span>
                    <span v-else>Processing Request...</span>
                    <ArrowRight v-if="!isSubmitting" class="contact-contact-form__right-icon" />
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
import { usePageAnimations } from '../composables/usePageAnimations'
import { openEmailClient, FORMSUBMIT_AJAX_URL } from '../utils/mail'
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  CheckCircle2,
  ArrowRight
} from 'lucide-vue-next'

const pageRoot = ref(null)
usePageAnimations(pageRoot)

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
const errors = ref({
  name: '',
  email: '',
  phone: ''
})

const clearError = (field) => {
  if (errors.value[field]) {
    errors.value[field] = ''
  }
}

const validateForm = () => {
  const nextErrors = { name: '', email: '', phone: '' }
  const nameVal = form.value.name.trim()
  const emailVal = form.value.email.trim()
  const phoneVal = form.value.phone.trim()

  if (!nameVal) {
    nextErrors.name = 'This field is required.'
  }

  if (!emailVal) {
    nextErrors.email = 'This field is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    nextErrors.email = 'Please enter a valid work email address.'
  }

  if (!phoneVal) {
    nextErrors.phone = 'This field is required.'
  } else if (phoneVal.replace(/\D/g, '').length < 7) {
    nextErrors.phone = 'Please enter a valid phone or WhatsApp number.'
  }

  errors.value = nextErrors
  return !nextErrors.name && !nextErrors.email && !nextErrors.phone
}

const buildQuoteEmailOptions = () => ({
  subject: `Formulation Quote Request - ${form.value.interest} (${form.value.name.trim()})`,
  body:
    `Hello Prosafe Biologicals Team,\n\n` +
    `Name: ${form.value.name.trim()}\n` +
    `Work Email: ${form.value.email.trim()}\n` +
    `Phone / WhatsApp: ${form.value.phone.trim()}\n` +
    `Company / Organization: ${form.value.company.trim() || 'N/A'}\n` +
    `Service / Division of Interest: ${form.value.interest}\n\n` +
    `Requirements / Message:\n${form.value.message.trim() || 'N/A'}\n`
})

const handleSubmit = async () => {
  if (!validateForm()) return
  isSubmitting.value = true
  try {
    const emailOpts = buildQuoteEmailOptions()
    const formData = new FormData()
    formData.append('_subject', emailOpts.subject)
    formData.append('_replyto', form.value.email.trim())
    formData.append('_template', 'table')
    formData.append('_captcha', 'false')
    formData.append('Name', form.value.name.trim())
    formData.append('Work Email', form.value.email.trim())
    formData.append('Phone / WhatsApp', form.value.phone.trim())
    formData.append('Company / Organization', form.value.company.trim() || 'N/A')
    formData.append('Service / Division of Interest', form.value.interest)
    formData.append('Detailed Requirements / Message', form.value.message.trim() || 'N/A')

    const res = await fetch(FORMSUBMIT_AJAX_URL, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData
    })

    if (!res.ok) {
      openEmailClient(emailOpts)
    }
  } catch {
    openEmailClient(buildQuoteEmailOptions())
  } finally {
    isSubmitting.value = false
    submitted.value = true
  }
}
</script>

<style lang="scss" scoped>
.contact-page-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.contact-page-header-box {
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

.contact-page-header-row {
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

.contact-page-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.contact-page-header-label-2 {
  color: $white;
}

.contact-page-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3rem;
    line-height: 1;
  }
}

.contact-page-header-text {
  margin-top: 0.5rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba($white, 0.86);
}

.contact-contact-form {
  background-color: $slate-50;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.contact-contact-form-box {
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

.contact-contact-form-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 3rem;
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.contact-contact-form__left {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 2rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 5 / span 5;
  }
}

.contact-contact-form__left-label {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.contact-contact-form__left-title {
  margin-top: 0.25rem;
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  color: $slate-900;
}

.contact-contact-form__left-text {
  margin-top: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.contact-contact-form__left-box-2 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.5rem;
    margin-bottom: 0px;
  }
}

.contact-contact-form__left__item-1 {
  display: flex;
  align-items: flex-start;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 1.25rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 1rem;
  }
}

.contact-contact-form__left__item-1-row {
  display: flex;
  height: 3rem;
  width: 3rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $blue-50;
  color: $primary-600;
}

.contact-contact-form__left__item-1-icon {
  height: 1.5rem;
  width: 1.5rem;
}

.contact-contact-form__left__item-1-title {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.contact-contact-form__left__item-1-text {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.contact-contact-form__left__item-2 {
  display: flex;
  align-items: flex-start;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 1.25rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 1rem;
  }
}

.contact-contact-form__left__item-2-row {
  display: flex;
  height: 3rem;
  width: 3rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $emerald-50;
  color: $emerald-600;
}

.contact-contact-form__left__item-2-icon {
  height: 1.5rem;
  width: 1.5rem;
}

.contact-contact-form__left__item-2-title {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.contact-contact-form__left__item-2-text {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-600;
}

.contact-contact-form__left__item-2-link {
  font-weight: 700;
  color: $primary-600;
  &:hover {
    text-decoration-line: underline;
  }
}

.contact-contact-form__left__item-2-text-2 {
  margin-top: 0.125rem;
  font-size: 11px;
  color: $slate-400;
}

.contact-contact-form__left__item-3 {
  display: flex;
  align-items: flex-start;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 1.25rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 1rem;
  }
}

.contact-contact-form__left__item-3-row {
  display: flex;
  height: 3rem;
  width: 3rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $indigo-50;
  color: $indigo-600;
}

.contact-contact-form__left__item-3-icon {
  height: 1.5rem;
  width: 1.5rem;
}

.contact-contact-form__left__item-3-title {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.contact-contact-form__left__item-3-text {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-600;
}

.contact-contact-form__left__item-3-link {
  font-weight: 700;
  color: $primary-600;
  &:hover {
    text-decoration-line: underline;
  }
}

.contact-contact-form__left__global-export-notice {
  border-radius: 1rem;
  background-image: linear-gradient(to right, $blue-900, $indigo-900 );
  padding: 1.25rem;
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
}

.contact-contact-form__left__global-export-notice-title {
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.contact-contact-form__left__global-export-notice-icon {
  height: 1rem;
  width: 1rem;
  color: $blue-300;
}

.contact-contact-form__left__global-export-notice-text {
  margin-top: 0.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $blue-200;
}

.contact-contact-form__right {
  @include lg {
    grid-column: span 7 / span 7;
  }
}

.contact-contact-form__right-card {
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 2rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  @include sm {
    padding: 2.5rem;
  }
}

.contact-contact-form__right-box {
  margin-bottom: 1.5rem;
}

.contact-contact-form__right-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  color: $slate-900;
}

.contact-contact-form__right-text {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.contact-contact-form__right__success-alert {
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $emerald-200;
  background-color: $emerald-50;
  padding: 1rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $emerald-800;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.contact-contact-form__right__success-alert-icon {
  margin-top: 0.125rem;
  height: 1.25rem;
  width: 1.25rem;
  flex-shrink: 0;
  color: $emerald-600;
}

.contact-contact-form__right__success-alert-text {
  font-weight: 700;
}

.contact-contact-form__right__success-alert-text-2 {
  margin-top: 0.125rem;
  font-size: 0.75rem;
  line-height: 1rem;
}

.contact-contact-form__right-form {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.contact-contact-form__right-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.contact-contact-form__right-label {
  margin-bottom: 0.25rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  color: $slate-700;
}

.contact-contact-form__right-field {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.contact-contact-form__right-label-2 {
  margin-bottom: 0.25rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  color: $slate-700;
}

.contact-contact-form__right-field-2 {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.contact-contact-form__right-grid-2 {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.contact-contact-form__right-label-3 {
  margin-bottom: 0.25rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  color: $slate-700;
}

.contact-contact-form__right-field-3 {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.contact-contact-form__right-label-4 {
  margin-bottom: 0.25rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  color: $slate-700;
}

.contact-contact-form__right-field-4 {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.contact-contact-form__right-label-5 {
  margin-bottom: 0.25rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  color: $slate-700;
}

.contact-contact-form__right-field-5 {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.contact-contact-form__right-label-6 {
  margin-bottom: 0.25rem;
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  color: $slate-700;
}

.contact-contact-form__right-field-6 {
  width: 100%;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $slate-200;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 0px $white, 0 0 0 2px $primary-600;
  }
}

.contact-contact-form__right-box-8 {
  padding-top: 0.5rem;
}

.contact-contact-form__right-btn {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-top: 0.875rem;
  padding-bottom: 0.875rem;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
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

.contact-contact-form__right-icon {
  height: 1rem;
  width: 1rem;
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
