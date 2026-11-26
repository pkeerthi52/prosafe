<template>
  <section class="py-16 sm:py-20 bg-white border-y border-slate-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <div class="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary-600 text-xs font-bold uppercase tracking-widest">
          <Globe class="w-3.5 h-3.5" />
          <span>Global Presence</span>
        </div>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
          For You, We Are Across the Globe
        </h2>
        <p class="text-slate-600 text-sm sm:text-base">
          Manufacturing in Telangana, India and exporting WHO-GMP certified probiotic formulations to 17+ partner nations worldwide.
        </p>
      </div>

      <!-- Vibrant Dark-Navy Interactive Map Card (matches Hero & CTA aesthetic) -->
      <div class="relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0c1e42] to-slate-900 border border-blue-900/60 shadow-2xl shadow-blue-950/30 p-4 sm:p-7 overflow-hidden">
        <!-- Ambient Ocean & Radial Glows -->
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_68%_48%,rgba(14,165,233,0.18),transparent_55%),radial-gradient(circle_at_25%_35%,rgba(37,99,235,0.16),transparent_50%)] pointer-events-none"></div>

        <!-- Legend Bar -->
        <div class="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
          <div class="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-200">
            <span class="inline-flex items-center space-x-2">
              <span class="w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30"></span>
              <span>India (Manufacturing HQ)</span>
            </span>
            <span class="inline-flex items-center space-x-2">
              <span class="w-3 h-3 rounded-full bg-rose-500 ring-2 ring-rose-500/30"></span>
              <span>Export Partner Markets (17)</span>
            </span>
          </div>
          <span class="text-[11px] font-medium text-sky-300/80 hidden sm:inline">
            Hover over any flagged country or pin for details
          </span>
        </div>

        <!-- SVG World Map Container -->
        <div class="relative w-full select-none" @mouseleave="hoveredId = null">
          <svg
            :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
            class="w-full h-auto block"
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
            <g class="pointer-events-none" opacity="0.22">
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
                class="cursor-pointer transition-all duration-200"
                @mouseenter="hoveredId = country.id"
                @click="toggleCountry(country.id)"
              />
            </g>

            <!-- Connecting Export Arcs from India HQ -->
            <g class="pointer-events-none">
              <path
                v-for="arc in exportArcs"
                :key="`arc-${arc.id}`"
                :d="arc.d"
                fill="none"
                :stroke="hoveredId === arc.id ? '#fde047' : '#38bdf8'"
                :stroke-width="hoveredId === arc.id ? 2.2 : 1.05"
                :stroke-opacity="hoveredId === arc.id ? 1 : 0.42"
                stroke-dasharray="4 4"
                class="export-arc transition-all duration-300"
              />
            </g>

            <!-- Pinpoint-Accurate Location Pins (tip anchored strictly at SVG 0,0 — no CSS transform-origin drift) -->
            <g>
              <g
                v-for="pin in marketPins"
                :key="`pin-${pin.id}`"
                :transform="`translate(${pin.x}, ${pin.y})`"
                class="cursor-pointer"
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
              class="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
              :style="tooltipStyle"
            >
              <div class="bg-white/95 backdrop-blur-md text-slate-900 rounded-xl px-3.5 py-2 shadow-2xl border border-sky-200 flex items-center space-x-2.5 whitespace-nowrap">
                <img
                  :src="activePin.flagUrl"
                  :alt="`${activePin.name} flag`"
                  class="w-6 h-4 rounded-[3px] object-cover border border-slate-200 shrink-0 shadow-xs"
                />
                <div class="text-left">
                  <div class="text-xs font-extrabold leading-tight text-slate-900">{{ activePin.name }}</div>
                  <div class="text-[10px] font-bold" :class="activePin.isHQ ? 'text-emerald-600' : 'text-primary-600'">
                    {{ activePin.subtitle }}
                  </div>
                </div>
              </div>
              <div class="w-2.5 h-2.5 bg-white/95 border-r border-b border-sky-200 rotate-45 mx-auto -mt-1.5"></div>
            </div>
          </Transition>
        </div>

        <!-- Interactive Country Pills Strip -->
        <div class="relative z-10 mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-2">
          <button
            v-for="market in markets"
            :key="`pill-${market.id}`"
            type="button"
            @mouseenter="hoveredId = market.id"
            @mouseleave="hoveredId = null"
            @click="toggleCountry(market.id)"
            class="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200"
            :class="hoveredId === market.id
              ? (market.isHQ
                  ? 'bg-emerald-500 text-white border-emerald-400 shadow-lg shadow-emerald-500/30 -translate-y-0.5'
                  : 'bg-sky-500 text-white border-sky-300 shadow-lg shadow-sky-500/30 -translate-y-0.5')
              : 'bg-white/10 text-slate-100 border-white/15 hover:bg-white/20 hover:border-sky-300/50'"
          >
            <img
              :src="market.flagUrl"
              :alt="`${market.name} flag`"
              loading="lazy"
              class="w-4 h-3 rounded-[2px] object-cover border border-white/20 shrink-0"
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

<style scoped>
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
