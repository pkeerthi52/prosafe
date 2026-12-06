<template>
  <section class="global-map">
    <div class="global-map__box">
      <!-- Section Header -->
      <div class="global-map-header">
        <div class="global-map-header-card">
          <Globe class="global-map-header-icon" />
          <span>Global Presence</span>
        </div>
        <h2 class="global-map-header-title">
          For You, We Are Across the Globe
        </h2>
        <p class="global-map-header-text">
          Manufacturing in Telangana, India and exporting WHO-GMP certified probiotic formulations to 17+ partner nations worldwide.
        </p>
      </div>

      <!-- Vibrant Dark-Navy Interactive Map Card (matches Hero & CTA aesthetic) -->
      <div class="global-map-vibrant-dark-navy">
        <!-- Ambient Ocean & Radial Glows -->
        <div class="global-map-vibrant-dark-navy__ambient-ocean-radial"></div>

        <!-- Legend Bar -->
        <div class="global-map-vibrant-dark-navy__legend-bar">
          <div class="global-map-vibrant-dark-navy__legend-bar-row">
            <span class="global-map-vibrant-dark-navy__legend-bar-label">
              <span class="global-map-vibrant-dark-navy__legend-bar-label-2"></span>
              <span>India (Manufacturing HQ)</span>
            </span>
            <span class="global-map-vibrant-dark-navy__legend-bar-label-4">
              <span class="global-map-vibrant-dark-navy__legend-bar-label-5"></span>
              <span>Export Partner Markets (17)</span>
            </span>
          </div>
          <span class="global-map-vibrant-dark-navy__legend-bar-label-7">
            Hover over any flagged country or pin for details
          </span>
        </div>

        <!-- SVG World Map Container -->
        <div class="global-map-vibrant-dark-navy__svg-world-map" @mouseleave="hoveredId = null">
          <svg
            :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
            class="global-map-vibrant-dark-navy__svg-world-map-svg"
            role="img"
            aria-label="Interactive world map showing Prosafe Biologicals headquarters in India and 13 export markets"
          >
            <defs>
              <!-- Country Flag Patterns (used when a highlighted country is hovered/selected) -->
              <pattern
                v-for="market in markets"
                :key="`flag-${market.id}`"
                :id="`flag-${market.id}`"
                patternContentUnits="objectBoundingBox"
                width="1"
                height="1"
              >
                <image
                  :href="market.flagUrl"
                  x="0"
                  y="0"
                  width="1"
                  height="1"
                  preserveAspectRatio="xMidYMid slice"
                />
              </pattern>

              <!-- Vibrant gradients for highlighted countries -->
              <linearGradient id="export-land-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#38bdf8" />
                <stop offset="100%" stop-color="#2563eb" />
              </linearGradient>

              <linearGradient id="hq-land-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#34d399" />
                <stop offset="100%" stop-color="#059669" />
              </linearGradient>

              <!-- Soft drop shadow for pins -->
              <filter id="pin-shadow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#020617" flood-opacity="0.55" />
              </filter>

              <!-- Glow for hovered country -->
              <filter id="country-glow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#38bdf8" flood-opacity="0.7" />
              </filter>
            </defs>

            <!-- Subtle Globe Latitude / Network Ellipses -->
            <g class="global-map-vibrant-dark-navy__svg-world-map__subtle-globe-latitude" opacity="0.22">
              <ellipse cx="500" cy="250" rx="465" ry="200" fill="none" stroke="#38bdf8" stroke-width="0.7" stroke-dasharray="3 6" />
              <ellipse cx="500" cy="250" rx="340" ry="145" fill="none" stroke="#38bdf8" stroke-width="0.7" stroke-dasharray="3 6" />
              <line x1="30" y1="250" x2="970" y2="250" stroke="#38bdf8" stroke-width="0.5" stroke-dasharray="2 6" />
            </g>

            <!-- Base World Countries (Rich Deep Slate-Teal Land) -->
            <g>
              <path
                v-for="country in baseCountries"
                :key="country.uid"
                :d="country.d"
                fill="#1e3a5f"
                stroke="#0f2544"
                stroke-width="0.65"
              />
            </g>

            <!-- Highlighted Export & HQ Countries (Filled with Country Flags by Default) -->
            <g>
              <path
                v-for="country in highlightedCountryPaths"
                :key="country.uid"
                :d="country.d"
                :fill="`url(#flag-${country.id})`"
                :stroke="hoveredId === country.id ? '#fde047' : (country.isHQ ? '#34d399' : '#e0f2fe')"
                :stroke-width="hoveredId === country.id ? 2 : (country.isHQ ? 1.3 : 0.9)"
                :opacity="hoveredId && hoveredId !== country.id ? 0.72 : 1"
                :filter="hoveredId === country.id ? 'url(#country-glow)' : undefined"
                class="global-map-vibrant-dark-navy__svg-world-map__highlighted-export-hq-path"
                @mouseenter="hoveredId = country.id"
                @click="toggleCountry(country.id)"
              />
            </g>

            <!-- Connecting Export Arcs from India HQ -->
            <g class="global-map-vibrant-dark-navy__svg-world-map__connecting-export-arcs">
              <path
                v-for="arc in exportArcs"
                :key="`arc-${arc.id}`"
                :d="arc.d"
                fill="none"
                :stroke="hoveredId === arc.id ? '#fde047' : '#38bdf8'"
                :stroke-width="hoveredId === arc.id ? 2.2 : 1.05"
                :stroke-opacity="hoveredId === arc.id ? 1 : 0.42"
                stroke-dasharray="4 4"
                class="global-map-vibrant-dark-navy__svg-world-map__connecting-export-arcs-path export-arc"
              />
            </g>

            <!-- Pinpoint-Accurate Location Pins (tip anchored strictly at SVG 0,0 — no CSS transform-origin drift) -->
            <g>
              <g
                v-for="pin in marketPins"
                :key="`pin-${pin.id}`"
                :transform="`translate(${pin.x}, ${pin.y})`"
                class="global-map-vibrant-dark-navy__svg-world-map__pinpoint-accurate-location-group"
                @mouseenter="hoveredId = pin.id"
                @click="toggleCountry(pin.id)"
              >
                <!-- Subtle ground anchor halo at exact pin tip (0,0) -->
                <circle
                  cx="0"
                  cy="0"
                  :r="hoveredId === pin.id ? 5.5 : (pin.isHQ ? 4.5 : 2.8)"
                  :fill="pin.isHQ ? 'rgba(52, 211, 153, 0.45)' : 'rgba(251, 113, 133, 0.4)'"
                />

                <!-- Teardrop Pin scaled purely around its tip (0,0) -->
                <g
                  :transform="hoveredId === pin.id ? 'scale(1.3)' : (pin.isHQ ? 'scale(1.12)' : 'scale(0.88)')"
                  filter="url(#pin-shadow)"
                >
                  <path
                    d="M0,0 C-5.2,-6.5 -7.8,-10 -7.8,-14 C-7.8,-18.3 -4.3,-21.8 0,-21.8 C4.3,-21.8 7.8,-18.3 7.8,-14 C7.8,-10 5.2,-6.5 0,0 Z"
                    :fill="pin.isHQ ? '#10b981' : (hoveredId === pin.id ? '#f43f5e' : '#ef4444')"
                    stroke="#ffffff"
                    stroke-width="1.35"
                  />
                  <circle cx="0" cy="-14" r="3.2" fill="#ffffff" />
                </g>
              </g>
            </g>
          </svg>

          <!-- Floating Hover Tooltip -->
          <Transition name="tooltip-fade">
            <div
              v-if="activePin"
              class="global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box"
              :style="tooltipStyle"
            >
              <div class="global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-card">
                <img
                  :src="activePin.flagUrl"
                  :alt="`${activePin.name} flag`"
                  class="global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-img shadow-xs"
                />
                <div class="global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-2">
                  <div class="global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-3">{{ activePin.name }}</div>
                  <div class="global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-4" :class="activePin.isHQ ? 'global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-4--m1' : 'global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-4--m2'">
                    {{ activePin.subtitle }}
                  </div>
                </div>
              </div>
              <div class="global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-5"></div>
            </div>
          </Transition>
        </div>

        <!-- Interactive Country Pills Strip -->
        <div class="global-map-vibrant-dark-navy__interactive-country-pills">
          <button
            v-for="market in markets"
            :key="`pill-${market.id}`"
            type="button"
            @mouseenter="hoveredId = market.id"
            @mouseleave="hoveredId = null"
            @click="toggleCountry(market.id)"
            class="global-map-vibrant-dark-navy__interactive-country-pills-btn"
            :class="hoveredId === market.id
              ? (market.isHQ
                  ? 'global-map-vibrant-dark-navy__interactive-country-pills-btn--m1'
                  : 'global-map-vibrant-dark-navy__interactive-country-pills-btn--m2')
              : 'global-map-vibrant-dark-navy__interactive-country-pills-btn--m3'"
          >
            <img
              :src="market.flagUrl"
              :alt="`${market.name} flag`"
              loading="lazy"
              class="global-map-vibrant-dark-navy__interactive-country-pills-img"
            />
            <span>{{ market.name }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Globe } from 'lucide-vue-next'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import worldAtlas from 'world-atlas/countries-110m.json'

