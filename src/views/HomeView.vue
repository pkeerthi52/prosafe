<template>
  <div ref="pageRoot">
    <!-- Hero Section — light sky-blue banner with clear, uncropped product showcase -->
    <section class="home-hero-sky-blue hero-sky">
      <!-- Soft light glows (bokeh feel) -->
      <div class="home-hero-sky-blue__soft-light-glows"></div>
      <div class="home-hero-sky-blue-circle"></div>

      <div class="home-hero-sky-blue__inner">
        <!-- Left: Copy & Actions -->
        <div class="home-hero-sky-blue__left-box">
          <div data-anim="hero-left" class="home-hero-sky-blue__left-card">
            <span class="home-hero-sky-blue__left-label"></span>
            <span>Pioneering Probiotics Biotechnology</span>
          </div>

          <h1 data-anim="hero-left" class="home-hero-sky-blue__left-title">
            Next Generation Probiotics
            <span class="home-hero-sky-blue__left-label-3">
              for the Overall Human Health
            </span>
          </h1>

          <p data-anim="hero-left" class="home-hero-sky-blue__left-text">
            Prosafe Biologicals develops and manufactures clinically backed probiotic formulations—from strain selection to finished dosage forms—for healthcare and wellness brands worldwide.
          </p>

          <!-- Key Highlights -->
          <div data-anim="hero-left" class="home-hero-sky-blue__left__key-highlights">
            <div class="home-hero-sky-blue__left__key-highlights-row">
              <CheckCircle2 class="home-hero-sky-blue__left__key-highlights-icon" />
              <span>WHO-GMP &amp; ISO 9001:2015</span>
            </div>
            <div class="home-hero-sky-blue__left__key-highlights-row-2">
              <CheckCircle2 class="home-hero-sky-blue__left__key-highlights-icon-2" />
              <span>Aseptic BFS Facility</span>
            </div>
            <div class="home-hero-sky-blue__left__key-highlights-row-3">
              <CheckCircle2 class="home-hero-sky-blue__left__key-highlights-icon-3" />
              <span>Exports to 17+ Nations</span>
            </div>
          </div>

          <!-- CTA Buttons (3 distinct brand colors, consistent icons) -->
          <div data-anim="hero-left" class="home-hero-sky-blue__left__cta-buttons">
            <router-link
              to="/products"
              class="home-hero-sky-blue__left__cta-buttons-link"
            >
              <span>Explore Formulations</span>
              <ArrowRight class="home-hero-sky-blue__left__cta-buttons-icon" />
            </router-link>

            <router-link
              to="/contact"
              class="home-hero-sky-blue__left__cta-buttons-link-2"
            >
              <FileText class="home-hero-sky-blue__left__cta-buttons-icon" />
              <span>Request Quote</span>
            </router-link>

            <button
              type="button"
              @click="showVideoModal = true"
              class="home-hero-sky-blue__left__cta-buttons-btn group"
            >
              <span class="home-hero-sky-blue__left__cta-buttons-label-3">
                <Play class="home-hero-sky-blue__left__cta-buttons-icon-2" />
              </span>
              <span>Watch Video</span>
            </button>
          </div>
        </div>

        <!-- Right: Full, clear, uncropped product range -->
        <div data-anim="hero-right" class="home-hero-sky-blue__right">
          <img
            src="/hero-products.jpg"
            alt="Prosafe Biologicals probiotic formulations and product range"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            class="home-hero-sky-blue__right-img"
          />
        </div>
      </div>
    </section>

    <!-- Key Metrics Ribbon -->
    <section class="home-key-metrics-ribbon">
      <div class="home-key-metrics-ribbon-box">
        <div data-anim="stagger" class="home-key-metrics-ribbon-grid">
          <div data-anim-item class="home-key-metrics-ribbon-box-2">
            <div data-count-to="100" data-count-suffix="M+" class="home-key-metrics-ribbon-box-3">100M+</div>
            <p class="home-key-metrics-ribbon-text">Single-Dose Vials Produced</p>
          </div>
          <div data-anim-item class="home-key-metrics-ribbon-box-4">
            <div data-count-to="17" data-count-suffix="+" class="home-key-metrics-ribbon-box-5">17+</div>
            <p class="home-key-metrics-ribbon-text-2">Export Partner Countries</p>
          </div>
          <div data-anim-item class="home-key-metrics-ribbon-box-6">
            <div data-count-to="6" data-count-suffix="+" class="home-key-metrics-ribbon-box-7">6+</div>
            <p class="home-key-metrics-ribbon-text-3">Probiotic Dosage Forms</p>
          </div>
          <div data-anim-item class="home-key-metrics-ribbon-box-8">
            <div data-count-to="100" data-count-suffix="%" class="home-key-metrics-ribbon-box-9">100%</div>
            <p class="home-key-metrics-ribbon-text-4">Viability &amp; Stability Tested</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Divisions Overview (4 Active Divisions) -->
    <section class="home-core-divisions-overview">
      <div class="home-core-divisions-overview-box">
        <div data-anim="reveal" class="home-core-divisions-overview-box-2">
          <div class="home-core-divisions-overview-box-3">Our Capabilities</div>
          <h2 class="home-core-divisions-overview-title">
            What We Formulate &amp; Manufacture
          </h2>
          <p class="home-core-divisions-overview-text">
            Prosafe engineers live probiotic solutions across four specialised divisions — from clinical formulations to custom private-label manufacturing.
          </p>
        </div>

        <div data-anim="stagger" class="home-core-divisions-overview-grid">
          <div
            v-for="cat in categoryCards"
            :key="cat.key"
            data-anim-item
            class="home-core-divisions-overview-stack card-hover group"
          >
            <div :class="cat.iconBg" class="home-core-divisions-overview-circle">
              <component :is="cat.icon" class="home-core-divisions-overview-box-4" :class="cat.iconColor" />
            </div>

            <h3 class="home-core-divisions-overview-title-2">
              {{ cat.label }}
            </h3>

            <p class="home-core-divisions-overview-text-2">
              {{ cat.description }}
            </p>

            <router-link
              :to="cat.link"
              :class="cat.btnColor"
              class="home-core-divisions-overview-link"
            >
              <span>Learn More</span>
              <ArrowRight class="home-core-divisions-overview-icon" />
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products Showcase -->
    <section class="home-featured-products-showcase">
      <div class="home-featured-products-showcase-box">
        <div data-anim="reveal" class="home-featured-products-showcase-stack">
          <div>
            <div class="home-featured-products-showcase-box-3">Product Showcase</div>
            <h2 class="home-featured-products-showcase-title">
              Popular Formulations &amp; Pack Shots
            </h2>
          </div>
          <router-link
            to="/products"
            class="home-featured-products-showcase-link"
          >
            <span>View All {{ products.length }} Formulations</span>
            <ArrowRight class="home-featured-products-showcase-icon" />
          </router-link>
        </div>

        <div data-anim="stagger" class="home-featured-products-showcase-grid">
          <div
            v-for="product in featuredProducts"
            :key="product.id"
            data-anim-item
            class="home-featured-products-showcase-stack-2 card-hover"
          >
            <div>
              <div class="home-featured-products-showcase-row">
                <span class="home-featured-products-showcase-label-2">
                  {{ product.category }}
                </span>
                <span class="home-featured-products-showcase-label-3">
                  {{ product.badge }}
                </span>
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="home-featured-products-showcase-img"
                  @error="(e) => e.target.src = '/newprod/1.png'"
                />
              </div>

              <div class="home-featured-products-showcase-box-5">
                <h3 class="home-featured-products-showcase-title-2">{{ product.name }}</h3>
                <p class="home-featured-products-showcase-text">{{ product.genericName }}</p>
                <p class="home-featured-products-showcase-text-2">
                  {{ product.summary }}
                </p>
              </div>
            </div>

            <div class="home-featured-products-showcase-row-2">
              <router-link
                :to="`/products/${product.slug}`"
                class="home-featured-products-showcase-link-2"
              >
                <span>Full Specifications</span>
                <ArrowRight class="home-featured-products-showcase-icon-2" />
              </router-link>
              <router-link
                to="/contact"
                class="home-featured-products-showcase-link-3"
              >
                Inquire
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- We Deal With — Different Dosage Forms (Movable Left/Right Carousel) -->
    <section
      class="home-we-deal-different"
      @mouseenter="pauseDosageAutoplay"
      @mouseleave="startDosageAutoplay"
    >
      <div class="home-we-deal-different-box">
        <div data-anim="reveal" class="home-we-deal-different-box-2">
          <div class="home-we-deal-different-card">
            Different Dosage Forms
          </div>
          <h2 class="home-we-deal-different-title">
            We Deal With
          </h2>
          <p class="home-we-deal-different-text">
            Versatile probiotic manufacturing across eight specialized dosage formats — engineered for stability and easy administration.
          </p>
        </div>

        <div data-anim="reveal" class="home-we-deal-different-row">
          <!-- Left Arrow -->
          <button
            type="button"
            aria-label="Previous dosage form"
            @click="prevDosage"
            class="home-we-deal-different__left-arrow"
          >
            <ChevronLeft class="home-we-deal-different__left-arrow-icon" />
          </button>

          <!-- Movable Dosage Forms Track -->
          <div class="home-we-deal-different__movable-dosage-forms">
            <div
              class="home-we-deal-different__movable-dosage-forms-row"
              :class="dosageTransition ? 'home-we-deal-different__movable-dosage-forms-row--m1' : ''"
              :style="{ transform: `translateX(-${dosageIndex * (100 / visibleDosages)}%)` }"
            >
              <div
                v-for="(item, idx) in loopedDosageForms"
                :key="`${item.label}-${idx}`"
                class="home-we-deal-different__movable-dosage-forms-stack group"
                :style="{ width: `${100 / visibleDosages}%` }"
              >
                <router-link to="/products" class="home-we-deal-different__movable-dosage-forms-link">
                  <div class="home-we-deal-different__movable-dosage-forms-circle">
                    <img
                      :src="item.image"
                      :alt="item.label"
                      loading="lazy"
                      class="home-we-deal-different__movable-dosage-forms-img"
                    />
                  </div>
                  <span class="home-we-deal-different__movable-dosage-forms-label">
                    {{ item.label }}
                  </span>
                </router-link>
              </div>
            </div>
          </div>

          <!-- Right Arrow -->
          <button
            type="button"
            aria-label="Next dosage form"
            @click="nextDosage"
            class="home-we-deal-different__right-arrow"
          >
            <ChevronRight class="home-we-deal-different__right-arrow-icon" />
          </button>
        </div>
      </div>
    </section>

    <!-- Products Catalogue Section -->
    <section class="home-products-catalogue">
      <div class="home-products-catalogue-box">
        <div data-anim="reveal" class="home-products-catalogue-header">
          <p class="home-products-catalogue-eyebrow">Browse By Category</p>
          <h2 class="home-products-catalogue-title">Products Catalogue</h2>
          <p class="home-products-catalogue-subtitle">
            Science-backed probiotic and nutraceutical formulations across 10 specialised health categories.
          </p>
        </div>

        <div data-anim="stagger" class="home-products-catalogue-grid">
          <router-link
            v-for="(cat, idx) in productCategories"
            :key="cat.key"
            :to="`/products/category/${cat.slug}`"
            data-anim-item
            class="home-products-catalogue-card group"
            :aria-label="`View ${cat.label} products`"
          >
            <div class="home-products-catalogue-bg" :class="cat.fallback"></div>
            <img
              v-if="!failedCategoryImages[cat.key]"
              :src="cat.image"
              :alt="cat.label"
              loading="lazy"
              class="home-products-catalogue-img"
              @error="failedCategoryImages[cat.key] = true"
            />
            <div class="home-products-catalogue-overlay"></div>

            <span class="home-products-catalogue-num">
              {{ String(idx + 1).padStart(2, '0') }}
            </span>

            <div class="home-products-catalogue-content">
              <h3 class="home-products-catalogue-card-title">{{ cat.label }}</h3>
              <p class="home-products-catalogue-card-tags">{{ cat.tags.join(' · ') }}</p>
              <span class="home-products-catalogue-badge">
                {{ countForCategory(cat) ? `${countForCategory(cat)} product${countForCategory(cat) !== 1 ? 's' : ''}` : 'Coming soon' }}
                <ArrowRight class="home-products-catalogue-badge-icon" />
              </span>
            </div>
          </router-link>
        </div>

        <div class="home-products-catalogue-actions">
          <router-link to="/products" class="home-products-catalogue-btn-primary">
            <span>Explore Full Catalogue</span>
            <ArrowRight class="home-products-catalogue-btn-icon" />
          </router-link>
          <a
            href="/products/Prosafe-Official-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="home-products-catalogue-btn-secondary"
          >
            <Download class="home-products-catalogue-btn-icon" />
            <span>Download Official Brochure</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Client Trust Section (All 51 Partner Companies — Full Color) -->
    <section class="home-client-trust">
      <div data-anim="zoom" class="home-client-trust-box">
        <p class="home-client-trust-eyebrow">National &amp; International Tie-Ups</p>
        <h3 class="home-client-trust-title">
          Trusted By Leading Pharmaceutical &amp; Healthcare Brands Globally
        </h3>

        <div class="home-client-trust-grid">
          <div
            v-for="partner in partnerLogos"
            :key="partner.src"
            :title="partner.name"
            class="home-client-trust-card shadow-xs"
          >
            <img
              :src="partner.src"
              :alt="partner.name"
              loading="lazy"
              decoding="async"
              class="home-client-trust-img"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Our Certifications — Clean Badge Medallion Carousel (Bottom of Home Page) -->
    <section
      class="home-certifications-clean-badge"
      @mouseenter="pauseCertAutoplay"
      @mouseleave="startCertAutoplay"
    >
      <div class="home-certifications-clean-badge-box">
        <div data-anim="reveal" class="home-certifications-clean-badge-box-2">
          <p class="home-certifications-clean-badge-text">Quality &amp; Regulatory Standards</p>
          <h2 class="home-certifications-clean-badge-title">Our Certifications</h2>
        </div>

        <div data-anim="reveal" class="home-certifications-clean-badge-row">
          <!-- Left Arrow -->
          <button
            type="button"
            aria-label="Previous certification"
            @click="prevCert"
            class="home-certifications-clean-badge__left-arrow"
          >
            <ChevronLeft class="home-certifications-clean-badge__left-arrow-icon" />
          </button>

          <!-- Carousel Viewport -->
          <div class="home-certifications-clean-badge__carousel-viewport">
            <div
              class="home-certifications-clean-badge__carousel-viewport-row"
              :class="certTransition ? 'home-certifications-clean-badge__carousel-viewport-row--m1' : ''"
              :style="{ transform: `translateX(-${certIndex * (100 / visibleCerts)}%)` }"
            >
              <div
                v-for="(cert, idx) in loopedCertifications"
                :key="`${cert.title}-${idx}`"
                class="home-certifications-clean-badge__carousel-viewport-row-2"
                :style="{ width: `${100 / visibleCerts}%` }"
              >
                <div
                  class="home-certifications-clean-badge__carousel-viewport-circle"
                  :title="cert.title"
                >
                  <img
                    :src="cert.image"
                    :alt="cert.title"
                    loading="lazy"
                    class="home-certifications-clean-badge__carousel-viewport-img"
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
            class="home-certifications-clean-badge__right-arrow"
          >
            <ChevronRight class="home-certifications-clean-badge__right-arrow-icon" />
          </button>
        </div>
      </div>
    </section>

    <!-- Customer Reviews — Seamless 3-Card Auto-Advancing Carousel -->
    <section
      class="home-customer-reviews-seamless"
      @mouseenter="pauseReviewAutoplay"
      @mouseleave="startReviewAutoplay"
    >
      <div class="home-customer-reviews-seamless-box">
        <div data-anim="reveal" class="home-customer-reviews-seamless-box-2">
          <div class="home-customer-reviews-seamless-card">
            Our Customers
          </div>
          <h2 class="home-customer-reviews-seamless-title">
            What Our Customers Say
          </h2>
          <p class="home-customer-reviews-seamless-text">
            Real experiences from customers trusting Prosafe Biologicals probiotics every day.
          </p>
        </div>

        <div data-anim="reveal" class="home-customer-reviews-seamless-row">
          <!-- Left Arrow -->
          <button
            type="button"
            aria-label="Previous review"
            @click="prevReview"
            class="home-customer-reviews-seamless__left-arrow"
          >
            <ChevronLeft class="home-customer-reviews-seamless__left-arrow-icon" />
          </button>

          <!-- Carousel Viewport -->
          <div class="home-customer-reviews-seamless__carousel-viewport">
            <div
              class="home-customer-reviews-seamless__carousel-viewport-row"
              :class="reviewTransition ? 'home-customer-reviews-seamless__carousel-viewport-row--m1' : ''"
              :style="{ transform: `translateX(-${reviewIndex * (100 / visibleReviews)}%)` }"
            >
              <div
                v-for="(review, idx) in loopedReviews"
                :key="`${review.name}-${idx}`"
                class="home-customer-reviews-seamless__carousel-viewport-stack"
                :style="{ width: `${100 / visibleReviews}%` }"
              >
                <!-- Speech Bubble Card -->
                <div class="home-customer-reviews-seamless__carousel-viewport__speech-bubble-card">
                  <div>
                    <div class="home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-row">
                      <div class="home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-row-2" aria-label="5 out of 5 stars">
                        <Star
                          v-for="n in 5"
                          :key="n"
                          class="home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-icon"
                        />
                      </div>
                      <Quote class="home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-icon-2" />
                    </div>
                    <p class="home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-text">
                      {{ review.text }}
                    </p>
                  </div>
                  <!-- Speech bubble pointer tail -->
                  <div class="home-customer-reviews-seamless__carousel-viewport__speech-bubble-card__speech-bubble-pointer"></div>
                </div>

                <!-- Reviewer Profile -->
                <div class="home-customer-reviews-seamless__carousel-viewport__reviewer-profile">
                  <div class="home-customer-reviews-seamless__carousel-viewport__reviewer-profile-circle">
                    {{ review.initials }}
                  </div>
                  <div>
                    <h4 class="home-customer-reviews-seamless__carousel-viewport__reviewer-profile-title">{{ review.name }}</h4>
                    <p class="home-customer-reviews-seamless__carousel-viewport__reviewer-profile-text">{{ review.role }}</p>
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
            class="home-customer-reviews-seamless__right-arrow"
          >
            <ChevronRight class="home-customer-reviews-seamless__right-arrow-icon" />
          </button>
        </div>

        <!-- Dot Indicators -->
        <div class="home-customer-reviews-seamless__dot-indicators">
          <button
            v-for="(review, idx) in customerReviews"
            :key="review.name"
            type="button"
            :aria-label="`Go to review by ${review.name}`"
            @click="goToReview(idx)"
            class="home-customer-reviews-seamless__dot-indicators-btn"
            :class="(reviewIndex % customerReviews.length) === idx
              ? 'home-customer-reviews-seamless__dot-indicators-btn--m1'
              : 'home-customer-reviews-seamless__dot-indicators-btn--m2'"
          ></button>
        </div>
      </div>
    </section>

    <!-- Industry Location — Interactive Google Maps Section -->
    <section class="home-location-map">
      <div class="home-location-map-box">
        <div data-anim="reveal" class="home-location-map-header">
          <p class="home-location-map-eyebrow">Our Manufacturing Plant</p>
          <p class="home-location-map-subtitle">
            Sy. No.: 237/EE/1, Mallepalle (V), G.P Kondapur (M), Sangareddy Dist., Telangana – 502295, India
          </p>
        </div>

        <div data-anim="reveal" class="home-location-map-card group">
          <iframe
            title="Prosafe Biologicals LLP Location Map"
            src="https://maps.google.com/maps?q=Prosafe%20Biologicals%20LLP%2C%20Mallepalle%2C%20Kondapur%2C%20Sangareddy%2C%20Telangana%20502295&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="home-location-map-iframe"
          ></iframe>

          <!-- Full-card clickable overlay to redirect directly to Google Maps -->
          <a
            href="https://www.google.com/maps/search/?api=1&query=Prosafe+Biologicals+LLP,+Sy.+No.+237/EE/1,+Mallepalle,+Kondapur,+Sangareddy,+Telangana+502295,+India"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Prosafe Biologicals LLP location in Google Maps"
            class="home-location-map-click-layer"
          ></a>

          <!-- Top-right Directions Pill -->
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Prosafe+Biologicals+LLP,+Mallepalle,+Kondapur,+Sangareddy,+Telangana+502295,+India"
            target="_blank"
            rel="noopener noreferrer"
            class="home-location-map-directions-pill"
          >
            <Navigation class="home-location-map-pill-icon" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Video Modal (Mobile & Desktop Optimized) -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="showVideoModal"
          class="home-video-modal-row"
          @click.self="showVideoModal = false"
        >
          <div class="home-video-modal-overlay" @click="showVideoModal = false"></div>

          <div class="home-video-modal-card">
            <!-- Modal Header -->
            <div class="home-video-modal__modal-header">
              <span class="home-video-modal__modal-header-label">
                Prosafe Biologicals — Corporate Video
              </span>
              <div class="home-video-modal__modal-header-row">
                <a
                  href="https://drive.google.com/file/d/14jIvtQXE3k_SNV7M0Fj72HgotUxFWcWx/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="home-video-modal__modal-header-link"
                >
                  <ExternalLink class="home-video-modal__modal-header-icon" />
                  <span>Open Fullscreen</span>
                </a>
                <button
                  type="button"
                  @click="showVideoModal = false"
                  class="home-video-modal__modal-header-btn"
                >
                  <X class="home-video-modal__modal-header-icon-2" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <!-- Responsive 16:9 Video Iframe (removed ?autoplay=1 so mobile browsers don't freeze playback) -->
            <div class="home-video-modal__responsive-16">
              <iframe
                v-if="showVideoModal"
                src="https://drive.google.com/file/d/14jIvtQXE3k_SNV7M0Fj72HgotUxFWcWx/preview"
                class="home-video-modal__responsive-16-frame"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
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
import { ref, reactive, computed, markRaw, onMounted, onBeforeUnmount } from 'vue'
import { usePageAnimations } from '../composables/usePageAnimations'
import { products } from '../data/products'
import { productCategories, productInCategory } from '../data/productCategories'
import {
  ArrowRight,
  CheckCircle2,
  Pill,
  HeartPulse,
  Play,
  FileText,
  ExternalLink,
  X,
  Stethoscope,
  Tag,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Download,
  MapPin,
  Navigation
} from 'lucide-vue-next'

const pageRoot = ref(null)
usePageAnimations(pageRoot)

const showVideoModal = ref(false)
const failedCategoryImages = reactive({})

const countForCategory = (cat) => {
  const rich = products.filter((p) => p.category === cat.key && p.description && p.benefits)
  return rich.length || products.filter((p) => productInCategory(p, cat)).length
}

const popularProductIds = [
  'bacilumax-suspension',
  'enterovar-plus',
  'enterobion',
  'verispore-syrup',
  'lee-biotic-forte',
  'floraguard',
  'combiflora-gg-dry-syrup',
  'prospore-plus',
  'gutlogic-mom'
]

const featuredProducts = computed(() => {
  const byId = new Map(products.map((p) => [p.id, p]))
  return popularProductIds.map((id) => byId.get(id)).filter(Boolean)
})

const partnerLogos = [
  { name: 'Aurobindo', src: '/clients/partners/01.png' },
  { name: 'MedPlus+', src: '/clients/partners/02.png' },
  { name: 'Leeford Healthcare', src: '/clients/partners/03.png' },
  { name: 'Medopharm', src: '/clients/partners/04.png' },
  { name: 'Med Manor Organics', src: '/clients/partners/05.png' },
  { name: 'Delmerck', src: '/clients/partners/06.png' },
  { name: 'Junixa Pharmaceuticals', src: '/clients/partners/07.png' },
  { name: 'Keshmac', src: '/clients/partners/08.png' },
  { name: 'CSP Lifesciences', src: '/clients/partners/09.png' },
  { name: 'Regalia', src: '/clients/partners/10.png' },
  { name: 'Humaniqe Biopharmaceuticals', src: '/clients/partners/11.png' },
  { name: 'SH Pharmaceuticals', src: '/clients/partners/12.png' },
  { name: 'Vepragus', src: '/clients/partners/13.png' },
  { name: 'UVB Lifesciences Pvt. Ltd.', src: '/clients/partners/14.png' },
  { name: 'Starmed Company Limited', src: '/clients/partners/15.png' },
  { name: 'Curonics Pharma', src: '/clients/partners/16.png' },
  { name: 'Resinno Biotech Pvt. Ltd.', src: '/clients/partners/17.png' },
  { name: 'Kirthi Biotech', src: '/clients/partners/18.png' },
  { name: 'Hamstar Group of ZAK', src: '/clients/partners/19.png' },
  { name: 'Iora Lifecare Pvt. Ltd.', src: '/clients/partners/20.png' },
  { name: 'London Pharma', src: '/clients/partners/21.png' },
  { name: 'AditiAarya Enterprises (Bactolac USA)', src: '/clients/partners/22.png' },
  { name: 'Spinova Pharmaceuticals LLP', src: '/clients/partners/23.png' },
  { name: 'Glennsun Labs Private Limited', src: '/clients/partners/24.png' },
  { name: 'Emani Pharma', src: '/clients/partners/25.png' },
  { name: 'Synkorp Labs Limited', src: '/clients/partners/26.png' },
  { name: 'Strengthia Health Care LLP', src: '/clients/partners/27.png' },
  { name: 'Nest Pharma', src: '/clients/partners/28.png' },
  { name: 'Medvihas Healthcare', src: '/clients/partners/29.png' },
  { name: 'Sparlife Healthcare', src: '/clients/partners/30.png' },
  { name: 'Medcure Healthcare Pvt. Ltd.', src: '/clients/partners/31.png' },
  { name: 'STG Life Sciences Pvt. Ltd.', src: '/clients/partners/32.png' },
  { name: 'Melstar Healthcare', src: '/clients/partners/33.png' },
  { name: 'Traumafine Pharmaceuticals', src: '/clients/partners/34.png' },
  { name: 'Litax Life Care / Suraksha Pharma Pvt. Ltd.', src: '/clients/partners/35.png' },
  { name: 'Khriz Pharma Trading, Inc.', src: '/clients/partners/36.png' },
  { name: 'Madhav Labs', src: '/clients/partners/37.png' },
  { name: 'Vensat Bio', src: '/clients/partners/38.png' },
  { name: 'Trillest Health Care / SV Pharmaceuticals', src: '/clients/partners/39.png' },
  { name: 'Ten Square Life Sciences', src: '/clients/partners/40.png' },
  { name: 'Pollard Pharmaceuticals', src: '/clients/partners/41.png' },
  { name: 'VNH Pharmaceuticals Pvt. Ltd.', src: '/clients/partners/42.png' },
  { name: 'Cronies Pharma & Bio Sciences LLC', src: '/clients/partners/43.png' },
  { name: 'UVB Healthcare Pvt. Ltd.', src: '/clients/partners/44.png' },
  { name: 'Veritaz Healthcare Limited', src: '/clients/partners/45.png' },
  { name: 'Biopil', src: '/clients/partners/46.png' },
  { name: 'Aescul Pharma', src: '/clients/partners/47.png' },
  { name: 'Alapati Pharma', src: '/clients/partners/48.png' },
  { name: 'Styris Pharma Pvt. Ltd.', src: '/clients/partners/49.png' },
  { name: 'Lyon Pharma', src: '/clients/partners/50.png' },
  { name: 'Anwita Drugs and Chemicals Pvt. Ltd.', src: '/clients/partners/51.png' }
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

// ---- Seamless Movable Dosage Forms Carousel ("We Deal With") ----
const dosageForms = [
  { label: 'Syrups', image: '/products/popular/verispore-syrup.jpg' },
  { label: 'Suspension', image: '/products/popular/bacilumax-suspension.jpg' },
  { label: 'Dry Syrup', image: '/products/popular/combiflora-gg-dry-syrup.jpg' },
  { label: 'Capsules', image: '/products/popular/lee-biotic-forte.jpg' },
  { label: 'Tablets', image: '/products/gut/prospore-plus.jpg' },
  { label: 'Sachets', image: '/products/popular/floraguard.jpg' },
  { label: 'Protein Powders', image: '/products/women-children/gutlogic-mom.jpg' },
  { label: 'Gummies', image: '/products/popular/gummies.jpg' }
]

const loopedDosageForms = [...dosageForms, ...dosageForms]
const dosageIndex = ref(0)
const dosageTransition = ref(true)
const visibleDosages = ref(5)
let dosageTimer = null
let dosageResetTimeout = null

function updateVisibleDosages() {
  if (typeof window === 'undefined') return
  const w = window.innerWidth
  visibleDosages.value = w >= 1024 ? 5 : w >= 640 ? 4 : 2
}

function nextDosage() {
  if (dosageResetTimeout) {
    clearTimeout(dosageResetTimeout)
    dosageResetTimeout = null
  }
  dosageTransition.value = true
  dosageIndex.value += 1
  if (dosageIndex.value >= dosageForms.length) {
    dosageResetTimeout = setTimeout(() => {
      dosageTransition.value = false
      dosageIndex.value = 0
    }, 520)
  }
}

function prevDosage() {
  if (dosageResetTimeout) {
    clearTimeout(dosageResetTimeout)
    dosageResetTimeout = null
  }
  if (dosageIndex.value <= 0) {
    dosageTransition.value = false
    dosageIndex.value = dosageForms.length
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        dosageTransition.value = true
        dosageIndex.value -= 1
      })
    })
  } else {
    dosageTransition.value = true
    dosageIndex.value -= 1
  }
}

