<template>
  <footer class="footer">
    <div class="footer__box">
      <!-- Main Footer Content (2-Column Balanced & Neatly Arranged) -->
      <div class="footer-main-footer-content">
        <!-- Left Column: About Prosafe, Badges, Social -->
        <div class="footer-main-footer-content__left-column">
          <!-- Logo & Brand Name -->
          <div class="footer-main-footer-content__left-column__logo-brand-name">
            <div class="footer-main-footer-content__left-column__logo-brand-name-card">
              <img src="/prosafelogo.png" alt="Prosafe Biologicals" class="footer-main-footer-content__left-column__logo-brand-name-img" />
            </div>
            <div>
              <span class="footer-main-footer-content__left-column__logo-brand-name-label">Prosafe Biologicals</span>
              <span class="footer-main-footer-content__left-column__logo-brand-name-label-2">Ensuring A Healthier Tomorrow</span>
            </div>
          </div>

          <!-- Description -->
          <p class="footer-main-footer-content__left-column__description">
            Prosafe Biologicals LLP, established under the visionary leadership of Dr. Anil Babu Korrapati, is a premier biotechnology pioneer specializing in research, development, and mass manufacturing of stable, high-potency probiotics for human health, nutraceuticals, animal wellness, and agriculture.
          </p>

          <!-- Key Highlights Badges -->
          <div class="footer-main-footer-content__left-column__key-highlights-badges">
            <span class="footer-main-footer-content__left-column__key-highlights-badges-label">
              WHO-GMP Certified
            </span>
            <span class="footer-main-footer-content__left-column__key-highlights-badges-label-2">
              Schedule M Compliant
            </span>
            <span class="footer-main-footer-content__left-column__key-highlights-badges-label-3">
              Blow-Fill-Seal (BFS) Clean Facility
            </span>
            <span class="footer-main-footer-content__left-column__key-highlights-badges-label-4">
              Exports to 10+ Global Markets
            </span>
          </div>

          <!-- Social Links -->
          <div class="footer-main-footer-content__left-column__social-links">
            <a
              href="https://www.linkedin.com/in/prosafe-biologicals-63b629263"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-main-footer-content__left-column__social-links-link"
              aria-label="LinkedIn"
            >
              <Linkedin class="footer-main-footer-content__left-column__social-links-icon" />
            </a>
            <a
              href="https://twitter.com/ProsafeBiologi1"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-main-footer-content__left-column__social-links-link-2"
              aria-label="Twitter / X"
            >
              <Twitter class="footer-main-footer-content__left-column__social-links-icon-2" />
            </a>
            <a
              href="https://instagram.com/prosafe_biologicals"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-main-footer-content__left-column__social-links-link-3"
              aria-label="Instagram"
            >
              <Instagram class="footer-main-footer-content__left-column__social-links-icon-3" />
            </a>
            <a
              href="https://www.facebook.com/profile.html?id=100090103101893"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-main-footer-content__left-column__social-links-link-4"
              aria-label="Facebook"
            >
              <Facebook class="footer-main-footer-content__left-column__social-links-icon-4" />
            </a>
          </div>
        </div>

        <!-- Right Column: Headquarters & Manufacturing Plant Card -->
        <div class="footer-main-footer-content__right-column">
          <div class="footer-main-footer-content__right-column-card">
            <h3 class="footer-main-footer-content__right-column-title">
              Headquarters & Manufacturing Plant
            </h3>

            <div class="footer-main-footer-content__right-column-box">
              <div class="footer-main-footer-content__right-column-row">
                <MapPin class="footer-main-footer-content__right-column-icon" />
                <span class="footer-main-footer-content__right-column-label">
                  Sy. No.: 237/EE/1, Mallepalle (V), G.P Kondapur (M), Sangareddy Dist., Telangana - 502295, India
                </span>
              </div>

              <div class="footer-main-footer-content__right-column-row-2">
                <Phone class="footer-main-footer-content__right-column-icon-2" />
                <a href="tel:+918184855888" class="footer-main-footer-content__right-column-link">
                  +91 81848 55888
                </a>
              </div>

              <div class="footer-main-footer-content__right-column-row-3">
                <Mail class="footer-main-footer-content__right-column-icon-3" />
                <a
                  href="mailto:info.prosafebiologicals@gmail.com"
                  class="footer-main-footer-content__right-column-link-2"
                  @click.prevent="openEmailClient({ subject: 'Inquiry - Prosafe Biologicals' })"
                >
                  info.prosafebiologicals@gmail.com
                </a>
              </div>

              <div class="footer-main-footer-content__right-column-row-4">
                <Clock class="footer-main-footer-content__right-column-icon-4" />
                <span>Working Hours: Mon - Sat: 9:00 AM - 6:00 PM IST</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="footer-bottom-bar">
        <div>
          &copy; {{ currentYear }} Prosafe Biologicals LLP. All rights reserved.
        </div>
        <div class="footer-bottom-bar-row">
          <span>WHO-GMP Compliant</span>
          <span>&bull;</span>
          <span>Schedule M Certified</span>
          <span>&bull;</span>
          <span>BFS Aseptic Clean Facility</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { openEmailClient } from '../utils/mail'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Linkedin,
  Twitter,
  Instagram,
  Facebook
} from 'lucide-vue-next'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style lang="scss" scoped>
.footer {
  border-top-width: 1px;
  border-color: rgba($white, 0.14);
  background-color: $primary-600;
  background-image: $brand-footer-bg;
  padding-top: 2rem;
  padding-bottom: 1.25rem;
  color: rgba($white, 0.86);
}

