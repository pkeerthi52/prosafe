<template>
  <header class="navbar">
    <!-- Top Announcement & Contact Bar -->
    <div class="navbar-top-announcement-contact">
      <div class="navbar-top-announcement-contact-row">
        <div class="navbar-top-announcement-contact-row-2">
          <div class="navbar-top-announcement-contact-row-3">
            <span class="navbar-top-announcement-contact-label"></span>
            <span class="navbar-top-announcement-contact-label-2">WHO-GMP & Schedule M Certified Facility</span>
          </div>
          <div class="navbar-top-announcement-contact-row-4">
            <MapPin class="navbar-top-announcement-contact-icon" />
            <span>Mallepalle, Kondapur (M), Sangareddy, Telangana</span>
          </div>
        </div>

        <div class="navbar-top-announcement-contact-row-5">
          <a href="tel:+918184855888" class="navbar-top-announcement-contact-link">
            <Phone class="navbar-top-announcement-contact-icon-2" />
            <span>+91 81848 55888</span>
          </a>
          <a
            href="mailto:info.prosafebiologicals@gmail.com"
            class="navbar-top-announcement-contact-link-2"
            @click.prevent="openEmailClient({ subject: 'Inquiry - Prosafe Biologicals' })"
          >
            <Mail class="navbar-top-announcement-contact-icon-3" />
            <span>info.prosafebiologicals@gmail.com</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Main Navigation Bar -->
    <div class="navbar-main-navigation-bar">
      <div class="navbar-main-navigation-bar-row">
        <!-- Logo (left) -->
        <router-link to="/" class="navbar-main-navigation-bar__logo group">
          <img src="/prosafelogo.png" alt="Prosafe Biologicals Logo" class="navbar-main-navigation-bar__logo-img" />
        </router-link>

        <!-- Desktop Navigation Links (centered) -->
        <nav class="main-nav">
          <router-link to="/" class="nav-link" :class="{ 'nav-link--active': isActive('/') }">Home</router-link>
          <router-link to="/about" class="nav-link" :class="{ 'nav-link--active': isActive('/about') }">About Us</router-link>

          <!-- Products Dropdown -->
          <div
            class="navbar-main-navigation-bar__desktop-navigation-links__products-dropdown group"
            :class="{ 'is-open': isProductDropdownOpen }"
            @mouseenter="openProductDropdown"
            @mouseleave="scheduleCloseProductDropdown"
          >
            <router-link
              to="/products"
              class="nav-link"
              :class="{ 'nav-link--active': route.path.startsWith('/products') }"
              @click="closeProductDropdown"
            >
              <span>Products</span>
              <ChevronDown class="navbar-main-navigation-bar__desktop-navigation-links__products-dropdown-icon" />
            </router-link>

            <!-- Dropdown Menu Wrapper (provides hover bridge with zero dead gap) -->
            <div
              v-show="isProductDropdownOpen"
              class="navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-wrap"
              @mouseenter="openProductDropdown"
              @mouseleave="scheduleCloseProductDropdown"
            >
              <div class="navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-menu">
                <router-link
                  to="/products"
                  class="navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-menu-header"
                  @click="closeProductDropdown"
                >
                  <span>Product Categories</span>
                  <ArrowRight class="navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-header-arrow" />
                </router-link>
                <router-link
                  v-for="cat in productCategories"
                  :key="cat.key"
                  :to="`/products/category/${cat.slug}`"
                  class="navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-menu-link"
                  @click="closeProductDropdown"
                >
                  {{ cat.label }}
                </router-link>
              </div>
            </div>
          </div>

          <router-link to="/facilities" class="nav-link" :class="{ 'nav-link--active': isActive('/facilities') }">Facilities</router-link>
          <router-link to="/services" class="nav-link" :class="{ 'nav-link--active': isActive('/services') }">Services</router-link>
          <router-link to="/gallery" class="nav-link" :class="{ 'nav-link--active': isActive('/gallery') }">Gallery</router-link>
          <router-link to="/careers" class="nav-link" :class="{ 'nav-link--active': isActive('/careers') }">Careers</router-link>
          <router-link to="/faq" class="nav-link" :class="{ 'nav-link--active': isActive('/faq') }">F.A.Q</router-link>
          <router-link to="/contact" class="nav-link" :class="{ 'nav-link--active': isActive('/contact') }">Contact</router-link>
        </nav>

        <!-- Desktop Site Search Bar (right) -->
        <div ref="searchContainerRef" class="nav-search">
          <div class="nav-search__input-wrap" :class="{ 'nav-search__input-wrap--focused': isSearchOpen }">
            <Search class="nav-search__icon" />
            <input
              v-model="searchQuery"
              type="text"
              class="nav-search__input"
              placeholder="Search by product or category"
              aria-label="Search products, categories and pages"
              @focus="isSearchOpen = true"
              @input="onSearchInput"
              @keydown.down.prevent="moveHighlight(1)"
              @keydown.up.prevent="moveHighlight(-1)"
              @keydown.enter.prevent="selectHighlighted"
              @keydown.esc="closeSearch"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="nav-search__clear"
              aria-label="Clear search"
              @click="clearSearch"
            >
              <X class="nav-search__clear-icon" />
            </button>
          </div>

          <!-- Instant Search Results Dropdown -->
          <div v-show="isSearchOpen && searchQuery.trim().length > 0" class="nav-search__dropdown">
            <template v-if="flatResults.length">
              <div v-if="matchedProducts.length" class="nav-search__group">
                <div class="nav-search__group-title">Products</div>
                <button
                  v-for="item in matchedProducts"
                  :key="item.key"
                  type="button"
                  class="nav-search__item"
                  :class="{ 'nav-search__item--active': flatResults[highlightedIndex]?.key === item.key }"
                  @mouseenter="highlightedIndex = flatResults.findIndex((r) => r.key === item.key)"
                  @click="navigateToResult(item)"
                >
                  <img
                    v-if="item.image"
                    :src="item.image"
                    :alt="item.title"
                    class="nav-search__thumb"
                  />
                  <div class="nav-search__item-body">
                    <span class="nav-search__item-title">{{ item.title }}</span>
                    <span class="nav-search__item-sub">{{ item.subtitle }}</span>
                  </div>
                  <span class="nav-search__badge">{{ item.badge }}</span>
                </button>
              </div>

              <div v-if="matchedCategories.length" class="nav-search__group">
                <div class="nav-search__group-title">Categories</div>
                <button
                  v-for="item in matchedCategories"
                  :key="item.key"
                  type="button"
                  class="nav-search__item"
                  :class="{ 'nav-search__item--active': flatResults[highlightedIndex]?.key === item.key }"
                  @mouseenter="highlightedIndex = flatResults.findIndex((r) => r.key === item.key)"
                  @click="navigateToResult(item)"
                >
                  <span class="nav-search__item-icon-wrap">
                    <Layers class="nav-search__item-icon" />
                  </span>
                  <div class="nav-search__item-body">
                    <span class="nav-search__item-title">{{ item.title }}</span>
                    <span class="nav-search__item-sub">{{ item.subtitle }}</span>
                  </div>
                  <ArrowRight class="nav-search__arrow" />
                </button>
              </div>

              <div v-if="matchedPages.length" class="nav-search__group">
                <div class="nav-search__group-title">Pages</div>
                <button
                  v-for="item in matchedPages"
                  :key="item.key"
                  type="button"
                  class="nav-search__item"
                  :class="{ 'nav-search__item--active': flatResults[highlightedIndex]?.key === item.key }"
                  @mouseenter="highlightedIndex = flatResults.findIndex((r) => r.key === item.key)"
                  @click="navigateToResult(item)"
                >
                  <span class="nav-search__item-icon-wrap nav-search__item-icon-wrap--page">
                    <FileText class="nav-search__item-icon" />
                  </span>
                  <div class="nav-search__item-body">
                    <span class="nav-search__item-title">{{ item.title }}</span>
                    <span class="nav-search__item-sub">{{ item.subtitle }}</span>
                  </div>
                  <ArrowRight class="nav-search__arrow" />
                </button>
              </div>
            </template>

            <div v-else class="nav-search__empty">
              No results found for “{{ searchQuery }}”
            </div>
          </div>
        </div>

        <!-- Mobile Menu Toggle Button -->
        <div class="navbar-main-navigation-bar__mobile-menu-toggle">
          <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="navbar-main-navigation-bar__mobile-menu-toggle-btn"
            aria-label="Toggle Navigation Menu"
          >
            <Menu v-if="!isMobileMenuOpen" class="navbar-main-navigation-bar__mobile-menu-toggle-icon" />
            <X v-else class="navbar-main-navigation-bar__mobile-menu-toggle-icon-2" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer Navigation -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-show="isMobileMenuOpen" class="navbar-mobile-drawer-navigation-box">
        <!-- Mobile Search -->
        <div class="mobile-search">
          <div class="nav-search__input-wrap">
            <Search class="nav-search__icon" />
            <input
              v-model="searchQuery"
              type="text"
              class="nav-search__input"
              placeholder="Search products, categories, pages..."
              aria-label="Search site"
              @keydown.enter.prevent="selectHighlighted"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="nav-search__clear"
              aria-label="Clear search"
              @click="clearSearch"
            >
              <X class="nav-search__clear-icon" />
            </button>
          </div>
          <div v-if="searchQuery.trim().length > 0" class="mobile-search__results">
            <template v-if="flatResults.length">
              <button
                v-for="item in flatResults.slice(0, 6)"
                :key="item.key"
                type="button"
                class="nav-search__item"
                @click="navigateToResult(item)"
              >
                <div class="nav-search__item-body">
                  <span class="nav-search__item-title">{{ item.title }}</span>
                  <span class="nav-search__item-sub">{{ item.subtitle }}</span>
                </div>
                <ArrowRight class="nav-search__arrow" />
              </button>
            </template>
            <div v-else class="nav-search__empty">No results found</div>
          </div>
        </div>

        <router-link to="/" class="mobile-link" @click="isMobileMenuOpen = false">Home</router-link>
        <router-link to="/about" class="mobile-link" @click="isMobileMenuOpen = false">About Us</router-link>
        <router-link to="/products" class="mobile-link" @click="isMobileMenuOpen = false">Products Catalogue</router-link>
        <router-link to="/facilities" class="mobile-link" @click="isMobileMenuOpen = false">Facilities</router-link>
        <router-link to="/services" class="mobile-link" @click="isMobileMenuOpen = false">Services</router-link>
        <router-link to="/gallery" class="mobile-link" @click="isMobileMenuOpen = false">Plant & Equipment Gallery</router-link>
        <router-link to="/careers" class="mobile-link" @click="isMobileMenuOpen = false">Careers</router-link>
        <router-link to="/faq" class="mobile-link" @click="isMobileMenuOpen = false">Frequently Asked Questions</router-link>
        <router-link to="/contact" class="mobile-link" @click="isMobileMenuOpen = false">Contact Us</router-link>

        <div class="navbar-mobile-drawer-navigation-stack">
          <a href="tel:+918184855888" class="navbar-mobile-drawer-navigation-link-10">
            <Phone class="navbar-mobile-drawer-navigation-icon" />
            <span>+91 81848 55888</span>
          </a>
          <router-link
            to="/contact"
            class="navbar-mobile-drawer-navigation-link-11"
            @click="isMobileMenuOpen = false"
          >
            Request Quotation
          </router-link>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { productCategories } from '../data/productCategories'