function startDosageAutoplay() {
  pauseDosageAutoplay()
  dosageTimer = setInterval(nextDosage, 3000)
}

function pauseDosageAutoplay() {
  if (dosageTimer) {
    clearInterval(dosageTimer)
    dosageTimer = null
  }
}

function handleResize() {
  updateVisibleCerts()
  updateVisibleReviews()
  updateVisibleDosages()
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
  startCertAutoplay()
  startReviewAutoplay()
  startDosageAutoplay()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  pauseCertAutoplay()
  pauseReviewAutoplay()
  pauseDosageAutoplay()
  if (reviewResetTimeout) clearTimeout(reviewResetTimeout)
  if (dosageResetTimeout) clearTimeout(dosageResetTimeout)
})

const categoryCards = [
  {
    key: 'Human Health',
    label: 'Human Health',
    description: 'Sterile Bacillus clausii oral vials, enteric capsules, synbiotics and therapeutic probiotics designed for clinical antibiotic recovery and gut restoration.',
    icon: markRaw(Pill),
    iconBg: 'division-icon-bg--blue',
    iconColor: 'division-icon--blue',
    btnColor: 'division-btn--blue',
    link: '/products'
  },
  {
    key: 'Probiotics & Nutrition',
    label: 'Probiotics & Nutrition',
    description: 'Functional probiotic drops, effervescent sachets, synbiotic chewables and pediatric suspensions fortified with zinc, prebiotics and essential vitamins.',
    icon: markRaw(HeartPulse),
    iconBg: 'division-icon-bg--purple',
    iconColor: 'division-icon--purple',
    btnColor: 'division-btn--purple',
    link: '/products'
  },
  {
    key: 'Healthcare & Medical Products',
    label: 'Healthcare & Medical Products',
    description: 'Specialised clinical formulations and regulated pharmaceutical products crafted for healthcare institutions, hospitals and prescription channels.',
    icon: markRaw(Stethoscope),
    iconBg: 'division-icon-bg--red',
    iconColor: 'division-icon--red',
    btnColor: 'division-btn--red',
    link: '/products'
  },
  {
    key: 'Other / Speciality',
    label: 'Other / Speciality Products',
    description: 'Custom contract manufacturing, private labelling, white-label probiotic solutions and bespoke formulation development for global pharma brands.',
    icon: markRaw(Tag),
    iconBg: 'division-icon-bg--indigo',
    iconColor: 'division-icon--indigo',
    btnColor: 'division-btn--indigo',
    link: '/products'
  }
]
</script>