.footer__box {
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

.footer-main-footer-content {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  align-items: flex-start;
  gap: 2.5rem;
  border-bottom-width: 1px;
  border-color: rgba($white, 0.16);
  padding-bottom: 1.5rem;
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.footer-main-footer-content__left-column {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.25rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 7 / span 7;
  }
}

.footer-main-footer-content__left-column__logo-brand-name {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.875rem;
  }
}

.footer-main-footer-content__left-column__logo-brand-name-card {
  display: inline-block;
  border-radius: 0.75rem;
  background-color: $white;
  padding: 0.625rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
}

.footer-main-footer-content__left-column__logo-brand-name-img {
  height: 2.5rem;
  width: auto;
  object-fit: contain;
}

.footer-main-footer-content__left-column__logo-brand-name-label {
  display: block;
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: $white;
}

.footer-main-footer-content__left-column__logo-brand-name-label-2 {
  display: block;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  color: $sky-300;
}

.footer-main-footer-content__left-column__description {
  max-width: 42rem;
  font-size: 0.875rem;
  line-height: 1.625;
  color: rgba($white, 0.82);
}

.footer-main-footer-content__left-column__key-highlights-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.25rem;
}

.footer-main-footer-content__left-column__key-highlights-badges-label,
.footer-main-footer-content__left-column__key-highlights-badges-label-2,
.footer-main-footer-content__left-column__key-highlights-badges-label-3 {
  border-radius: 0.5rem;
  border: 1px solid rgba($white, 0.2);
  background-color: rgba($white, 0.1);
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $sky-200;
}

.footer-main-footer-content__left-column__key-highlights-badges-label-4 {
  border-radius: 0.5rem;
  border: 1px solid rgba($emerald-400, 0.35);
  background-color: rgba($emerald-500, 0.16);
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $emerald-300;
}

.footer-main-footer-content__left-column__social-links {
  display: flex;
  align-items: center;
  padding-top: 0.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.footer-main-footer-content__left-column__social-links-link {
  display: flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  border: 1px solid rgba($white, 0.18);
  background-color: rgba($white, 0.1);
  color: rgba($white, 0.9);
  transition-property: color, background-color, border-color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $blue-500;
    border-color: $blue-500;
    color: $white;
  }
}