const WIDTH = 1000
const HEIGHT = 480

const markets = [
  { id: '356', code: 'in', name: 'India', subtitle: 'Manufacturing HQ • Telangana', coords: [78.96, 20.59], isHQ: true },
  { id: '840', code: 'us', name: 'United States', subtitle: 'Export Partner Market', coords: [-98.58, 39.83] },
  { id: '124', code: 'ca', name: 'Canada', subtitle: 'Export Partner Market', coords: [-106.35, 56.13] },
  { id: '340', code: 'hn', name: 'Honduras', subtitle: 'Export Partner Market', coords: [-86.24, 15.2] },
  { id: '604', code: 'pe', name: 'Peru', subtitle: 'Export Partner Market', coords: [-75.02, -9.19] },
  { id: '554', code: 'nz', name: 'New Zealand', subtitle: 'Export Partner Market', coords: [172.8, -41.5] },
  { id: '804', code: 'ua', name: 'Ukraine', subtitle: 'Export Partner Market', coords: [31.17, 48.38] },
  { id: '608', code: 'ph', name: 'Philippines', subtitle: 'Export Partner Market', coords: [121.77, 12.88] },
  { id: '404', code: 'ke', name: 'Kenya', subtitle: 'Export Partner Market', coords: [37.91, 0.02] },
  { id: '512', code: 'om', name: 'Oman', subtitle: 'Export Partner Market', coords: [55.98, 21.47] },
  { id: '050', code: 'bd', name: 'Bangladesh', subtitle: 'Export Partner Market', coords: [90.35, 23.68] },
  { id: '104', code: 'mm', name: 'Myanmar', subtitle: 'Export Partner Market', coords: [95.96, 21.92] },
  { id: '398', code: 'kz', name: 'Kazakhstan', subtitle: 'Export Partner Market', coords: [66.92, 48.02] },
  { id: '524', code: 'np', name: 'Nepal', subtitle: 'Export Partner Market', coords: [84.12, 28.39] },
  { id: '144', code: 'lk', name: 'Sri Lanka', subtitle: 'Export Partner Market', coords: [80.77, 7.87] },
  { id: '792', code: 'tr', name: 'Turkey', subtitle: 'Export Partner Market', coords: [35.24, 38.96] },
  { id: '860', code: 'uz', name: 'Uzbekistan', subtitle: 'Export Partner Market', coords: [64.59, 41.38] },
  { id: '704', code: 'vn', name: 'Vietnam', subtitle: 'Export Partner Market', coords: [107.8, 15.8] }
].map((m) => ({
  ...m,
  flagUrl: `https://flagcdn.com/${m.code}.svg`
}))