<style lang="scss" scoped>
.home-hero-sky-blue {
  position: relative;
  overflow: hidden;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  @include sm {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }
  @include lg {
    padding-top: 2.25rem;
    padding-bottom: 2.25rem;
  }
}

.home-hero-sky-blue__soft-light-glows {
  pointer-events: none;
  position: absolute;
  left: -6rem;
  top: -6rem;
  height: 28rem;
  width: 28rem;
  border-radius: 9999px;
  background-color: rgba($white, 0.5);
  filter: blur(64px);
}

.home-hero-sky-blue-circle {
  pointer-events: none;
  position: absolute;
  left: 33.333333%;
  bottom: 0px;
  height: 18rem;
  width: 18rem;
  border-radius: 9999px;
  background-color: rgba($white, 0.3);
  filter: blur(64px);
}

.home-hero-sky-blue__inner {
  position: relative;
  z-index: 10;
  margin-left: auto;
  margin-right: auto;
  display: grid;
  width: 100%;
  max-width: 80rem;
  grid-template-columns: 1fr;
  align-items: center;
  gap: 2rem;
  padding-left: 1rem;
  padding-right: 1rem;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include md {
    grid-template-columns: minmax(0, 55fr) minmax(0, 45fr);
    gap: 1.5rem;
  }
  @include lg {
    grid-template-columns: minmax(0, 54fr) minmax(0, 46fr);
    gap: 2rem;
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.home-hero-sky-blue__left-box {
  text-align: left;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
  @include sm {
    & > :not([hidden]) ~ :not([hidden]) {
      margin-top: 1.25rem;
      margin-bottom: 0px;
    }
  }
}

.home-hero-sky-blue__left-card {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  border: 1px solid rgba($white, 0.3);
  background-color: $primary-600;
  padding: 0.375rem 1rem;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: $white;
  box-shadow: 0 6px 16px -4px rgba($primary-700, 0.35);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  @include sm {
    font-size: 0.75rem;
    line-height: 1rem;
  }
}

.home-hero-sky-blue__left-label {
  height: 0.5rem;
  width: 0.5rem;
  flex-shrink: 0;
  border-radius: 9999px;
  background-color: $emerald-400;
  box-shadow: 0 0 0 3px rgba($emerald-400, 0.25);
}

.home-hero-sky-blue__left-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
  @include lg {
    font-size: 2.75rem;
  }
  @include xl {
    font-size: 3rem;
    line-height: 1;
  }
}

.home-hero-sky-blue__left-label-3 {
  margin-top: 0.25rem;
  display: block;
  color: $primary-700;
}

.home-hero-sky-blue__left-text {
  max-width: 36rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-800;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.home-hero-sky-blue__left__key-highlights {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 1rem;
  row-gap: 0.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 500;
  color: $slate-800;
  @include sm {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
  @include lg {
    column-gap: 1.25rem;
  }
}

.home-hero-sky-blue__left__key-highlights-row {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.375rem;
  }
}

.home-hero-sky-blue__left__key-highlights-icon {
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $emerald-600;
}

.home-hero-sky-blue__left__key-highlights-row-2 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.375rem;
  }
}