.footer-main-footer-content__left-column__social-links-icon {
  height: 1rem;
  width: 1rem;
}

.footer-main-footer-content__left-column__social-links-link-2 {
  display: flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  border: 1px solid rgba($white, 0.18);
  background-color: rgba($white, 0.1);
  color: rgba($white, 0.9);
  transition-property: color, background-color, border-color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $sky-500;
    border-color: $sky-500;
    color: $white;
  }
}

.footer-main-footer-content__left-column__social-links-icon-2 {
  height: 1rem;
  width: 1rem;
}

.footer-main-footer-content__left-column__social-links-link-3 {
  display: flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  border: 1px solid rgba($white, 0.18);
  background-color: rgba($white, 0.1);
  color: rgba($white, 0.9);
  transition-property: color, background-color, border-color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $pink-600;
    border-color: $pink-600;
    color: $white;
  }
}

.footer-main-footer-content__left-column__social-links-icon-3 {
  height: 1rem;
  width: 1rem;
}

.footer-main-footer-content__left-column__social-links-link-4 {
  display: flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  border: 1px solid rgba($white, 0.18);
  background-color: rgba($white, 0.1);
  color: rgba($white, 0.9);
  transition-property: color, background-color, border-color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $blue-600;
    border-color: $blue-600;
    color: $white;
  }
}

.footer-main-footer-content__left-column__social-links-icon-4 {
  height: 1rem;
  width: 1rem;
}

.footer-main-footer-content__right-column {
  @include lg {
    grid-column: span 5 / span 5;
  }
}

.footer-main-footer-content__right-column-card {
  border-radius: 1rem;
  border: 1px solid rgba($white, 0.18);
  background-color: rgba($primary-800, 0.45);
  padding: 1.5rem;
  box-shadow: 0 8px 24px -8px rgba($primary-900, 0.3);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
  @include sm {
    padding: 1.75rem;
  }
}

.footer-main-footer-content__right-column-title {
  border-left-width: 3px;
  border-color: $sky-400;
  padding-left: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $white;
}

.footer-main-footer-content__right-column-box {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: rgba($white, 0.88);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.875rem;
    margin-bottom: 0px;
  }
}

.footer-main-footer-content__right-column-row {
  display: flex;
  align-items: flex-start;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.footer-main-footer-content__right-column-icon {
  margin-top: 0.125rem;
  height: 1.25rem;
  width: 1.25rem;
  flex-shrink: 0;
  color: $sky-300;
}

.footer-main-footer-content__right-column-label {
  line-height: 1.625;
  color: rgba($white, 0.88);
}

.footer-main-footer-content__right-column-row-2 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.footer-main-footer-content__right-column-icon-2 {
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $sky-300;
}

.footer-main-footer-content__right-column-link {
  font-weight: 500;
  color: $white;
  transition-property: color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $sky-200;
  }
}

.footer-main-footer-content__right-column-row-3 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.footer-main-footer-content__right-column-icon-3 {
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $sky-300;
}

.footer-main-footer-content__right-column-link-2 {
  font-weight: 500;
  color: $white;
  transition-property: color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $sky-200;
  }
}

.footer-main-footer-content__right-column-row-4 {
  display: flex;
  align-items: center;
  border-top-width: 1px;
  border-color: rgba($white, 0.16);
  padding-top: 0.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: rgba($white, 0.75);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.footer-main-footer-content__right-column-icon-4 {
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $sky-300;
}

.footer-bottom-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: rgba($white, 0.72);
  @include md {
    flex-direction: row;
  }
}

.footer-bottom-bar-row {
  display: flex;
  align-items: center;
  color: rgba($white, 0.8);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 1rem;
  }
  @include sm {
    & > :not([hidden]) ~ :not([hidden]) {
      margin-right: 0px;
      margin-left: 1.5rem;
    }
  }
}
</style>
