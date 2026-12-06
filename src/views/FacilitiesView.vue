<template>
  <div>
    <!-- Page Header -->
    <div class="facilities-page-header">
      <div class="facilities-page-header-box">
        <div class="facilities-page-header-row">
          <router-link to="/" class="facilities-page-header-link">Home</router-link>
          <span>/</span>
          <span class="facilities-page-header-label-2">Facilities</span>
        </div>
        <h1 class="facilities-page-header-title">Our Manufacturing & Lab Facilities</h1>
        <p class="facilities-page-header-text">
          Cutting-edge biotechnology infrastructure designed exclusively for probiotics development and sterile Blow-Fill-Seal packaging.
        </p>
      </div>
    </div>

    <!-- Facility Navigation Tabs -->
    <section class="facilities-facility-navigation-tabs shadow-xs">
      <div class="facilities-facility-navigation-tabs-box">
        <div class="facilities-facility-navigation-tabs-row">
          <button
            v-for="item in facilities"
            :key="item.id"
            @click="activeFacility = item.id"
            class="facilities-facility-navigation-tabs-btn"
            :class="activeFacility === item.id ? 'facilities-facility-navigation-tabs-btn--m1' : 'facilities-facility-navigation-tabs-btn--m2'"
          >
            {{ item.name }}
          </button>
        </div>
      </div>
    </section>

    <!-- Active Facility Detailed View -->
    <section class="facilities-active-facility-detailed">
      <div class="facilities-active-facility-detailed-box">
        <div
          v-for="item in currentFacilityList"
          :key="item.id"
          class="facilities-active-facility-detailed-grid"
        >
          <div class="facilities-active-facility-detailed-box-2">
            <span class="facilities-active-facility-detailed-label">
              {{ item.badge }}
            </span>
            <h2 class="facilities-active-facility-detailed-title">
              {{ item.name }}
            </h2>
            <p class="facilities-active-facility-detailed-text">
              {{ item.subtitle }}
            </p>
            <p class="facilities-active-facility-detailed-text-2">
              {{ item.description }}
            </p>

            <div class="facilities-active-facility-detailed-box-3">
              <h4 class="facilities-active-facility-detailed-title-2">Key Capabilities & Standards:</h4>
              <ul class="facilities-active-facility-detailed-list">
                <li v-for="(pt, idx) in item.points" :key="idx" class="facilities-active-facility-detailed-item">
                  <CheckCircle2 class="facilities-active-facility-detailed-icon" />
                  <span>{{ pt }}</span>
                </li>
              </ul>
            </div>

            <div class="facilities-active-facility-detailed-row">
              <router-link
                to="/contact"
                class="facilities-active-facility-detailed-link"
              >
                <span>Inquire About Production Slots</span>
                <ArrowRight class="facilities-active-facility-detailed-icon-2" />
              </router-link>
              <a
                href="/products/DOC-20200213-WA0055. (1).pdf"
                target="_blank"
                class="facilities-active-facility-detailed-link-2"
              >
                <Download class="facilities-active-facility-detailed-icon-3" />
                <span>Download Tech Brochure</span>
              </a>
            </div>
          </div>

          <div class="facilities-active-facility-detailed-box-4">
            <div class="facilities-active-facility-detailed-card">
              <img
                :src="item.image"
                :alt="item.name"
                class="facilities-active-facility-detailed-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Facilities & Technological Edge -->
    <section class="facilities-technological-edge">
      <div class="facilities-technological-edge-box">
        <div class="facilities-technological-edge-grid">
          <div class="facilities-technological-edge-box-2">
            <div class="facilities-technological-edge-box-3">Manufacturing Superiority</div>
            <h2 class="facilities-technological-edge-title">
              State-of-the-Art Aseptic Blow-Fill-Seal (BFS) Infrastructure
            </h2>
            <p class="facilities-technological-edge-text">
              Our purpose-built facility in Telangana operates automated Blow-Fill-Seal (BFS), syrup-filling, sachet, capsule, and tablet lines under strict Class 100 / Grade A aseptic controls — delivering shelf-stable probiotic formulations across multiple dosage forms under one roof.
            </p>

            <ul class="facilities-technological-edge-list">
              <li class="facilities-technological-edge-item">
                <div class="facilities-technological-edge-circle">
                  <Check class="facilities-technological-edge-icon" />
                </div>
                <span>Zero particulate contamination with Grade A continuous laminar airflow</span>
              </li>
              <li class="facilities-technological-edge-item-2">
                <div class="facilities-technological-edge-circle-2">
                  <Check class="facilities-technological-edge-icon-2" />
                </div>
                <span>Thermal stability profiling under stringent ICH Zone IVb conditions</span>
              </li>
              <li class="facilities-technological-edge-item-3">
                <div class="facilities-technological-edge-circle-3">
                  <Check class="facilities-technological-edge-icon-3" />
                </div>
                <span>Automated oral liquid, syrup, sachet, capsule &amp; tablet manufacturing lines</span>
              </li>
            </ul>

            <div class="facilities-technological-edge-row">
              <router-link
                to="/contact"
                class="facilities-technological-edge-link"
              >
                <span>Schedule a Facility Tour</span>
                <ArrowRight class="facilities-technological-edge-icon-4" />
              </router-link>
              <router-link
                to="/gallery"
                class="facilities-technological-edge-link-2"
              >
                <span>View Equipment Gallery</span>
              </router-link>
            </div>
          </div>

          <div class="facilities-technological-edge-grid-2">
            <div class="facilities-technological-edge-card group">
              <img src="/facilities/lab-1.jpg" alt="Prosafe QC Laboratory Calibration & Testing" loading="lazy" class="facilities-technological-edge-img" />
            </div>
            <div class="facilities-technological-edge-card-2 group">
              <img src="/facilities/lab-2.jpg" alt="Prosafe Analytical Titration Laboratory" loading="lazy" class="facilities-technological-edge-img-2" />
            </div>
            <div class="facilities-technological-edge-card-3 group">
              <img src="/facilities/lab-3.jpg" alt="Prosafe Formulation & Centrifuge Lab" loading="lazy" class="facilities-technological-edge-img-3" />
            </div>
            <div class="facilities-technological-edge-card-4 group">
              <img src="/facilities/lab-4.jpg" alt="Prosafe Microbiology Colony Counting Lab" loading="lazy" class="facilities-technological-edge-img-4" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Facility Highlights Grid -->
    <section class="facilities-facility-highlights-grid">
      <div class="facilities-facility-highlights-grid-box">
        <div class="facilities-facility-highlights-grid-box-2">
          <div class="facilities-facility-highlights-grid-box-3">Advanced Instrumentation</div>
          <h2 class="facilities-facility-highlights-grid-title">
            Engineered For Microbial Safety & Quality Control
          </h2>
        </div>

        <div class="facilities-facility-highlights-grid-grid">
          <div class="facilities-facility-highlights-grid-card">
            <h4 class="facilities-facility-highlights-grid-title-2">Continuous Fermenters</h4>
            <p class="facilities-facility-highlights-grid-text">
              Automated sanitary bioreactors with closed sterile steam-in-place (SIP) and clean-in-place (CIP) loops.
            </p>
          </div>
          <div class="facilities-facility-highlights-grid-card-2">
            <h4 class="facilities-facility-highlights-grid-title-3">Aseptic BFS Machinery</h4>
            <p class="facilities-facility-highlights-grid-text-2">
              Sterile Blow-Fill-Seal system forming, filling and hermetically sealing liquid probiotic mini vials.
            </p>
          </div>
          <div class="facilities-facility-highlights-grid-card-3">
            <h4 class="facilities-facility-highlights-grid-title-4">Zone IVb Stability Testing</h4>
            <p class="facilities-facility-highlights-grid-text-3">
              Climatic chambers simulating 40°C / 75% RH for rigorous tropical zone shelf-life certification.
            </p>
          </div>
          <div class="facilities-facility-highlights-grid-card-4">
            <h4 class="facilities-facility-highlights-grid-title-5">Class 100 Clean Zones</h4>
            <p class="facilities-facility-highlights-grid-text-4">
              Multi-tiered HEPA air handling systems preventing any microbial cross-contamination during handling.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { facilities } from '../data/facilities'