import { products } from '../data/products'
import { openEmailClient } from '../utils/mail'
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  Search,
  ArrowRight,
  Layers,
  FileText
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const isMobileMenuOpen = ref(false)
const isProductDropdownOpen = ref(false)
let dropdownCloseTimer = null

function openProductDropdown() {
  if (dropdownCloseTimer) {
    clearTimeout(dropdownCloseTimer)
    dropdownCloseTimer = null
  }
  isProductDropdownOpen.value = true
}

function scheduleCloseProductDropdown() {
  if (dropdownCloseTimer) clearTimeout(dropdownCloseTimer)
  dropdownCloseTimer = setTimeout(() => {
    isProductDropdownOpen.value = false
    dropdownCloseTimer = null
  }, 180)
}

function closeProductDropdown() {
  if (dropdownCloseTimer) {
    clearTimeout(dropdownCloseTimer)
    dropdownCloseTimer = null
  }
  isProductDropdownOpen.value = false
}

// ---- Site-wide Instant Search ----
const searchQuery = ref('')
const isSearchOpen = ref(false)
const highlightedIndex = ref(0)
const searchContainerRef = ref(null)

const sitePages = [
  { title: 'Home', subtitle: 'Overview, highlights & certifications', to: '/', keywords: 'home main probiotics biotech overview certifications reviews' },
  { title: 'About Us', subtitle: 'Company profile, vision, mission & leadership', to: '/about', keywords: 'about company vision mission founder anil babu korrapati history' },
  { title: 'Facilities', subtitle: 'WHO-GMP, Schedule M & aseptic BFS infrastructure', to: '/facilities', keywords: 'facilities manufacturing plant bfs blow fill seal quality control qa qc lab' },
  { title: 'Services', subtitle: 'Contract manufacturing, private labelling & exports', to: '/services', keywords: 'services contract manufacturing private label custom formulation export cdmo' },
  { title: 'Products Catalogue', subtitle: 'Browse all 10 probiotic & nutraceutical categories', to: '/products', keywords: 'products catalogue formulations range brochure dossier' },
  { title: 'Plant & Equipment Gallery', subtitle: 'Facility, machinery & laboratory showcase', to: '/gallery', keywords: 'gallery photos equipment machinery plant images' },
  { title: 'Careers', subtitle: 'Open roles & life at Prosafe Biologicals', to: '/careers', keywords: 'careers jobs hiring openings apply resume' },
  { title: 'Frequently Asked Questions', subtitle: 'Answers on probiotics, manufacturing & quality', to: '/faq', keywords: 'faq questions answers help support' },
  { title: 'Contact Us', subtitle: 'Request quote, technical consultation & address', to: '/contact', keywords: 'contact quote inquiry email phone address telangana sangareddy' }
]

