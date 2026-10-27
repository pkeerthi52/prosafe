# Prosafe Biologicals - Modern Vue 3 Web Application

A modern, responsive, and performance-optimized Single-Page Application (SPA) for **Prosafe Biologicals LLP** ([https://www.prosafebiologicals.com/](https://www.prosafebiologicals.com/)), a leading manufacturer and exporter of Probiotics based in Telangana, India.

---

## 🚀 Tech Stack

- **Framework**: [Vue 3](https://vuejs.org/) (Composition API with `<script setup>`)
- **Build Tool**: [Vite 5](https://vitejs.dev/)
- **Routing**: [Vue Router 4](https://router.vuejs.org/) (with smooth scroll behavior & SEO-friendly URLs)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons**: [Lucide Vue Next](https://lucide.dev/)
- **Typography**: Google Fonts (Plus Jakarta Sans & Inter)

---

## 📁 Pages & Features Included

1. **Home (`/`)**:
   - Hero banner with key metrics & value propositions.
   - Company background & Dr. Anil Babu Korrapati (Chairman & Founder) introduction.
   - Core divisions overview (Human Health Drugs, Nutraceuticals, Animal Health, Agro-Biotechnology).
   - Featured formulations grid with direct pack detail links.
   - Advanced BFS (Blow-Fill-Seal) aseptic facility showcase.
   - Global client trust banner with partner logos.
   - Call-to-action consultation banner.

2. **About Us (`/about`)**:
   - Company heritage & milestones since 2016.
   - Chairman's message & profile (former scientist at Indian Immunologicals, ICGEB, Virchow Biotech).
   - Corporate Vision, Mission & Values.
   - 4-step manufacturing methodology from scheduling to QC release.

3. **Facilities (`/facilities`)**:
   - Interactive tabbed overview of Quality Control (QC), Quality Assurance (QA), Manufacturing Plant (BFS), and Research & Development (R&D).
   - Real plant & laboratory photos.
   - One-click PDF product brochure download.

4. **Services (`/services`)**:
   - Contract / Third Party Manufacturing.
   - Private Labelling & OEM Services.
   - Customized Blends & Strain Formulation.
   - Global Export & Regulatory Support (CTD / ACTD dossiers for 10+ nations).

5. **Products Catalogue (`/products`)**:
   - Filter by categories: All, Drugs, Nutraceuticals, Animal Health, Agriculture.
   - Instant live search by generic name, brand name, or clinical indication.
   - Pack shots and quick specification summaries.

6. **Product Detail View (`/products/:id`)**:
   - Complete technical specifications (form, strain count, volume, shelf stability).
   - Clinical and functional indications.
   - Directions for administration and reconstitution.
   - Contextual related formulations.

7. **Equipment Gallery (`/gallery`)**:
   - 16 high-resolution equipment & facility visuals (Bioreactors, BFS Machinery, Biosafety Cabinets, Spray Dryers, Centrifuges, BOD Incubators, Stability Chambers, Autoclaves).
   - Category filtering & interactive lightbox modal preview.

8. **Careers (`/careers`)**:
   - Work culture & career benefits.
   - Departmental job opportunities (QA, QC, BFS Operations, R&D, Regulatory, Marketing).
   - Direct application email links.

9. **F.A.Q (`/faq`)**:
   - Searchable, category-tagged accordion with clear scientific answers on Bacillus clausii, probiotics viability, and BFS packaging.

10. **Contact (`/contact`)**:
    - Corporate office & plant location details (Mallepalle, Kondapur, Sangareddy Dist., Telangana).
    - Interactive quote request form with validation.
    - Direct phone & email quick links.

---

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Production Build
```bash
npm run build
```
The compiled, minified production assets will be generated in the `dist/` directory.

### 4. Deploying to Hosting / Server
- **To your existing server (via FileZilla)**: Upload the contents of the `dist/` directory to your web server's `public_html` or root directory.
- **To modern static hosting**: Connect this repository to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or [Cloudflare Pages] for zero-config automated deployment.

