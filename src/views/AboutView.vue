<template>
  <div ref="pageRoot">
    <!-- Page Header -->
    <div class="about-page-header">
      <div class="about-page-header-box">
        <div data-anim="hero" class="about-page-header-row">
          <router-link to="/" class="about-page-header-link">Home</router-link>
          <span>/</span>
          <span class="about-page-header-label-2">About Us</span>
        </div>
        <h1 data-anim="hero" class="about-page-header-title">About Prosafe Biologicals</h1>
        <p data-anim="hero" class="about-page-header-text">
          Ensuring A Healthier Tomorrow Through Scientific Innovation, Purity & Global Reach.
        </p>
      </div>
    </div>

    <!-- Company Overview -->
    <section class="about-company-overview">
      <div class="about-company-overview-box">
        <div class="about-company-overview-grid">
          <div data-anim="reveal-left" class="about-company-overview-box-2">
            <div class="about-company-overview-card">
              <img
                src="/faqimgs/about-lab.jpg"
                alt="Prosafe Biologicals Probiotics Research Laboratory"
                loading="lazy"
                decoding="async"
                class="about-company-overview-img"
                @error="(e) => e.target.src = '/facilities/1.png'"
              />
            </div>
            <div class="about-company-overview-card-2">
              <p class="about-company-overview-text">Established In</p>
              <p class="about-company-overview-text-2">2016</p>
              <p class="about-company-overview-text-3">Sangareddy, Telangana</p>
            </div>
          </div>

          <div data-anim="reveal-right" class="about-company-overview-box-3">
            <div class="about-company-overview-box-4">Our Heritage & Experience</div>
            <h2 class="about-company-overview-title">
              Two Decades of Probiotics Research & Dedicated Excellence
            </h2>
            <p class="about-company-overview-text-4">
              <strong>Prosafe Biologicals LLP</strong> was established in November 2016 under the visionary leadership of Dr. Anil Babu Korrapati. Our mission from inception has been to engineer world-class, clinically verified probiotic strains and formulations that genuinely improve human and animal health.
            </p>
            <p class="about-company-overview-text-5">
              Considered a rising star in the life sciences and biopharmaceutical ecosystem, Prosafe Biologicals operates with predefined, meticulous protocols. Our footprints extend beyond domestic Indian distribution into 17+ strategic international markets including the <strong>United States, Canada, Honduras, Peru, New Zealand, Ukraine, Turkey, Kenya, Oman, Kazakhstan, Uzbekistan, Nepal, Bangladesh, Sri Lanka, Myanmar, Vietnam, and the Philippines</strong>.
            </p>

            <div class="about-company-overview-grid-2">
              <div class="about-company-overview-box-5">
                <h4 class="about-company-overview-title-2">Client Focused</h4>
                <p class="about-company-overview-text-6">Flexible OEM, custom formulations, and turnkey contract manufacturing.</p>
              </div>
              <div class="about-company-overview-box-6">
                <h4 class="about-company-overview-title-3">Quality Products</h4>
                <p class="about-company-overview-text-7">Spore viability testing under stringent climatic stability conditions.</p>
              </div>
              <div class="about-company-overview-box-7">
                <h4 class="about-company-overview-title-4">Expert Staff</h4>
                <p class="about-company-overview-text-8">Headed by seasoned PhD microbiologists and bioprocess engineers.</p>
              </div>
              <div class="about-company-overview-box-8">
                <h4 class="about-company-overview-title-5">Affordable Pricing</h4>
                <p class="about-company-overview-text-9">State-of-the-art medicine made commercially accessible worldwide.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- End-to-End Probiotic Research, Development & Manufacturing (Moved from Home) -->
    <section class="about-end-to-end">
      <div class="about-end-to-end-box">
        <div class="about-end-to-end-grid">
          <!-- Left: About Narrative & Core Strengths -->
          <div data-anim="reveal-left" class="about-end-to-end__left">
            <div class="about-end-to-end__left-row">
              <Sparkles class="about-end-to-end__left-icon" />
              <span>About Prosafe Biologicals LLP</span>
            </div>

            <h2 class="about-end-to-end__left-title">
              End-to-End Probiotic Research, Development &amp; Manufacturing
            </h2>

            <p class="about-end-to-end__left-text">
              Based in Telangana, India, <strong>Prosafe Biologicals LLP</strong> is a probiotic manufacturing company focused on developing innovative microbial solutions to support health and wellness through microbiome management. With deep expertise in strain selection, microbiological research, and formulation development, we deliver safe, reliable, and consistent probiotic products.
            </p>

            <p class="about-end-to-end__left-text-2">
              Our comprehensive capabilities cover customized probiotic formulations, contract manufacturing, private labelling, and technical support across multiple dosage forms — including <strong>oral liquids, syrups, dry syrups, sachets, capsules, and tablets</strong> — while maintaining stability and viability throughout intended shelf life.
            </p>

            <!-- 4 Core Strengths -->
            <div class="about-end-to-end__left__4-core-strengths">
              <div class="about-end-to-end__left__4-core-strengths-card">
                <FlaskConical class="about-end-to-end__left__4-core-strengths-icon" />
                <div>
                  <h4 class="about-end-to-end__left__4-core-strengths-title">End-to-End R&amp;D</h4>
                  <p class="about-end-to-end__left__4-core-strengths-text">From strain selection and custom blends to validated finished dosage forms.</p>
                </div>
              </div>
              <div class="about-end-to-end__left__4-core-strengths-card-2">
                <ShieldCheck class="about-end-to-end__left__4-core-strengths-icon-2" />
                <div>
                  <h4 class="about-end-to-end__left__4-core-strengths-title-2">Shelf-Life Viability</h4>
                  <p class="about-end-to-end__left__4-core-strengths-text-2">Robust QA/QC, formulation design, packaging and storage controls.</p>
                </div>
              </div>
              <div class="about-end-to-end__left__4-core-strengths-card-3">
                <Award class="about-end-to-end__left__4-core-strengths-icon-3" />
                <div>
                  <h4 class="about-end-to-end__left__4-core-strengths-title-3">Contract &amp; Private Label</h4>
                  <p class="about-end-to-end__left__4-core-strengths-text-3">Trusted manufacturing partner for Medopharm, Leeford, Aurobindo &amp; Med Manor Organics.</p>
                </div>
              </div>
              <div class="about-end-to-end__left__4-core-strengths-card-4">
                <GraduationCap class="about-end-to-end__left__4-core-strengths-icon-4" />
                <div>
                  <h4 class="about-end-to-end__left__4-core-strengths-title-4">Academic Research</h4>
                  <p class="about-end-to-end__left__4-core-strengths-text-4">Active collaboration with Penn State University linking probiotic science with manufacturing.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Vision & Mission Cards -->
          <div data-anim="reveal-right" class="about-end-to-end__right">
            <!-- Vision Card -->
            <div class="about-end-to-end__right__vision-card">
              <div class="about-end-to-end__right__vision-card-row">
                <Eye class="about-end-to-end__right__vision-card-icon" />
                <span>Our Vision</span>
              </div>
              <p class="about-end-to-end__right__vision-card-text">
                “To promote health and wellness through innovative, science-driven probiotic solutions that support microbial balance and contribute to better health and quality of life.”
              </p>
            </div>

            <!-- Mission Card -->
            <div class="about-end-to-end__right__mission-card">
              <div class="about-end-to-end__right__mission-card-row">
                <Target class="about-end-to-end__right__mission-card-icon" />
                <span>Our Mission</span>
              </div>
              <p class="about-end-to-end__right__mission-card-text">
                “To develop and deliver high-quality, science-driven probiotic solutions through innovation, research, and quality-focused manufacturing, supporting microbiome balance, digestive health, and overall well-being.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Chairman's Message -->
    <section class="about-chairman-s-message">
      <div class="about-chairman-s-message-box">
        <div class="about-chairman-s-message-grid">
          <div data-anim="reveal-left" class="about-chairman-s-message-box-2">
            <div class="about-chairman-s-message-box-3">
              <div class="about-chairman-s-message-card">
                <img
                  src="/chairman.jpg"
                  alt="Dr. Anil Babu Korrapati, Chairman of Prosafe Biologicals"
                  class="about-chairman-s-message-img"
                />
              </div>
            </div>
            <h3 class="about-chairman-s-message-title">Dr. Anil Babu Korrapati</h3>
            <p class="about-chairman-s-message-text">Chairman & Founder</p>
            <p class="about-chairman-s-message-text-2">Ph.D in Biotechnology & Microbiology</p>
          </div>

          <div data-anim="reveal-right" class="about-chairman-s-message-box-4">
            <div class="about-chairman-s-message-row">
              <Quote class="about-chairman-s-message-icon" />
              <span>Chairman's Vision</span>
            </div>

            <h2 class="about-chairman-s-message-title-2">
              "Innovating Solutions for Tomorrow's Health Challenges"
            </h2>

            <div class="about-chairman-s-message-box-5">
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
    <section class="about-growth-milestones-timeline">
      <div class="about-growth-milestones-timeline-box">
        <div data-anim="reveal" class="about-growth-milestones-timeline-box-2">
          <p class="about-growth-milestones-timeline-text">Our Journey</p>
          <h2 class="about-growth-milestones-timeline-title">A Decade of Manufacturing Excellence</h2>
        </div>
        <div data-anim="stagger" class="about-growth-milestones-timeline-grid">
          <div
            v-for="m in milestones"
            :key="m.year"
            data-anim-item
            class="about-growth-milestones-timeline-card"
          >
            <span class="about-growth-milestones-timeline-label">
              {{ m.year }}
            </span>
            <h3 class="about-growth-milestones-timeline-title-2">{{ m.title }}</h3>
            <p class="about-growth-milestones-timeline-text-2">{{ m.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Vision, Mission, Values -->
    <section class="about-vision-mission-values">
      <div class="about-vision-mission-values-box">
        <div data-anim="reveal" class="about-vision-mission-values-box-2">
          <div class="about-vision-mission-values-box-3">Guiding Principles</div>
          <h2 class="about-vision-mission-values-title">
            Vision, Mission & What We Stand For
          </h2>
        </div>

        <div data-anim="stagger" class="about-vision-mission-values-grid">
          <div data-anim-item class="about-vision-mission-values-card card-hover">
            <div class="about-vision-mission-values-row">
              <Eye class="about-vision-mission-values-icon" />
            </div>
            <h3 class="about-vision-mission-values-title-2">Our Vision</h3>
            <p class="about-vision-mission-values-text">
              To be a globally leading life-science company originating from India, serving as an indispensable global player by providing high quality, affordable and innovative solutions in medicine and treatments.
            </p>
          </div>

          <div data-anim-item class="about-vision-mission-values-card-2 card-hover">
            <div class="about-vision-mission-values-row-2">
              <Target class="about-vision-mission-values-icon-2" />
            </div>
            <h3 class="about-vision-mission-values-title-3">Our Mission</h3>
            <p class="about-vision-mission-values-text-2">
              To be the most trusted biopharmaceutical partner, applying our technical expertise and empirical research to deliver genuine customer value, and taking pride in our reputation as a comprehensive service provider.
            </p>
          </div>

          <div data-anim-item class="about-vision-mission-values-card-3 card-hover">
            <div class="about-vision-mission-values-row-3">
              <Heart class="about-vision-mission-values-icon-3" />
            </div>
            <h3 class="about-vision-mission-values-title-4">Our Values</h3>
            <p class="about-vision-mission-values-text-3">
              We are respectful, trustworthy, proactive, and scientifically rigorous. We uphold ethical practices defined by our team, reflected in every batch produced across our sterile production lines.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Work Process Section -->
    <section class="about-work-process">
      <div class="about-work-process-box">
        <div class="about-work-process-box-2">
          <div class="about-work-process-box-3">Methodology</div>
          <h2 class="about-work-process-title">
            How We Execute Projects With Accuracy
          </h2>
          <p class="about-work-process-text">
            A standardized, validated workflow designed to eliminate risk from strain conception to global delivery.
          </p>
        </div>

        <div class="about-work-process-grid">
          <div class="about-work-process-card">
            <div class="about-work-process-circle">
              1
            </div>
            <h4 class="about-work-process-title-2">Make Schedule & Scoping</h4>
            <p class="about-work-process-text-2">
              Detailed technical alignment on strain composition, CFU count, format (BFS liquid / powder / capsules), and volume timelines.
            </p>
          </div>

          <div class="about-work-process-card-2">
            <div class="about-work-process-circle-2">
              2
            </div>
            <h4 class="about-work-process-title-3">R&D & Strain Validation</h4>
            <p class="about-work-process-text-3">
              Acid & bile tolerance profiling, compatibility assaying, and pilot formulation trials in our dedicated R&D laboratory.
            </p>
          </div>

          <div class="about-work-process-card-3">
            <div class="about-work-process-circle-3">
              3
            </div>
            <h4 class="about-work-process-title-4">Aseptic Production</h4>
            <p class="about-work-process-text-4">
              Industrial batch fermentation, centrifugation, freeze-drying or sterile Blow-Fill-Seal packaging under Grade A cleanroom conditions.
            </p>
          </div>

          <div class="about-work-process-card-4">
            <div class="about-work-process-circle-4">
              4
            </div>
            <h4 class="about-work-process-title-5">QC Release & Dispatch</h4>
            <p class="about-work-process-text-5">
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
import { ref } from 'vue'
import { usePageAnimations } from '../composables/usePageAnimations'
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

const pageRoot = ref(null)
usePageAnimations(pageRoot)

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

<style lang="scss" scoped>
.about-page-header {
  background-color: $primary-600;
  background-image: $brand-header-bg;
  padding-top: 1.75rem;
  padding-bottom: 1.75rem;
  color: $white;
}

.about-page-header-box {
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

.about-page-header-row {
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

.about-page-header-link {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    color: $white;
  }
}

.about-page-header-label-2 {
  color: $white;
}

.about-page-header-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  @include sm {
    font-size: 3rem;
    line-height: 1;
  }
}

.about-page-header-text {
  margin-top: 0.5rem;
  max-width: 42rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba($white, 0.86);
}

.about-company-overview {
  background-color: $white;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.about-company-overview-box {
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

.about-company-overview-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  align-items: center;
  gap: 3rem;
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.about-company-overview-box-2 {
  position: relative;
  @include lg {
    grid-column: span 5 / span 5;
  }
}

.about-company-overview-card {
  overflow: hidden;
  border-radius: 1.5rem;
  background-image: linear-gradient(to bottom right, $blue-100, $slate-100 );
  padding: 0.75rem;
  box-shadow: 0 25px 50px -12px rgba($black, 0.25);
}

.about-company-overview-img {
  aspect-ratio: 1 / 1;
  width: 100%;
  border-radius: 1rem;
  object-fit: cover;
}

.about-company-overview-card-2 {
  position: absolute;
  bottom: -1.5rem;
  right: -1rem;
  display: none;
  border-radius: 1rem;
  background-color: $primary-600;
  padding: 1.25rem;
  color: $white;
  box-shadow: 0 20px 25px -5px rgba($black, 0.1), 0 8px 10px -6px rgba($black, 0.1);
  @include sm {
    display: block;
  }
}

.about-company-overview-text {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $blue-200;
}

.about-company-overview-text-2 {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
}

.about-company-overview-text-3 {
  margin-top: 0.125rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $blue-100;
}

.about-company-overview-box-3 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.5rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 7 / span 7;
  }
}

.about-company-overview-box-4 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.about-company-overview-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  line-height: 1.375;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.about-company-overview-text-4 {
  line-height: 1.625;
  color: $slate-600;
}

.about-company-overview-text-5 {
  line-height: 1.625;
  color: $slate-600;
}

.about-company-overview-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding-top: 0.5rem;
}

.about-company-overview-box-5 {
  border-left-width: 4px;
  border-color: $primary-600;
  padding-left: 1rem;
}

.about-company-overview-title-2 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
}

