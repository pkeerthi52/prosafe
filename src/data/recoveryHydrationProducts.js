// src/data/recoveryHydrationProducts.js
// Recovery & Hydration range (Hangover first, then Oral Rehydration).
// Sources: "HANGOVER" and "ORAL REHYDRATION" product documents.
// Images live in /public/products/recovery-hydration/

const RECOVERY = 'Recovery & Hydration'

function product(p) {
  return {
    category: RECOVERY,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const recoveryHydrationProducts = [
  // ================= HANGOVER =================
  product({
    id: 'superbiome',
    name: 'Superbiome',
    genericName: 'Bacillus clausii Recovery Sachets (1 Billion CFU)',
    tagline: 'Hangover Recovery – Gut Microbiome & Digestive Support',
    form: 'Sachets',
    badge: 'Hangover Recovery',
    image: '/products/recovery-hydration/superbiome.jpg',
    description:
      'Alcohol consumption can disrupt digestive wellness and the balance of the gut microbiome. SUPERBIOME delivers Bacillus clausii in convenient sachets to support gut microbiome balance, normal gastrointestinal function, and post-alcohol digestive recovery as part of a healthy lifestyle.',
    benefits: [
      'Helps ease headache, fatigue, dizziness and weakness',
      'Supports relief from nausea and stomach discomfort',
      'Helps manage thirst, dehydration and indigestion',
      'Supports mental clarity and restful recovery after alcohol consumption'
    ],
    ingredientsLabel: 'Each sachet contains',
    ingredients: ['Bacillus clausii – 1.0 billion CFU'],
    dosage: ['Adults & Children: 1–2 sachets daily']
  }),

  // ================= ORAL REHYDRATION =================
  product({
    id: 'gutlogic-eng-powder',
    name: 'Gutlogic – ENG Powder',
    genericName: 'Dextrose, Sucrose, Zinc & Vitamin C Oral Rehydration Energy Powder',
    tagline: 'Oral Rehydration – Energy & Hydration Support',
    form: 'Powder',
    badge: 'Oral Rehydration',
    image: '/products/recovery-hydration/gutlogic-eng-powder.jpg',
    description:
      'GUTLOGIC – ENG POWDER is formulated with dextrose, sucrose, zinc, and L-ascorbic acid (Vitamin C) to support rapid energy replenishment, hydration, and overall wellness. Dextrose and sucrose provide quick-acting carbohydrates during daily activities or physical exertion, while zinc and Vitamin C support immune function and protect cells from oxidative stress.',
    benefits: [
      'Energy replenishment: dextrose and sucrose provide carbohydrates for rapid energy',
      'Hydration & fluid loss support: helps replenish fluids lost through sweating and exertion',
      'Immune support: elemental zinc contributes to normal immune system function',
      'Antioxidant protection: Vitamin C helps protect cells from oxidative stress',
      'Physical activity & metabolic support for everyday energy and recovery',
      'Convenient, fast-dissolving powder formulation for daily use as directed'
    ],
    ingredientsLabel: 'Each 35 g serving contains',
    ingredients: [
      'Dextrose – 17.5 g · Sucrose – 14 g',
      'L-Ascorbic Acid (Vitamin C) – 50 mg',
      'Zinc Sulphate – 32.5 mg (Eq. to 7.5 mg elemental Zinc)'
    ],
    dosage: ['Adults: Take 2 tablespoons (35 g) daily']
  }),

  // ================= ORAL HEALTH =================
  product({
    id: 'pre-q',
    name: 'Pre Q',
    genericName: '5-Strain Oral Microbiome Synbiotic + FOS Sachets',
    tagline: 'Oral Health – Support Overall Microbial Balance',
    form: 'Sachets',
    badge: 'Oral Health',
    image: '/products/recovery-hydration/pre-q.jpg',
    description:
      'PRE Q is a synbiotic formulation combining five selected probiotic strains with prebiotic fructooligosaccharides (FOS) to support oral health and overall microbial balance. Designed to help maintain a balanced oral microbiota, support healthy gums and oral tissues, and contribute to everyday oral hygiene.',
    benefits: [
      'Helps maintain a healthy balance of oral microorganisms',
      'Supports healthy gums and oral tissues',
      'Contributes to overall oral hygiene',
      'Supports a healthy oral microbiome'
    ],
    ingredientsLabel: 'Each sachet contains',
    ingredients: [
      'Lactobacillus acidophilus – 0.4 billion CFU',
      'Lactobacillus rhamnosus – 0.4 billion CFU',
      'Bifidobacterium longum – 0.4 billion CFU',
      'Bifidobacterium bifidum – 0.25 billion CFU',
      'Saccharomyces boulardii – 0.05 billion CFU',
      'Fructooligosaccharides (FOS) – 100 mg'
    ],
    dosage: ['Adults & Children: 1–2 sachets daily']
  }),
  product({
    id: 'esbelac',
    name: 'Esbelac',
    genericName: '5-Strain Oral Hygiene Probiotic Sachets',
    tagline: 'Oral Health – Promote Oral Hygiene & Fresh Breath',
    form: 'Sachets',
    badge: 'Oral Hygiene',
    image: '/products/recovery-hydration/esbelac.jpg',
    description:
      'ESBELAC is a multi-strain probiotic formulation designed to support oral health by helping maintain a balanced oral microbiota. Its five complementary probiotic strains help support the natural balance of beneficial microorganisms in the mouth, promoting healthy teeth, gums, fresh breath, and overall oral hygiene alongside regular dental care.',
    benefits: [
      'Supports a healthy oral environment through strain-specific probiotic activity',
      'Promotes gum health as part of a regular oral hygiene routine',
      'Supports fresh breath by helping maintain a balanced oral microbial environment',
      'Contributes to overall oral hygiene alongside regular brushing and dental care',
      'Supports oral microbiota balance in the mouth'
    ],
    ingredientsLabel: 'Each sachet contains',
    ingredients: [
      'Lactobacillus acidophilus – 0.25 billion CFU',
      'Lactobacillus rhamnosus – 0.25 billion CFU',
      'Bifidobacterium longum – 0.25 billion CFU',
      'Bacillus coagulans – 0.25 billion CFU',
      'Saccharomyces boulardii – 0.25 billion CFU'
    ],
    dosage: ['Adults & Children: 1–2 sachets daily']
  })
]