const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase())

const matchedProducts = computed(() => {
  const q = normalizedQuery.value
  if (!q) return []
  return products
    .filter((p) => {
      const hay = [
        p.name,
        p.genericName,
        p.category,
        p.tagline,
        p.summary,
        ...(p.ingredients || []),
        ...(p.specs || [])
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
    .slice(0, 6)
    .map((p) => ({
      key: `prod-${p.id}`,
      title: p.name,
      subtitle: p.genericName || p.category,
      badge: p.form || p.category.split(' ')[0],
      image: p.image,
      to: `/products/${p.slug}`
    }))
})

const matchedCategories = computed(() => {
  const q = normalizedQuery.value
  if (!q) return []
  return productCategories
    .filter((c) => {
      const hay = [c.label, ...(c.tags || []), c.description].join(' ').toLowerCase()
      return hay.includes(q)
    })
    .slice(0, 4)
    .map((c) => ({
      key: `cat-${c.slug}`,
      title: c.label,
      subtitle: (c.tags || []).join(' · '),
      to: `/products/category/${c.slug}`
    }))
})

const matchedPages = computed(() => {
  const q = normalizedQuery.value
  if (!q) return []
  return sitePages
    .filter((pg) => `${pg.title} ${pg.subtitle} ${pg.keywords}`.toLowerCase().includes(q))
    .slice(0, 4)
    .map((pg) => ({
      key: `page-${pg.to}`,
      title: pg.title,
      subtitle: pg.subtitle,
      to: pg.to
    }))
})

const flatResults = computed(() => [
  ...matchedProducts.value,
  ...matchedCategories.value,
  ...matchedPages.value
])

function onSearchInput() {
  isSearchOpen.value = true
  highlightedIndex.value = 0
}

function clearSearch() {
  searchQuery.value = ''
  highlightedIndex.value = 0
}

function closeSearch() {
  isSearchOpen.value = false
}

function moveHighlight(delta) {
  const len = flatResults.value.length
  if (!len) return
  highlightedIndex.value = (highlightedIndex.value + delta + len) % len
}

function navigateToResult(item) {
  if (!item) return
  router.push(item.to)
  searchQuery.value = ''
  isSearchOpen.value = false
  isMobileMenuOpen.value = false
}

function selectHighlighted() {
  const item = flatResults.value[highlightedIndex.value] || flatResults.value[0]
  if (item) navigateToResult(item)
}

function handleOutsideClick(e) {
  if (searchContainerRef.value && !searchContainerRef.value.contains(e.target)) {
    isSearchOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
  if (dropdownCloseTimer) {
    clearTimeout(dropdownCloseTimer)
    dropdownCloseTimer = null
  }
})

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<style lang="scss" scoped>
.navbar {
  position: sticky;
  top: 0px;
  z-index: 50;
  border-bottom-width: 1px;
  border-color: $slate-100;
  background-color: rgba($white, 0.95);
  box-shadow: 0 1px 2px 0 rgba($black, 0.05);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

/* ---------- Top announcement bar (Brand Royal Navy #003e84) ---------- */
.navbar-top-announcement-contact {
  display: none;
  background-color: $primary-600;
  background-image: $brand-bar-bg;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: rgba($white, 0.88);
  @include lg {
    display: block;
  }
}

.navbar-top-announcement-contact-row {
  margin-left: auto;
  margin-right: auto;
  display: flex;
  max-width: 80rem;
  align-items: center;
  justify-content: space-between;
}

.navbar-top-announcement-contact-row-2 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 1.5rem;
  }
}

.navbar-top-announcement-contact-row-3 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.375rem;
  }
}