.about-company-overview-text-6 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-company-overview-box-6 {
  border-left-width: 4px;
  border-color: $emerald-500;
  padding-left: 1rem;
}

.about-company-overview-title-3 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
}

.about-company-overview-text-7 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-company-overview-box-7 {
  border-left-width: 4px;
  border-color: $amber-500;
  padding-left: 1rem;
}

.about-company-overview-title-4 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
}

.about-company-overview-text-8 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-company-overview-box-8 {
  border-left-width: 4px;
  border-color: $indigo-500;
  padding-left: 1rem;
}

.about-company-overview-title-5 {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-900;
}

.about-company-overview-text-9 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-end-to-end {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.about-end-to-end-box {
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

.about-end-to-end-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  align-items: center;
  gap: 3rem;
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.about-end-to-end__left {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.25rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 7 / span 7;
  }
}

.about-end-to-end__left-row {
  display: inline-flex;
  align-items: center;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.about-end-to-end__left-icon {
  height: 1rem;
  width: 1rem;
}

.about-end-to-end__left-title {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 800;
  line-height: 1.375;
  letter-spacing: -0.025em;
  color: $slate-900;
  @include sm {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
}

.about-end-to-end__left-text {
  line-height: 1.625;
  color: $slate-600;
}

.about-end-to-end__left-text-2 {
  line-height: 1.625;
  color: $slate-600;
}

.about-end-to-end__left__4-core-strengths {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1rem;
  padding-top: 0.5rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.about-end-to-end__left__4-core-strengths-card {
  display: flex;
  align-items: flex-start;
  border-radius: 1rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.8);
  background-color: $white;
  padding: 1rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
  &:hover {
    box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  }
}

.about-end-to-end__left__4-core-strengths-icon {
  margin-top: 0.125rem;
  height: 1.5rem;
  width: 1.5rem;
  flex-shrink: 0;
  color: $primary-600;
}

.about-end-to-end__left__4-core-strengths-title {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.about-end-to-end__left__4-core-strengths-text {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-end-to-end__left__4-core-strengths-card-2 {
  display: flex;
  align-items: flex-start;
  border-radius: 1rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.8);
  background-color: $white;
  padding: 1rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
  &:hover {
    box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  }
}

.about-end-to-end__left__4-core-strengths-icon-2 {
  margin-top: 0.125rem;
  height: 1.5rem;
  width: 1.5rem;
  flex-shrink: 0;
  color: $primary-600;
}

.about-end-to-end__left__4-core-strengths-title-2 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.about-end-to-end__left__4-core-strengths-text-2 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-end-to-end__left__4-core-strengths-card-3 {
  display: flex;
  align-items: flex-start;
  border-radius: 1rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.8);
  background-color: $white;
  padding: 1rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
  &:hover {
    box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  }
}

.about-end-to-end__left__4-core-strengths-icon-3 {
  margin-top: 0.125rem;
  height: 1.5rem;
  width: 1.5rem;
  flex-shrink: 0;
  color: $primary-600;
}

.about-end-to-end__left__4-core-strengths-title-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.about-end-to-end__left__4-core-strengths-text-3 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-end-to-end__left__4-core-strengths-card-4 {
  display: flex;
  align-items: flex-start;
  border-radius: 1rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.8);
  background-color: $white;
  padding: 1rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
  &:hover {
    box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  }
}

.about-end-to-end__left__4-core-strengths-icon-4 {
  margin-top: 0.125rem;
  height: 1.5rem;
  width: 1.5rem;
  flex-shrink: 0;
  color: $primary-600;
}

.about-end-to-end__left__4-core-strengths-title-4 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.about-end-to-end__left__4-core-strengths-text-4 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-end-to-end__right {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.25rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 5 / span 5;
  }
}

.about-end-to-end__right__vision-card {
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 1.5rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  }
}