const marketById = new Map(markets.map((m) => [m.id, m]))
const hoveredId = ref(null)

function toggleCountry(id) {
  hoveredId.value = hoveredId.value === id ? null : id
}

// Natural Earth projection fitted cleanly (excluding Antarctica 010)
const geoData = feature(worldAtlas, worldAtlas.objects.countries)
const visibleFeatures = geoData.features.filter((f) => String(f.id).padStart(3, '0') !== '010')

const projection = geoNaturalEarth1().fitExtent(
  [
    [16, 18],
    [WIDTH - 16, HEIGHT - 12]
  ],
  { type: 'FeatureCollection', features: visibleFeatures }
)
const pathGenerator = geoPath(projection)

const baseCountries = []
const highlightedCountryPaths = []

visibleFeatures.forEach((f, idx) => {
  const isoId = String(f.id).padStart(3, '0')
  const d = pathGenerator(f)
  if (!d) return
  const market = marketById.get(isoId)
  if (market) {
    highlightedCountryPaths.push({
      uid: `${isoId}-${idx}`,
      id: isoId,
      d,
      isHQ: Boolean(market.isHQ)
    })
  } else {
    baseCountries.push({
      uid: `${isoId}-${idx}`,
      d
    })
  }
})

const marketPins = markets
  .map((m) => {
    const pt = projection(m.coords)
    if (!pt) return null
    return {
      ...m,
      x: pt[0],
      y: pt[1]
    }
  })
  .filter(Boolean)