.navbar-top-announcement-contact-label {
  display: inline-block;
  height: 0.5rem;
  width: 0.5rem;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  border-radius: 9999px;
  background-color: $emerald-400;
}

.navbar-top-announcement-contact-label-2 {
  font-weight: 600;
  color: $white;
}

.navbar-top-announcement-contact-row-4 {
  display: flex;
  align-items: center;
  color: rgba($white, 0.88);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
}

.navbar-top-announcement-contact-icon,
.navbar-top-announcement-contact-icon-2,
.navbar-top-announcement-contact-icon-3 {
  height: 0.875rem;
  width: 0.875rem;
  color: $sky-300;
}

.navbar-top-announcement-contact-row-5 {
  display: flex;
  align-items: center;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 1.5rem;
  }
}

.navbar-top-announcement-contact-link,
.navbar-top-announcement-contact-link-2 {
  display: flex;
  align-items: center;
  color: rgba($white, 0.92);
  transition-property: color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.5rem;
  }
  &:hover {
    color: $sky-200;
  }
}

/* ---------- Main navigation bar ---------- */
.navbar-main-navigation-bar {
  width: 100%;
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

.navbar-main-navigation-bar-row {
  display: flex;
  height: 6rem;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  @include lg {
    height: 6.75rem;
    gap: 1rem;
  }
}

/* Logo */
.navbar-main-navigation-bar__logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  padding: 0.25rem 0;
}