import { Check, CheckCircle2, ArrowRight, Download } from 'lucide-vue-next'

const activeFacility = ref('quality-control')

const currentFacilityList = computed(() => {
  return facilities.filter(f => f.id === activeFacility.value)
})
</script>

<style lang="scss" scoped>
.facilities-page-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.facilities-page-header-box {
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

.facilities-page-header-row {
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

.facilities-page-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.facilities-page-header-label-2 {
  color: $white;
}

.facilities-page-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3rem;
    line-height: 1;
  }
}

.facilities-page-header-text {
  margin-top: 0.5rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba($white, 0.86);
}

.facilities-facility-navigation-tabs {
  position: sticky;
  top: 5rem;
  z-index: 30;
  border-bottom-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
}

.facilities-facility-navigation-tabs-box {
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

.facilities-facility-navigation-tabs-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.facilities-facility-navigation-tabs-btn {
  border-radius: 0.75rem;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.facilities-facility-navigation-tabs-btn--m1 {
  background-color: $primary-600;
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
}

.facilities-facility-navigation-tabs-btn--m2 {
  background-color: $slate-100;
  color: $slate-700;
  &:hover {
    background-color: $slate-200;
  }
}

.facilities-active-facility-detailed {
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.facilities-active-facility-detailed-box {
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

.facilities-active-facility-detailed-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  align-items: center;
  gap: 3rem;
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 2rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  @include sm {
    padding: 3rem;
  }
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.facilities-active-facility-detailed-box-2 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.5rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 6 / span 6;
  }
}

.facilities-active-facility-detailed-label {
  border-radius: 9999px;
  background-color: $blue-100;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-700;
}

.facilities-active-facility-detailed-title {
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

.facilities-active-facility-detailed-text {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 600;
  color: $primary-600;
}

.facilities-active-facility-detailed-text-2 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.facilities-active-facility-detailed-box-3 {
  padding-top: 0.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.facilities-active-facility-detailed-title-2 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.facilities-active-facility-detailed-list {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
}

.facilities-active-facility-detailed-item {
  display: flex;
  align-items: flex-start;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.facilities-active-facility-detailed-icon {
  margin-top: 0.125rem;
  height: 1.25rem;
  width: 1.25rem;
  flex-shrink: 0;
  color: $emerald-500;
}

.facilities-active-facility-detailed-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1rem;
}

.facilities-active-facility-detailed-link {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  font-weight: 600;
  color: $white;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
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
}

.facilities-active-facility-detailed-icon-2 {
  height: 1rem;
  width: 1rem;
}

.facilities-active-facility-detailed-link-2 {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $slate-100;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  font-weight: 600;
  color: $slate-800;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    background-color: $slate-200;
  }
}

.facilities-active-facility-detailed-icon-3 {
  height: 1rem;
  width: 1rem;
  color: $slate-600;
}

.facilities-active-facility-detailed-box-4 {
  @include lg {
    grid-column: span 6 / span 6;
  }
}

.facilities-active-facility-detailed-card {
  overflow: hidden;
  border-radius: 1rem;
  border-width: 4px;
  border-color: $slate-100;
  background-color: $slate-900;
  box-shadow: 0 25px 50px -12px rgba($black, 0.25);
}

.facilities-active-facility-detailed-img {
  height: 20rem;
  width: 100%;
  object-fit: cover;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 500ms;
  &:hover {
    transform: scale(1.05);
  }
  @include sm {
    height: 24rem;
  }
}

.facilities-facility-highlights-grid {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.facilities-facility-highlights-grid-box {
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

.facilities-facility-highlights-grid-box-2 {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 4rem;
  max-width: 48rem;
  text-align: center;
}

.facilities-facility-highlights-grid-box-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.facilities-facility-highlights-grid-title {
  margin-top: 0.25rem;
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

.facilities-facility-highlights-grid-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1.5rem;
  @include md {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @include lg {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.facilities-facility-highlights-grid-card {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.facilities-facility-highlights-grid-title-2 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
}

.facilities-facility-highlights-grid-text {
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.facilities-facility-highlights-grid-card-2 {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.facilities-facility-highlights-grid-title-3 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
}

.facilities-facility-highlights-grid-text-2 {
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.facilities-facility-highlights-grid-card-3 {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.facilities-facility-highlights-grid-title-4 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
}

.facilities-facility-highlights-grid-text-3 {
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.facilities-facility-highlights-grid-card-4 {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.facilities-facility-highlights-grid-title-5 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
}

.facilities-facility-highlights-grid-text-4 {
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.facilities-technological-edge {
  background-color: $white;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  @include sm {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }
}

.facilities-technological-edge-box {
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

.facilities-technological-edge-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  align-items: center;
  gap: 3rem;
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.facilities-technological-edge-box-2 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.5rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 6 / span 6;
  }
}

.facilities-technological-edge-box-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.facilities-technological-edge-title {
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

.facilities-technological-edge-text {
  line-height: 1.625;
  color: $slate-600;
}

.facilities-technological-edge-list {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.facilities-technological-edge-item {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.facilities-technological-edge-circle {
  display: flex;
  height: 1.5rem;
  width: 1.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $blue-100;
  color: $primary-600;
}

.facilities-technological-edge-icon {
  height: 0.875rem;
  width: 0.875rem;
}

.facilities-technological-edge-item-2 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.facilities-technological-edge-circle-2 {
  display: flex;
  height: 1.5rem;
  width: 1.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $blue-100;
  color: $primary-600;
}

.facilities-technological-edge-icon-2 {
  height: 0.875rem;
  width: 0.875rem;
}

.facilities-technological-edge-item-3 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.facilities-technological-edge-circle-3 {
  display: flex;
  height: 1.5rem;
  width: 1.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $blue-100;
  color: $primary-600;
}

.facilities-technological-edge-icon-3 {
  height: 0.875rem;
  width: 0.875rem;
}

.facilities-technological-edge-row {
  display: flex;
  align-items: center;
  padding-top: 1rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 1rem;
  }
}

.facilities-technological-edge-link {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  font-weight: 600;
  color: $white;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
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
}

.facilities-technological-edge-icon-4 {
  height: 1rem;
  width: 1rem;
}

.facilities-technological-edge-link-2 {
  display: inline-flex;
  align-items: center;
  border-radius: 0.75rem;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  font-weight: 600;
  color: $slate-700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    color: $primary-600;
  }
}

.facilities-technological-edge-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  @include lg {
    grid-column: span 6 / span 6;
  }
}

.facilities-technological-edge-card,
.facilities-technological-edge-card-2,
.facilities-technological-edge-card-3,
.facilities-technological-edge-card-4 {
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border-radius: 1rem;
  border: 1px solid $slate-200;
  background-color: $slate-100;
  box-shadow: 0 6px 16px -4px rgba($slate-900, 0.12), 0 2px 6px -2px rgba($slate-900, 0.06);
  transition: box-shadow 250ms ease, transform 250ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 24px -6px rgba($slate-900, 0.16), 0 4px 10px -2px rgba($slate-900, 0.08);
  }
}

.facilities-technological-edge-img,
.facilities-technological-edge-img-2,
.facilities-technological-edge-img-3,
.facilities-technological-edge-img-4 {
  display: block;
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center 22%;
  filter: brightness(1.03) contrast(1.04) saturate(1.06);
  transition: transform 450ms cubic-bezier(0.4, 0, 0.2, 1);

  .group:hover & {
    transform: scale(1.06);
  }
}
</style>