.home-hero-sky-blue__left__key-highlights-icon-2 {
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $emerald-600;
}

.home-hero-sky-blue__left__key-highlights-row-3 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.375rem;
  }
}

.home-hero-sky-blue__left__key-highlights-icon-3 {
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $emerald-600;
}

.home-hero-sky-blue__left__cta-buttons {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  padding-top: 0.25rem;
  @include sm {
    gap: 0.75rem;
  }
}

.home-hero-sky-blue__left__cta-buttons-link {
  display: inline-flex;
  transform: none;
  align-items: center;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $white;
  box-shadow: 0 10px 15px -3px rgba($primary-600, 0.3), 0 4px 6px -4px rgba($primary-600, 0.3);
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
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

.home-hero-sky-blue__left__cta-buttons-icon {
  height: 1rem;
  width: 1rem;
}

.home-hero-sky-blue__left__cta-buttons-link-2 {
  display: inline-flex;
  transform: none;
  align-items: center;
  border-radius: 0.75rem;
  border-width: 0px;
  background-color: $emerald-600;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $white;
  box-shadow: 0 10px 15px -3px rgba($emerald-600, 0.3), 0 4px 6px -4px rgba($emerald-600, 0.3);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    transform: translateY(-0.125rem);
    background-color: $emerald-700;
  }
  @include sm {
    padding-left: 1.35rem;
    padding-right: 1.35rem;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

.home-hero-sky-blue__left__cta-buttons-btn {
  display: inline-flex;
  transform: none;
  align-items: center;
  border-radius: 0.75rem;
  background-image: linear-gradient(135deg, $sky-500, $blue-600);
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $white;
  box-shadow: 0 10px 15px -3px rgba($blue-600, 0.3), 0 4px 6px -4px rgba($sky-500, 0.3);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    transform: translateY(-0.125rem);
    background-image: linear-gradient(135deg, $sky-400, $blue-500);
  }
  @include sm {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

.home-hero-sky-blue__left__cta-buttons-label-3 {
  display: flex;
  height: 1.25rem;
  width: 1.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: rgba($white, 0.22);
  transition-property: background-color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  .group:hover & {
    background-color: rgba($white, 0.35);
  }
  @include sm {
    height: 1.375rem;
    width: 1.375rem;
  }
}

.home-hero-sky-blue__left__cta-buttons-icon-2 {
  margin-left: 0.125rem;
  height: 0.75rem;
  width: 0.75rem;
  fill: $white;
  color: $white;
  @include sm {
    height: 0.875rem;
    width: 0.875rem;
  }
}

.home-hero-sky-blue__right {
  position: relative;
  width: 100%;
  border-radius: 1.25rem;
  overflow: hidden;
  border: 3px solid rgba($white, 0.88);
  box-shadow:
    0 24px 48px -12px rgba($primary-900, 0.22),
    0 8px 20px -6px rgba($sky-600, 0.2);
  background-color: $white;
  user-select: none;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
  &:hover {
    transform: translateY(-4px);
    box-shadow:
      0 28px 56px -12px rgba($primary-900, 0.26),
      0 10px 24px -6px rgba($sky-600, 0.24);
  }
}

.home-hero-sky-blue__right-img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.home-key-metrics-ribbon {
  border-bottom-width: 1px;
  border-color: $slate-100;
  background-color: $white;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
}

.home-key-metrics-ribbon-box {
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

.home-key-metrics-ribbon-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
  text-align: center;
  & > :not([hidden]) ~ :not([hidden]) {
    border-top-width: 1px;
    border-bottom-width: 0px;
    border-color: $slate-100;
  }
  @include lg {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  @include lg {
    & > :not([hidden]) ~ :not([hidden]) {
      border-top-width: 0px;
      border-bottom-width: 0px;
      border-right-width: 0px;
      border-left-width: 1px;
    }
  }
}

.home-key-metrics-ribbon-box-2 {
  padding-top: 1rem;
  @include lg {
    padding-top: 0px;
  }
}

.home-key-metrics-ribbon-box-3 {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $primary-600;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.home-key-metrics-ribbon-text {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: $slate-600;
}

.home-key-metrics-ribbon-box-4 {
  padding-top: 1rem;
  @include lg {
    padding-top: 0px;
  }
}

.home-key-metrics-ribbon-box-5 {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $primary-600;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.home-key-metrics-ribbon-text-2 {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: $slate-600;
}

.home-key-metrics-ribbon-box-6 {
  padding-top: 1rem;
  @include lg {
    padding-top: 0px;
  }
}

.home-key-metrics-ribbon-box-7 {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $primary-600;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.home-key-metrics-ribbon-text-3 {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: $slate-600;
}

.home-key-metrics-ribbon-box-8 {
  padding-top: 1rem;
  @include lg {
    padding-top: 0px;
  }
}

.home-key-metrics-ribbon-box-9 {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $primary-600;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.home-key-metrics-ribbon-text-4 {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: $slate-600;
}

.home-core-divisions-overview {
  background-color: rgb(245 242 236 / 1);
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.home-core-divisions-overview-box {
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

.home-core-divisions-overview-box-2 {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 3.5rem;
  max-width: 42rem;
  text-align: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.home-core-divisions-overview-box-3 {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.home-core-divisions-overview-title {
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

.home-core-divisions-overview-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.home-core-divisions-overview-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1.5rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @include lg {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.home-core-divisions-overview-stack {
  display: flex;
  flex-direction: column;
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-100;
  background-color: $white;
  padding: 1.75rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.home-core-divisions-overview-circle {
  display: flex;
  height: 3.5rem;
  width: 3.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  .group:hover & {
    transform: scale(1.1);
  }
}

.home-core-divisions-overview-box-4 {
  height: 1.75rem;
  width: 1.75rem;
}

.home-core-divisions-overview-title-2 {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 700;
  line-height: 1.375;
  color: $slate-900;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  .group:hover & {
    color: $primary-600;
  }
}

.home-core-divisions-overview-text-2 {
  flex: 1 1 0%;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.home-core-divisions-overview-link {
  margin-top: 0.25rem;
  display: inline-flex;
  width: fit-content;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $white;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    transform: translateY(-0.125rem);
    opacity: 0.9;
  }
}

.home-core-divisions-overview-icon {
  height: 0.875rem;
  width: 0.875rem;
}

.home-featured-products-showcase {
  background-color: $slate-50;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  @include sm {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }
}

.home-featured-products-showcase-box {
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

.home-featured-products-showcase-stack {
  margin-bottom: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  @include md {
    flex-direction: row;
    align-items: flex-end;
  }
}

.home-featured-products-showcase-box-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.home-featured-products-showcase-title {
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

.home-featured-products-showcase-link {
  margin-top: 1rem;
  display: inline-flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $primary-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    color: $primary-700;
  }
  @include md {
    margin-top: 0px;
  }
}

.home-featured-products-showcase-icon {
  height: 1rem;
  width: 1rem;
}

.home-featured-products-showcase-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @include lg {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.home-featured-products-showcase-stack-2 {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
}

.home-featured-products-showcase-row {
  position: relative;
  display: flex;
  height: 15rem;
  align-items: center;
  justify-content: center;
  background-color: rgba($slate-100, 0.6);
  padding: 4rem 1.5rem 1.5rem;
  overflow: hidden;
  box-sizing: border-box;

}

.home-featured-products-showcase-label-2 {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 2;
  border-radius: 0.375rem;
  background-color: $blue-600;
  padding: 0.25rem 0.625rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $white;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
}

.home-featured-products-showcase-label-3 {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  border-radius: 9999px;
  border: 1px solid $slate-200;
  background-color: $white;
  padding: 0.125rem 0.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 500;
  color: $slate-500;
}

.home-featured-products-showcase-img {
  display: block;
  max-height: 10.5rem;
  max-width: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  object-position: center;
  transform: none;
  transition: none;
  flex-shrink: 0;
}

.home-featured-products-showcase-box-5 {
  padding: 1.5rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.home-featured-products-showcase-title-2 {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.home-featured-products-showcase-text {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $primary-600;
}

.home-featured-products-showcase-text-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.home-featured-products-showcase-row-2 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top-width: 1px;
  border-color: $slate-100;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-bottom: 1.5rem;
  padding-top: 0.5rem;
}

.home-featured-products-showcase-link-2 {
  display: inline-flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $primary-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.375rem;
  }
  &:hover {
    color: $primary-700;
  }
}

.home-featured-products-showcase-icon-2 {
  height: 1rem;
  width: 1rem;
}

.home-featured-products-showcase-link-3 {
  border-radius: 0.5rem;
  background-color: $slate-100;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $slate-700;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $blue-50;
    color: $primary-600;
  }
}

.home-we-deal-different {
  border-top-width: 1px;
  border-color: $slate-200;
  background-image: linear-gradient(to bottom, rgba($blue-50, 0.5), $white, rgba($blue-50, 0.4) );
  padding-top: 1.5rem;
  padding-bottom: 2rem;
}

.home-we-deal-different-box {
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

.home-we-deal-different-box-2 {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 1.5rem;
  max-width: 42rem;
  text-align: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.375rem;
    margin-bottom: 0px;
  }
}

.home-we-deal-different-card {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  border-width: 1px;
  border-color: $blue-100;
  background-color: $blue-50;
  padding-left: 0.875rem;
  padding-right: 0.875rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.home-we-deal-different-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  @include lg {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.home-we-deal-different-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-600;
}

.home-we-deal-different-row {
  position: relative;
  display: flex;
  align-items: center;
}

.home-we-deal-different__left-arrow {
  position: absolute;
  left: 0px;
  z-index: 10;
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: rgba($slate-800, 0.85);
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $primary-600;
  }
  @include sm {
    left: -0.75rem;
  }
}

.home-we-deal-different__left-arrow-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.home-we-deal-different__movable-dosage-forms {
  margin-left: 2.5rem;
  margin-right: 2.5rem;
  width: 100%;
  overflow: hidden;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  @include sm {
    margin-left: 3rem;
    margin-right: 3rem;
  }
}

.home-we-deal-different__movable-dosage-forms-row {
  display: flex;
  align-items: flex-start;
}

.home-we-deal-different__movable-dosage-forms-row--m1 {
  transition-property: transform;
  transition-duration: 500ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.home-we-deal-different__movable-dosage-forms-stack {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-items: center;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  text-align: center;
}

.home-we-deal-different__movable-dosage-forms-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
}

.home-we-deal-different__movable-dosage-forms-circle {
  display: flex;
  height: 9rem;
  width: 9rem;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 9999px;
  border-width: 2px;
  border-color: $blue-100;
  background-color: $white;
  padding: 0.5rem;
  box-shadow: 0 8px 24px rgba($slate-900, 0.08);
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  .group:hover & {
    transform: translateY(-0.25rem);
    border-color: $primary-500;
    box-shadow: 0 10px 15px -3px rgba($black, 0.1), 0 4px 6px -4px rgba($black, 0.1);
  }
  @include sm {
    height: 11rem;
    width: 11rem;
  }
}

.home-we-deal-different__movable-dosage-forms-img {
  height: 100%;
  width: 100%;
  object-fit: contain;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  .group:hover & {
    transform: scale(1.1);
  }
}

.home-we-deal-different__movable-dosage-forms-label {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  line-height: 1.25;
  color: $slate-800;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  .group:hover & {
    color: $primary-600;
  }
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.home-we-deal-different__right-arrow {
  position: absolute;
  right: 0px;
  z-index: 10;
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: rgba($slate-800, 0.85);
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $primary-600;
  }
  @include sm {
    right: -0.75rem;
  }
}

.home-we-deal-different__right-arrow-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.home-client-trust {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.home-client-trust-box {
  margin-left: auto;
  margin-right: auto;
  max-width: 80rem;
  padding-left: 1rem;
  padding-right: 1rem;
  text-align: center;
  @include sm {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @include lg {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.home-client-trust-eyebrow {
  margin-bottom: 0.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: $primary-600;
}

.home-client-trust-title {
  margin-bottom: 2rem;
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

.home-client-trust-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  justify-content: center;
  gap: 0.875rem;
  @include sm {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }
  @include md {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  @include lg {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  @include xl {
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }
}

.home-client-trust-card {
  display: flex;
  height: 4.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.85);
  background-color: $white;
  padding: 0.625rem 0.75rem;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  &:hover {
    transform: translateY(-0.125rem);
    border-color: rgba($primary-500, 0.3);
    box-shadow: 0 6px 14px -3px rgba($primary-900, 0.1), 0 2px 4px -2px rgba($black, 0.06);
  }
}

.home-client-trust-img {
  max-height: 3.1rem;
  max-width: 100%;
  width: auto;
  object-fit: contain;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  &:hover {
    transform: scale(1.06);
  }
}

.home-certifications-clean-badge {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
  @include sm {
    padding-top: 2.25rem;
    padding-bottom: 2.25rem;
  }
}

.home-certifications-clean-badge-box {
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

.home-certifications-clean-badge-box-2 {
  margin-bottom: 2.5rem;
  text-align: center;
}

.home-certifications-clean-badge-text {
  margin-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.home-certifications-clean-badge-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

.home-certifications-clean-badge-row {
  position: relative;
  display: flex;
  align-items: center;
}

.home-certifications-clean-badge__left-arrow {
  position: absolute;
  left: 0px;
  z-index: 10;
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: rgba($slate-700, 0.8);
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $primary-600;
  }
  @include sm {
    left: -0.75rem;
  }
}

.home-certifications-clean-badge__left-arrow-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.home-certifications-clean-badge__carousel-viewport {
  margin-left: 2rem;
  margin-right: 2rem;
  width: 100%;
  overflow: hidden;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  @include sm {
    margin-left: 2.5rem;
    margin-right: 2.5rem;
  }
}

.home-certifications-clean-badge__carousel-viewport-row {
  display: flex;
  align-items: center;
}

.home-certifications-clean-badge__carousel-viewport-row--m1 {
  transition-property: transform;
  transition-duration: 700ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.home-certifications-clean-badge__carousel-viewport-row-2 {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  @include sm {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

.home-certifications-clean-badge__carousel-viewport-circle {
  display: flex;
  height: 9rem;
  width: 9rem;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 9999px;
  border-width: 4px;
  border-color: $white;
  background-color: $white;
  padding: 0.375rem;
  box-shadow: 0 8px 28px rgba($slate-900, 0.12);
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  &:hover {
    transform: scale(1.05);
  }
  @include sm {
    height: 10rem;
    width: 10rem;
  }
}

.home-certifications-clean-badge__carousel-viewport-img {
  height: 100%;
  width: 100%;
  border-radius: 9999px;
  object-fit: contain;
}

.home-certifications-clean-badge__right-arrow {
  position: absolute;
  right: 0px;
  z-index: 10;
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: rgba($slate-400, 0.8);
  color: $white;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $primary-600;
  }
  @include sm {
    right: -0.75rem;
  }
}

.home-certifications-clean-badge__right-arrow-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.home-customer-reviews-seamless {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
  @include sm {
    padding-top: 2.25rem;
    padding-bottom: 2.25rem;
  }
}

.home-customer-reviews-seamless-box {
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

.home-customer-reviews-seamless-box-2 {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 3rem;
  max-width: 42rem;
  text-align: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
}

.home-customer-reviews-seamless-card {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  border-width: 1px;
  border-color: $blue-100;
  background-color: $blue-50;
  padding-left: 0.875rem;
  padding-right: 0.875rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.home-customer-reviews-seamless-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  @include lg {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.home-customer-reviews-seamless-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-500;
}

.home-customer-reviews-seamless-row {
  position: relative;
  display: flex;
  align-items: center;
}

.home-customer-reviews-seamless__left-arrow {
  position: absolute;
  left: -0.75rem;
  z-index: 10;
  display: none;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  color: $slate-600;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    border-color: $primary-600;
    background-color: $primary-600;
    color: $white;
  }
  @include sm {
    display: flex;
  }
  @include lg {
    left: -1.25rem;
  }
}

.home-customer-reviews-seamless__left-arrow-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.home-customer-reviews-seamless__carousel-viewport {
  width: 100%;
  overflow: hidden;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  @include sm {
    margin-left: 1.5rem;
    margin-right: 1.5rem;
  }
}

.home-customer-reviews-seamless__carousel-viewport-row {
  display: flex;
  align-items: stretch;
}

.home-customer-reviews-seamless__carousel-viewport-row--m1 {
  transition-property: transform;
  transition-duration: 500ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.home-customer-reviews-seamless__carousel-viewport-stack {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
}

.home-customer-reviews-seamless__carousel-viewport__speech-bubble-card {
  position: relative;
  display: flex;
  min-height: 210px;
  flex: 1 1 0%;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 1rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.8);
  background-color: $white;
  padding: 1.75rem;
  box-shadow: 0 8px 28px rgba($slate-900, 0.06);
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
  &:hover {
    box-shadow: 0 10px 15px -3px rgba($black, 0.1), 0 4px 6px -4px rgba($black, 0.1);
  }
}

.home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-row {
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-row-2 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.25rem;
  }
}

.home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-icon {
  height: 1rem;
  width: 1rem;
  fill: $amber-400;
  color: $amber-400;
}

.home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-icon-2 {
  height: 1.5rem;
  width: 1.5rem;
  flex-shrink: 0;
  color: $blue-100;
}

.home-customer-reviews-seamless__carousel-viewport__speech-bubble-card-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.home-customer-reviews-seamless__carousel-viewport__speech-bubble-card__speech-bubble-pointer {
  position: absolute;
  bottom: -0.5rem;
  left: 2rem;
  height: 1rem;
  width: 1rem;
  transform: rotate(45deg);
  border-right-width: 1px;
  border-bottom-width: 1px;
  border-color: rgba($slate-200, 0.8);
  background-color: $white;
}

.home-customer-reviews-seamless__carousel-viewport__reviewer-profile {
  margin-top: 1.5rem;
  display: flex;
  align-items: center;
  padding-left: 0.75rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.875rem;
  }
}

.home-customer-reviews-seamless__carousel-viewport__reviewer-profile-circle {
  display: flex;
  height: 3rem;
  width: 3rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border-width: 2px;
  border-color: $white;
  background-image: linear-gradient(to bottom right, $blue-50, $indigo-100 );
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 800;
  color: $primary-600;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
}

.home-customer-reviews-seamless__carousel-viewport__reviewer-profile-title {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
  color: $slate-900;
}

.home-customer-reviews-seamless__carousel-viewport__reviewer-profile-text {
  margin-top: 0.125rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 500;
  color: $slate-500;
}

.home-customer-reviews-seamless__right-arrow {
  position: absolute;
  right: -0.75rem;
  z-index: 10;
  display: none;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  color: $slate-600;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    border-color: $primary-600;
    background-color: $primary-600;
    color: $white;
  }
  @include sm {
    display: flex;
  }
  @include lg {
    right: -1.25rem;
  }
}

.home-customer-reviews-seamless__right-arrow-icon {
  height: 1.25rem;
  width: 1.25rem;
}

.home-customer-reviews-seamless__dot-indicators {
  margin-top: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.home-customer-reviews-seamless__dot-indicators-btn {
  height: 0.5rem;
  border-radius: 9999px;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

.home-customer-reviews-seamless__dot-indicators-btn--m1 {
  width: 1.75rem;
  background-color: $primary-600;
}

.home-customer-reviews-seamless__dot-indicators-btn--m2 {
  width: 0.5rem;
  background-color: $slate-300;
  &:hover {
    background-color: $slate-400;
  }
}

.home-video-modal-row {
  position: fixed;
  inset: 0px;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
  @include sm {
    padding: 1.5rem;
  }
}

.home-video-modal-overlay {
  position: absolute;
  inset: 0px;
  background-color: rgba($slate-950, 0.9);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.home-video-modal-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 56rem;
  overflow: hidden;
  border-radius: 1rem;
  border-width: 1px;
  border-color: rgba($white, 0.15);
  background-color: $slate-950;
  box-shadow: 0 25px 50px -12px rgba($black, 0.25);
}

.home-video-modal__modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border-bottom-width: 1px;
  border-color: rgba($white, 0.1);
  background-color: $slate-900;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.home-video-modal__modal-header-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $white;
  @include sm {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

.home-video-modal__modal-header-row {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.home-video-modal__modal-header-link {
  display: inline-flex;
  align-items: center;
  border-radius: 0.5rem;
  border-width: 1px;
  border-color: rgba($sky-400, 0.3);
  background-color: rgba($sky-500, 0.15);
  padding-left: 0.625rem;
  padding-right: 0.625rem;
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $sky-300;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.375rem;
  }
  &:hover {
    background-color: rgba($sky-500, 0.25);
    color: $white;
  }
}

.home-video-modal__modal-header-icon {
  height: 0.875rem;
  width: 0.875rem;
}

.home-video-modal__modal-header-btn {
  display: inline-flex;
  align-items: center;
  border-radius: 0.5rem;
  background-color: rgba($white, 0.1);
  padding-left: 0.625rem;
  padding-right: 0.625rem;
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $slate-300;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.25rem;
  }
  &:hover {
    background-color: rgba($white, 0.2);
    color: $white;
  }
}

.home-video-modal__modal-header-icon-2 {
  height: 1rem;
  width: 1rem;
}

.home-video-modal__responsive-16 {
  position: relative;
  aspect-ratio: 16 / 9;
  min-height: 220px;
  width: 100%;
  background-color: $black;
  @include sm {
    min-height: 380px;
  }
}

.home-video-modal__responsive-16-frame {
  position: absolute;
  inset: 0px;
  height: 100%;
  width: 100%;
  border-width: 0px;
}

// ---- division card colour themes ----
.division-icon-bg--blue { background-color: $blue-100; }
.division-icon-bg--purple { background-color: $purple-100; }
.division-icon-bg--red { background-color: $red-100; }
.division-icon-bg--indigo { background-color: $indigo-100; }

.division-icon--blue { color: $blue-600; }
.division-icon--purple { color: $purple-600; }
.division-icon--red { color: $red-600; }
.division-icon--indigo { color: $indigo-600; }

.division-btn--blue {
  background-color: $blue-600;
  &:hover { background-color: $blue-700; }
}
.division-btn--purple {
  background-color: $purple-600;
  &:hover { background-color: $purple-700; }
}
.division-btn--red {
  background-color: $red-600;
  &:hover { background-color: $red-700; }
}
.division-btn--indigo {
  background-color: $indigo-600;
  &:hover { background-color: $indigo-700; }
}

// ---- component-specific styles (pre-existing) ----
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

/* Hero: light sky-blue banner matching the product photo's sky theme */
.hero-sky {
  background: linear-gradient(105deg, #e8f6ff 0%, #c6e8fc 38%, #83cbf5 72%, #4fb0ee 100%);
}

/* ---------- Products Catalogue Section ---------- */
.home-products-catalogue {
  border-top: 1px solid $slate-200;
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.home-products-catalogue-box {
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

.home-products-catalogue-header {
  margin-bottom: 1.75rem;
  text-align: center;
}

.home-products-catalogue-eyebrow {
  margin-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.home-products-catalogue-title {
  font-size: 1.75rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 2.125rem;
    line-height: 2.5rem;
  }
}

.home-products-catalogue-subtitle {
  margin: 0.5rem auto 0;
  max-width: 40rem;
  font-size: 0.9375rem;
  line-height: 1.5rem;
  color: $slate-600;
}

.home-products-catalogue-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @include md {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @include lg {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1.125rem;
  }
}

.home-products-catalogue-card {
  position: relative;
  display: block;
  aspect-ratio: 4 / 3;
  width: 100%;
  overflow: hidden;
  border-radius: 0.875rem;
  box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.08);
  transition: transform 250ms ease, box-shadow 250ms ease;

  &:hover {
    transform: translateY(-0.25rem);
    box-shadow: 0 18px 30px -10px rgba($slate-900, 0.25);
  }
}

.home-products-catalogue-bg {
  position: absolute;
  inset: 0;

  &.fallback--gut { background-image: linear-gradient(to bottom right, $teal-700, $emerald-500); }
  &.fallback--immunity { background-image: linear-gradient(to bottom right, $amber-600, $yellow-400); }
  &.fallback--women-children { background-image: linear-gradient(to bottom right, $pink-600, $rose-400); }
  &.fallback--cardiovascular { background-image: linear-gradient(to bottom right, $red-700, $rose-500); }
  &.fallback--bone-joint { background-image: linear-gradient(to bottom right, $slate-600, $sky-500); }
  &.fallback--metabolic { background-image: linear-gradient(to bottom right, $lime-700, $green-500); }
  &.fallback--cognitive { background-image: linear-gradient(to bottom right, $indigo-700, $violet-500); }
  &.fallback--sports { background-image: linear-gradient(to bottom right, $orange-600, $amber-500); }
  &.fallback--renal { background-image: linear-gradient(to bottom right, $cyan-700, $blue-500); }
  &.fallback--recovery { background-image: linear-gradient(to bottom right, $sky-600, $cyan-400); }
}

.home-products-catalogue-img {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  object-fit: cover;
  transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);

  .group:hover & {
    transform: scale(1.08);
  }
}

.home-products-catalogue-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba($black, 0.52);
  transition: background-color 250ms ease;

  .group:hover & {
    background-color: rgba($black, 0.62);
  }
}

.home-products-catalogue-num {
  position: absolute;
  top: 0.625rem;
  left: 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: rgba($white, 0.75);
}

.home-products-catalogue-content {
  position: relative;
  display: flex;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.875rem;
  text-align: center;
}

.home-products-catalogue-card-title {
  font-size: 0.9375rem;
  line-height: 1.3;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  color: $white;
  filter: drop-shadow(0 2px 4px rgba($black, 0.25));
  @include xl {
    font-size: 1rem;
  }
}

.home-products-catalogue-card-tags {
  margin-top: 0.3rem;
  font-size: 10px;
  line-height: 1.35;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba($white, 0.84);
}

.home-products-catalogue-badge {
  margin-top: 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  border-radius: 9999px;
  background-color: rgba($white, 0.18);
  padding: 0.2rem 0.625rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: $white;
  backdrop-filter: blur(4px);
  transition: background-color 200ms ease;

  .group:hover & {
    background-color: $primary-600;
  }
}

.home-products-catalogue-badge-icon {
  height: 0.75rem;
  width: 0.75rem;
}

.home-products-catalogue-actions {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.875rem;
}

.home-products-catalogue-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.75rem;
  background-color: $primary-600;
  padding: 0.6875rem 1.375rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: $white;
  box-shadow: 0 4px 10px -2px rgba($primary-600, 0.3);
  transition: background-color 150ms ease, transform 150ms ease;

  &:hover {
    background-color: $primary-700;
    transform: translateY(-1px);
  }
}

.home-products-catalogue-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.75rem;
  border: 1px solid $slate-300;
  background-color: $white;
  padding: 0.6875rem 1.375rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: $slate-700;
  transition: border-color 150ms ease, color 150ms ease, background-color 150ms ease;

  &:hover {
    border-color: $primary-600;
    color: $primary-600;
    background-color: $blue-50;
  }
}

.home-products-catalogue-btn-icon {
  height: 1rem;
  width: 1rem;
}

/* ---------- Industry Location — Google Maps Section ---------- */
.home-location-map {
  border-top: 1px solid $slate-200;
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2.25rem;
}

.home-location-map-box {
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

.home-location-map-header {
  margin-bottom: 1.5rem;
  text-align: center;
}

.home-location-map-eyebrow {
  margin-bottom: 0.25rem;
  font-size: 1.2rem;
  line-height: 1rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.home-location-map-subtitle {
  margin: 0.45rem auto 0;
  max-width: 42rem;
  font-size: 0.9375rem;
  line-height: 1.5rem;
  color: $slate-600;
}

.home-location-map-card {
  position: relative;
  height: 21rem;
  width: 100%;
  overflow: hidden;
  border-radius: 1.25rem;
  border: 1px solid $slate-200;
  background-color: $slate-100;
  box-shadow: 0 14px 30px -10px rgba($slate-900, 0.14), 0 4px 12px -4px rgba($slate-900, 0.06);
  @include md {
    height: 24rem;
  }
}

.home-location-map-iframe {
  position: absolute;
  top: 0;
  left: -300px;
  display: block;
  height: 100%;
  width: calc(100% + 600px);
  max-width: none;
  border: 0;
}

.home-location-map-click-layer {
  position: absolute;
  inset: 0;
  z-index: 10;
  cursor: pointer;
}

.home-location-map-directions-pill {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 20;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  border-radius: 9999px;
  background-color: $primary-600;
  padding: 0.55rem 1.05rem;
  font-size: 0.8125rem;
  font-weight: 700;
  color: $white;
  box-shadow: 0 8px 20px -4px rgba($primary-600, 0.45);
  transition: background-color 150ms ease, transform 150ms ease;

  &:hover {
    background-color: $primary-700;
    transform: translateY(-1px);
  }
}

.home-location-map-pill-icon {
  height: 0.875rem;
  width: 0.875rem;
}
</style>