.navbar-main-navigation-bar__logo-img {
  height: 5.25rem;
  width: auto;
  object-fit: contain;
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);
  @include xl {
    height: 5.75rem;
  }
  .group:hover & {
    transform: scale(1.05);
  }
}

/* Centered desktop nav */
.main-nav {
  display: none;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 0.125rem;
  @include lg {
    display: flex;
  }
  @include xl {
    gap: 0.35rem;
  }
}

/* Shared nav link style (larger & bolder) */
.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  white-space: nowrap;
  border-radius: 0.5rem;
  padding: 0.625rem 0.75rem;
  font-size: 0.9375rem;
  line-height: 1.375rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: $slate-800;
  transition: color 150ms, background-color 150ms;

  @include xl {
    font-size: 1.0625rem;
    padding: 0.625rem 0.875rem;
  }

  &:hover {
    background-color: $slate-50;
    color: $primary-600;
  }

  &--active,
  &--active:hover {
    background-color: $blue-50;
    color: $primary-600;
  }
}

/* ---------- Right-Side Search Bar ---------- */
.nav-search {
  position: relative;
  display: none;
  flex-shrink: 0;
  width: 13rem;
  @include lg {
    display: block;
  }
  @include xl {
    width: 15.5rem;
  }
}

.nav-search__input-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 9999px;
  border: 1.5px solid $slate-200;
  background-color: $slate-50;
  padding: 0.55rem 0.95rem;
  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;

  &:hover {
    border-color: $slate-300;
  }

  &--focused {
    border-color: $primary-500;
    background-color: $white;
    box-shadow: 0 0 0 3px rgba($primary-500, 0.14);
  }
}