.about-end-to-end__right__vision-card-row {
  margin-bottom: 0.5rem;
  display: inline-flex;
  align-items: center;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.about-end-to-end__right__vision-card-icon {
  height: 1rem;
  width: 1rem;
}

.about-end-to-end__right__vision-card-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-style: italic;
  line-height: 1.625;
  color: $slate-700;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.about-end-to-end__right__mission-card {
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 1.5rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  }
}

.about-end-to-end__right__mission-card-row {
  margin-bottom: 0.5rem;
  display: inline-flex;
  align-items: center;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $emerald-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.about-end-to-end__right__mission-card-icon {
  height: 1rem;
  width: 1rem;
}

.about-end-to-end__right__mission-card-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-style: italic;
  line-height: 1.625;
  color: $slate-700;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.about-chairman-s-message {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.about-chairman-s-message-box {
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

.about-chairman-s-message-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  align-items: center;
  gap: 3rem;
  @include lg {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.about-chairman-s-message-box-2 {
  text-align: center;
  @include lg {
    grid-column: span 5 / span 5;
  }
}

.about-chairman-s-message-box-3 {
  position: relative;
  margin-left: auto;
  margin-right: auto;
  width: 100%;
  max-width: 28rem;
  @include lg {
    max-width: 100%;
  }
}

.about-chairman-s-message-card {
  margin-left: auto;
  margin-right: auto;
  aspect-ratio: 1 / 1;
  width: 100%;
  max-width: 24rem;
  overflow: hidden;
  border-radius: 1.5rem;
  border: 4px solid $white;
  background-color: $white;
  box-shadow: 0 25px 50px -12px rgba($black, 0.25);
}

.about-chairman-s-message-img {
  display: block;
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center top;
}

.about-chairman-s-message-title {
  margin-top: 1.25rem;
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: $slate-900;
}

.about-chairman-s-message-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  color: $primary-600;
}

.about-chairman-s-message-text-2 {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: $slate-500;
}

.about-chairman-s-message-box-4 {
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1.5rem;
    margin-bottom: 0px;
  }
  @include lg {
    grid-column: span 7 / span 7;
  }
}

.about-chairman-s-message-row {
  display: inline-flex;
  align-items: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.about-chairman-s-message-icon {
  height: 1rem;
  width: 1rem;
}

.about-chairman-s-message-title-2 {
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

.about-chairman-s-message-box-5 {
  font-size: 1rem;
  line-height: 1.5rem;
  line-height: 1.625;
  color: $slate-700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.about-growth-milestones-timeline {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.about-growth-milestones-timeline-box {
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

.about-growth-milestones-timeline-box-2 {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 2.5rem;
  max-width: 42rem;
  text-align: center;
}

.about-growth-milestones-timeline-text {
  margin-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $primary-600;
}

.about-growth-milestones-timeline-title {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 800;
  color: $slate-900;
  @include sm {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

.about-growth-milestones-timeline-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1.25rem;
  @include sm {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @include lg {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.about-growth-milestones-timeline-card {
  border-radius: 1rem;
  border-width: 1px;
  border-color: rgba($slate-200, 0.8);
  background-color: $white;
  padding: 1.25rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    box-shadow: 0 4px 6px -1px rgba($black, 0.1), 0 2px 4px -2px rgba($black, 0.1);
  }
}

.about-growth-milestones-timeline-label {
  display: inline-block;
  border-radius: 9999px;
  background-color: $primary-600;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  color: $white;
}

.about-growth-milestones-timeline-title-2 {
  margin-top: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  color: $slate-900;
}

.about-growth-milestones-timeline-text-2 {
  margin-top: 0.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.about-vision-mission-values {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.about-vision-mission-values-box {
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

.about-vision-mission-values-box-2 {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 4rem;
  max-width: 48rem;
  text-align: center;
}

.about-vision-mission-values-box-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.about-vision-mission-values-title {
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

.about-vision-mission-values-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2rem;
  @include md {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.about-vision-mission-values-card {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 2rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.about-vision-mission-values-row {
  display: flex;
  height: 3rem;
  width: 3rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $blue-100;
  color: $primary-600;
}

.about-vision-mission-values-icon {
  height: 1.5rem;
  width: 1.5rem;
}

.about-vision-mission-values-title-2 {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.about-vision-mission-values-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.about-vision-mission-values-card-2 {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 2rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.about-vision-mission-values-row-2 {
  display: flex;
  height: 3rem;
  width: 3rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $emerald-100;
  color: $emerald-600;
}

.about-vision-mission-values-icon-2 {
  height: 1.5rem;
  width: 1.5rem;
}

.about-vision-mission-values-title-3 {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.about-vision-mission-values-text-2 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.about-vision-mission-values-card-3 {
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding: 2rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 1rem;
    margin-bottom: 0px;
  }
}

.about-vision-mission-values-row-3 {
  display: flex;
  height: 3rem;
  width: 3rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  background-color: $indigo-100;
  color: $indigo-600;
}

.about-vision-mission-values-icon-3 {
  height: 1.5rem;
  width: 1.5rem;
}

.about-vision-mission-values-title-4 {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.about-vision-mission-values-text-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  line-height: 1.625;
  color: $slate-600;
}

.about-work-process {
  border-top-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-top: 2.25rem;
  padding-bottom: 2.25rem;
}

.about-work-process-box {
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

.about-work-process-box-2 {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 4rem;
  max-width: 48rem;
  text-align: center;
}

.about-work-process-box-3 {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $primary-600;
}

.about-work-process-title {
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

.about-work-process-text {
  margin-top: 0.5rem;
  font-size: 1rem;
  line-height: 1.5rem;
  color: $slate-600;
}

.about-work-process-grid {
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

.about-work-process-card {
  position: relative;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1.5rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.about-work-process-circle {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $blue-600;
  font-weight: 700;
  color: $white;
}

.about-work-process-title-2 {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.about-work-process-text-2 {
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.about-work-process-card-2 {
  position: relative;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1.5rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.about-work-process-circle-2 {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $blue-600;
  font-weight: 700;
  color: $white;
}

.about-work-process-title-3 {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.about-work-process-text-3 {
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.about-work-process-card-3 {
  position: relative;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1.5rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.about-work-process-circle-3 {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $blue-600;
  font-weight: 700;
  color: $white;
}

.about-work-process-title-4 {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.about-work-process-text-4 {
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}

.about-work-process-card-4 {
  position: relative;
  border-radius: 1rem;
  border-width: 1px;
  border-color: $slate-200;
  background-color: $slate-50;
  padding: 1.5rem;
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.about-work-process-circle-4 {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: $blue-600;
  font-weight: 700;
  color: $white;
}

.about-work-process-title-5 {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: $slate-900;
}

.about-work-process-text-5 {
  font-size: 0.75rem;
  line-height: 1rem;
  line-height: 1.625;
  color: $slate-600;
}
</style>