const hqPin = marketPins.find((p) => p.isHQ)

const exportArcs = hqPin
  ? marketPins
      .filter((p) => !p.isHQ)
      .map((p) => {
        const midX = (hqPin.x + p.x) / 2
        const dist = Math.hypot(p.x - hqPin.x, p.y - hqPin.y)
        const lift = Math.min(95, dist * 0.24)
        const midY = (hqPin.y + p.y) / 2 - lift
        return {
          id: p.id,
          d: `M ${hqPin.x} ${hqPin.y} Q ${midX} ${midY} ${p.x} ${p.y}`
        }
      })
  : []

const activePin = computed(() => {
  if (!hoveredId.value) return null
  return marketPins.find((p) => p.id === hoveredId.value) || null
})

const tooltipStyle = computed(() => {
  if (!activePin.value) return {}
  const rawLeft = (activePin.value.x / WIDTH) * 100
  const clampedLeft = Math.max(12, Math.min(88, rawLeft))
  const topPct = Math.max(12, ((activePin.value.y - 28) / HEIGHT) * 100)
  return {
    left: `${clampedLeft}%`,
    top: `${topPct}%`
  }
})
</script>

<style lang="scss" scoped>
.global-map {
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-color: $slate-100;
  background-color: $white;
  padding-top: 2rem;
  padding-bottom: 2rem;
  @include sm {
    padding-top: 2.25rem;
    padding-bottom: 2.25rem;
  }
}

.global-map__box {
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

.global-map-header {
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 2.5rem;
  max-width: 42rem;
  text-align: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.5rem;
    margin-bottom: 0px;
  }
}