.nav-search__icon {
  height: 1rem;
  width: 1rem;
  flex-shrink: 0;
  color: $slate-400;
}

.nav-search__input {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: 0;
  background: transparent;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  color: $slate-800;
  outline: none;

  &::placeholder {
    color: $slate-400;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.nav-search__clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  padding: 0.125rem;
  color: $slate-400;
  transition: color 150ms, background-color 150ms;

  &:hover {
    background-color: $slate-200;
    color: $slate-700;
  }
}

.nav-search__clear-icon {
  height: 0.875rem;
  width: 0.875rem;
}

.nav-search__dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  z-index: 60;
  width: 23rem;
  max-height: 25rem;
  overflow-y: auto;
  border-radius: 1rem;
  border: 1px solid $slate-200;
  background-color: $white;
  padding: 0.5rem;
  box-shadow: 0 20px 40px -10px rgba($slate-900, 0.18), 0 4px 12px -2px rgba($slate-900, 0.08);
}

.nav-search__group {
  & + & {
    margin-top: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid $slate-100;
  }
}

.nav-search__group-title {
  padding: 0.25rem 0.625rem 0.375rem;
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: $slate-400;
}

.nav-search__item {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 0.75rem;
  border-radius: 0.625rem;
  padding: 0.5rem 0.625rem;
  text-align: left;
  transition: background-color 120ms ease;

  &:hover,
  &--active {
    background-color: $blue-50;
  }
}

.nav-search__thumb {
  height: 2.25rem;
  width: 2.25rem;
  flex-shrink: 0;
  border-radius: 0.5rem;
  border: 1px solid $slate-100;
  background-color: $white;
  object-fit: contain;
  padding: 0.125rem;
}

.nav-search__item-icon-wrap {
  display: flex;
  height: 2rem;
  width: 2rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  background-color: $blue-50;
  color: $primary-600;

  &--page {
    background-color: $slate-100;
    color: $slate-600;
  }
}

.nav-search__item-icon {
  height: 1rem;
  width: 1rem;
}

.nav-search__item-body {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}

.nav-search__item-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.8125rem;
  font-weight: 700;
  color: $slate-900;
}

.nav-search__item-sub {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
  color: $slate-500;
}

.nav-search__badge {
  flex-shrink: 0;
  border-radius: 9999px;
  background-color: $slate-100;
  padding: 0.15rem 0.5rem;
  font-size: 0.6875rem;
  font-weight: 600;
  color: $primary-600;
}

.nav-search__arrow {
  height: 0.875rem;
  width: 0.875rem;
  flex-shrink: 0;
  color: $slate-400;
}

.nav-search__empty {
  padding: 1.25rem 0.75rem;
  text-align: center;
  font-size: 0.8125rem;
  color: $slate-500;
}

.mobile-search {
  margin-bottom: 0.75rem;
}

.mobile-search__results {
  margin-top: 0.5rem;
  border-radius: 0.75rem;
  border: 1px solid $slate-200;
  background-color: $slate-50;
  padding: 0.375rem;
}

