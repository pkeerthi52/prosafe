// src/data/renalProducts.js
// Renal Health range. Source: "RENAL HEALTH" product document.
// Images live in /public/products/renal/

const RENAL = 'Renal Health'

function product(p) {
  return {
    category: RENAL,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const renalProducts = [
  product({
    id: 'procap',
    name: 'Procap',
    genericName: '6-Strain Synbiotic + FOS Capsules',
    tagline: 'Kidney Health & Gut–Kidney Axis',
    form: 'Capsules',
    badge: 'Gut–Kidney Axis',
    image: '/products/renal/procap.jpg',
    description:
      'PROCAP is a specialised synbiotic formulation combining six carefully selected probiotic microorganisms — Bacillus clausii, Lactobacillus acidophilus, Lactobacillus rhamnosus, Bifidobacterium longum, Bifidobacterium lactis, and Saccharomyces boulardii — with prebiotic fructooligosaccharides (FOS) to support a balanced gut microbiome and the gut–kidney axis.',
    benefits: [
      'Supports a balanced gut microbiome',
      'Promotes digestive health and intestinal microbial balance',
      'May help modulate gut-derived metabolites associated with the gut–kidney axis',
      'Contributes to maintaining a healthy intestinal environment'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Bacillus clausii – 2.0 billion CFU',
      'Lactobacillus rhamnosus – 1.0 billion CFU',
      'Bifidobacterium longum – 1.0 billion CFU',
      'Lactobacillus acidophilus – 500 million CFU',
      'Bifidobacterium lactis – 275 million CFU',
      'Saccharomyces boulardii – 30 million CFU',
      'Fructooligosaccharides (FOS) – 100 mg'
    ],
    dosage: ['Adults: Take 1–2 capsules daily']
  }),
  product({
    id: 'combigut',
    name: 'Combigut',
    genericName: '45 Billion CFU 4-Strain Synbiotic + FOS Capsules',
    tagline: 'Gut Balance – Renal Wellness',
    form: 'Capsules',
    badge: '45 Billion CFU',
    image: '/products/renal/combigut.jpg',
    description:
      'COMBIGUT is a high-potency synbiotic combination of four probiotic strains and prebiotic fructooligosaccharides (FOS) designed to support gut microbiome balance and overall digestive wellness. Grounded in emerging research on the gut–kidney axis, maintaining a balanced intestinal microbiota helps influence microbial metabolites associated with renal health.',
    benefits: [
      'Renal wellness support via the gut–kidney axis',
      'Supports normal digestive function and intestinal well-being',
      'May help modulate gut-derived metabolites associated with kidney health',
      'Designed to support gut health as part of an overall approach to wellness'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Bifidobacterium bifidum – 15.0 billion CFU',
      'Streptococcus thermophilus – 15.0 billion CFU',
      'Lactobacillus acidophilus – 7.5 billion CFU',
      'Lactobacillus coagulans – 7.5 billion CFU',
      'Fructooligosaccharides (FOS) – 100 mg'
    ],
    dosage: ['Adults: Take 1–2 capsules daily']
  }),
  product({
    id: 'megapro',
    name: 'Megapro',
    genericName: '45 Billion CFU Triple-Strain Synbiotic + FOS Capsules',
    tagline: 'Gut Balance – Renal Wellness',
    form: 'Capsules',
    badge: '45 Billion CFU',
    image: '/products/renal/megapro.jpg',
    description:
      'MEGAPRO is a specially formulated high-potency probiotic and prebiotic combination designed to support gut microbiome balance and digestive wellness. Based on the emerging understanding of the gut–kidney axis, it combines Streptococcus thermophilus, Bifidobacterium longum, and Lactobacillus acidophilus with prebiotic FOS.',
    benefits: [
      'Supports intestinal barrier integrity',
      'May help modulate gut-derived metabolites associated with the gut–kidney axis',
      'Supports a healthy intestinal environment and microbial activity',
      'Designed to support gut health as part of an overall approach to wellness'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Streptococcus thermophilus – 15.0 billion CFU',
      'Bifidobacterium longum – 15.0 billion CFU',
      'Lactobacillus acidophilus – 15.0 billion CFU',
      'Fructooligosaccharides (FOS) – 100 mg'
    ],
    dosage: ['Adults: Take 1–2 capsules daily']
  }),
  product({
    id: 'delpromax',
    name: 'Delpromax',
    genericName: '45 Billion CFU 4-Strain Renal Wellness Capsules',
    tagline: 'Supporting Renal Wellness',
    form: 'Capsules',
    badge: '45 Billion CFU',
    image: '/products/renal/delpromax.jpg',
    description:
      'DELPROMAX is a high-potency 45 Billion CFU probiotic formulation combining Streptococcus thermophilus, Bifidobacterium longum, Lactobacillus acidophilus, and Bacillus coagulans to support renal wellness, intestinal barrier integrity, and balanced gut-derived metabolic processes.',
    benefits: [
      'Helps maintain the integrity of the intestinal barrier',
      'Supports a balanced gut microbiome and gut-derived metabolic processes',
      'Promotes digestive wellness as part of an overall health approach',
      'Helps maintain a healthy intestinal environment and beneficial microbial balance'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Bacillus coagulans – 15.0 billion CFU',
      'Streptococcus thermophilus – 10.0 billion CFU',
      'Bifidobacterium longum – 10.0 billion CFU',
      'Lactobacillus acidophilus – 10.0 billion CFU'
    ],
    dosage: ['Adults: Take 1–2 capsules daily']
  })
]