.global-map-header-card {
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
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.global-map-header-icon {
  height: 0.875rem;
  width: 0.875rem;
}

.global-map-header-title {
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

.global-map-header-text {
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: $slate-600;
  @include sm {
    font-size: 1rem;
    line-height: 1.5rem;
  }
}

.global-map-vibrant-dark-navy {
  position: relative;
  overflow: hidden;
  border-radius: 1.5rem;
  border-width: 1px;
  border-color: rgba($blue-900, 0.6);
  background-image: linear-gradient(to bottom right, $slate-900, #0c1e42, $slate-900 );
  padding: 1rem;
  box-shadow: 0 25px 50px -12px rgba($blue-950, 0.3);
  @include sm {
    padding: 1.75rem;
  }
}

.global-map-vibrant-dark-navy__ambient-ocean-radial {
  pointer-events: none;
  position: absolute;
  inset: 0px;
  background-image: radial-gradient(circle at 68% 48%,rgba($sky-500, 0.18),transparent 55%),radial-gradient(circle at 25% 35%,rgba($blue-600, 0.16),transparent 50%);
}

.global-map-vibrant-dark-navy__legend-bar {
  position: relative;
  z-index: 10;
  margin-bottom: 1rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-left: 0.25rem;
  padding-right: 0.25rem;
}

.global-map-vibrant-dark-navy__legend-bar-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  color: $slate-200;
}

.global-map-vibrant-dark-navy__legend-bar-label {
  display: inline-flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.global-map-vibrant-dark-navy__legend-bar-label-2 {
  height: 0.75rem;
  width: 0.75rem;
  border-radius: 9999px;
  background-color: $emerald-400;
  box-shadow: 0 0 0 0px $white, 0 0 0 2px rgba($emerald-400, 0.3);
}

.global-map-vibrant-dark-navy__legend-bar-label-4 {
  display: inline-flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.global-map-vibrant-dark-navy__legend-bar-label-5 {
  height: 0.75rem;
  width: 0.75rem;
  border-radius: 9999px;
  background-color: $rose-500;
  box-shadow: 0 0 0 0px $white, 0 0 0 2px rgba($rose-500, 0.3);
}

.global-map-vibrant-dark-navy__legend-bar-label-7 {
  display: none;
  font-size: 11px;
  font-weight: 500;
  color: rgba($sky-300, 0.8);
  @include sm {
    display: inline;
  }
}

.global-map-vibrant-dark-navy__svg-world-map {
  position: relative;
  width: 100%;
  user-select: none;
}

.global-map-vibrant-dark-navy__svg-world-map-svg {
  display: block;
  height: auto;
  width: 100%;
}

.global-map-vibrant-dark-navy__svg-world-map__subtle-globe-latitude {
  pointer-events: none;
}

.global-map-vibrant-dark-navy__svg-world-map__highlighted-export-hq-path {
  cursor: pointer;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

.global-map-vibrant-dark-navy__svg-world-map__connecting-export-arcs {
  pointer-events: none;
}

.global-map-vibrant-dark-navy__svg-world-map__connecting-export-arcs-path {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

.global-map-vibrant-dark-navy__svg-world-map__pinpoint-accurate-location-group {
  cursor: pointer;
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box {
  pointer-events: none;
  position: absolute;
  z-index: 20;
  transform: translate(-50%, -100%);
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-card {
  display: flex;
  align-items: center;
  white-space: nowrap;
  border-radius: 0.75rem;
  border-width: 1px;
  border-color: $sky-200;
  background-color: rgba($white, 0.95);
  padding-left: 0.875rem;
  padding-right: 0.875rem;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  color: $slate-900;
  box-shadow: 0 25px 50px -12px rgba($black, 0.25);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.625rem;
  }
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-img {
  height: 1rem;
  width: 1.5rem;
  flex-shrink: 0;
  border-radius: 3px;
  border-width: 1px;
  border-color: $slate-200;
  object-fit: cover;
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-2 {
  text-align: left;
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-3 {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 800;
  line-height: 1.25;
  color: $slate-900;
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-4 {
  font-size: 10px;
  font-weight: 700;
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-4--m1 {
  color: $emerald-600;
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-4--m2 {
  color: $primary-600;
}

.global-map-vibrant-dark-navy__svg-world-map__floating-hover-tooltip-box-5 {
  margin-left: auto;
  margin-right: auto;
  margin-top: -0.375rem;
  height: 0.625rem;
  width: 0.625rem;
  transform: rotate(45deg);
  border-right-width: 1px;
  border-bottom-width: 1px;
  border-color: $sky-200;
  background-color: rgba($white, 0.95);
}

.global-map-vibrant-dark-navy__interactive-country-pills {
  position: relative;
  z-index: 10;
  margin-top: 1.25rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-top-width: 1px;
  border-color: rgba($white, 0.1);
  padding-top: 1rem;
}

.global-map-vibrant-dark-navy__interactive-country-pills-btn {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  border-width: 1px;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 600;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.global-map-vibrant-dark-navy__interactive-country-pills-btn--m1 {
  transform: translateY(-0.125rem);
  border-color: $emerald-400;
  background-color: $emerald-500;
  color: $white;
  box-shadow: 0 10px 15px -3px rgba($emerald-500, 0.3), 0 4px 6px -4px rgba($emerald-500, 0.3);
}

.global-map-vibrant-dark-navy__interactive-country-pills-btn--m2 {
  transform: translateY(-0.125rem);
  border-color: $sky-300;
  background-color: $sky-500;
  color: $white;
  box-shadow: 0 10px 15px -3px rgba($sky-500, 0.3), 0 4px 6px -4px rgba($sky-500, 0.3);
}

.global-map-vibrant-dark-navy__interactive-country-pills-btn--m3 {
  border-color: rgba($white, 0.15);
  background-color: rgba($white, 0.1);
  color: $slate-100;
  &:hover {
    border-color: rgba($sky-300, 0.5);
    background-color: rgba($white, 0.2);
  }
}

.global-map-vibrant-dark-navy__interactive-country-pills-img {
  height: 0.75rem;
  width: 1rem;
  flex-shrink: 0;
  border-radius: 2px;
  border-width: 1px;
  border-color: rgba($white, 0.2);
  object-fit: cover;
}

// ---- component-specific styles (pre-existing) ----
.tooltip-fade-enter-active,
.tooltip-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.tooltip-fade-enter-from,
.tooltip-fade-leave-to {
  opacity: 0;
  transform: translate(-50%, -92%);
}

@keyframes dashFlow {
  to {
    stroke-dashoffset: -16;
  }
}

.export-arc {
  animation: dashFlow 1.8s linear infinite;
}
</style>