/* Products dropdown */
.navbar-main-navigation-bar__desktop-navigation-links__products-dropdown {
  position: relative;
}

.navbar-main-navigation-bar__desktop-navigation-links__products-dropdown-icon {
  height: 1rem;
  width: 1rem;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  .is-open & {
    transform: rotate(180deg);
  }
}

.navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-wrap {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 60;
  padding-top: 0.5rem;
}

.navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-menu {
  max-height: 75vh;
  width: 18.5rem;
  overflow-y: auto;
  border-radius: 0.875rem;
  border: 1px solid $slate-200;
  background-color: $white;
  padding: 0.5rem;
  box-shadow: 0 20px 35px -8px rgba($slate-900, 0.16), 0 8px 14px -6px rgba($slate-900, 0.08);
}

.navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-menu-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 0.5rem;
  margin-bottom: 0.25rem;
  padding: 0.55rem 0.75rem;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: $primary-600;
  background-color: rgba($primary-600, 0.07);
  transition: background-color 150ms ease, color 150ms ease;

  &:hover {
    background-color: $primary-600;
    color: $white;
  }
}

.navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-header-arrow {
  height: 0.875rem;
  width: 0.875rem;
  flex-shrink: 0;
}

.navbar-main-navigation-bar__desktop-navigation-links__products-dropdown__dropdown-menu-link {
  display: block;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 600;
  color: $slate-700;
  transition: background-color 120ms ease, color 120ms ease;
  &:hover {
    background-color: $blue-50;
    color: $primary-600;
  }
}

/* ---------- Mobile toggle ---------- */
.navbar-main-navigation-bar__mobile-menu-toggle {
  display: flex;
  align-items: center;
  @include lg {
    display: none;
  }
}

.navbar-main-navigation-bar__mobile-menu-toggle-btn {
  border-radius: 0.75rem;
  padding: 0.5rem;
  color: $slate-700;
  transition-property: color, background-color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  &:hover {
    background-color: $slate-100;
    color: $primary-600;
  }
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
}

.navbar-main-navigation-bar__mobile-menu-toggle-icon,
.navbar-main-navigation-bar__mobile-menu-toggle-icon-2 {
  height: 1.5rem;
  width: 1.5rem;
}

/* ---------- Mobile drawer ---------- */
.navbar-mobile-drawer-navigation-box {
  border-bottom-width: 1px;
  border-color: $slate-200;
  background-color: $white;
  padding-left: 1rem;
  padding-right: 1rem;
  padding-top: 0.5rem;
  padding-bottom: 1.5rem;
  box-shadow: 0 20px 25px -5px rgba($black, 0.1), 0 8px 10px -6px rgba($black, 0.1);
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.25rem;
    margin-bottom: 0px;
  }
  @include lg {
    display: none;
  }
}

.mobile-link {
  display: block;
  border-radius: 0.5rem;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: $slate-800;
  &:hover {
    background-color: $blue-50;
    color: $primary-600;
  }
}

.navbar-mobile-drawer-navigation-stack {
  display: flex;
  flex-direction: column;
  border-top-width: 1px;
  border-color: $slate-100;
  padding-top: 1rem;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-top: 0.75rem;
    margin-bottom: 0px;
  }
}

.navbar-mobile-drawer-navigation-link-10 {
  display: flex;
  align-items: center;
  border-radius: 0.5rem;
  background-color: $slate-50;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: $slate-700;
  & > :not([hidden]) ~ :not([hidden]) {
    margin-right: 0px;
    margin-left: 0.75rem;
  }
}

.navbar-mobile-drawer-navigation-icon {
  height: 1rem;
  width: 1rem;
  color: $primary-600;
}

.navbar-mobile-drawer-navigation-link-11 {
  width: 100%;
  border-radius: 0.75rem;
  background-color: $blue-600;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  text-align: center;
  font-weight: 600;
  color: $white;
  box-shadow: 0 1px 3px 0 rgba($black, 0.1), 0 1px 2px -1px rgba($black, 0.1);
}
</style>