// src/data/immunityProducts.js
// Immunity & General Wellness range. Source: "IMMUNITY" product document.
// Images live in /public/products/immunity/
//
// Fields used by the category page:  tagline, description, benefits,
//   ingredientsLabel, ingredients, dosage
// Fields used by the product-detail page / cards: summary, specs, indications, directions

const IMMUNITY = 'Immunity & General Wellness'

function product(p) {
  return {
    category: IMMUNITY,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const immunityProducts = [
  product({
    id: 'prolact',
    name: 'Prolact',
    genericName: '6-Strain Multi-Probiotic Capsules',
    tagline: 'Probiotics for Immune Health',
    form: 'Capsules',
    badge: 'Multi-Strain',
    image: '/products/immunity/prolact.jpg',
    description:
      'Combining the benefits of carefully selected probiotic strains, including Bacillus coagulans, Lactobacillus acidophilus, Lactobacillus rhamnosus, Bifidobacterium bifidum, Bifidobacterium lactis, and Saccharomyces boulardii, PROLACT is designed to support gut microbiota balance, digestive health, and immune function. These probiotic microorganisms have been studied for their roles in maintaining intestinal health, supporting the gut barrier, and modulating immune responses. Selected strains, including Saccharomyces boulardii, have also been investigated for their potential anti-inflammatory and immunomodulatory properties.',
    benefits: [
      'Enhances immunity',
      'Acts as a powerful antioxidant, helping fight cell-damaging free radicals to maintain overall health',
      'Helps in the growth, development and repair of all body tissues',
      'Enhances absorption of iron'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Lactobacillus acidophilus – 2.0 billion CFU',
      'Bacillus coagulans – 1.0 billion CFU',
      'Bifidobacterium bifidum – 1.0 billion CFU',
      'Lactobacillus rhamnosus – 500 million CFU',
      'Bifidobacterium lactis – 275 million CFU',
      'Saccharomyces boulardii – 30 million CFU'
    ],
    dosage: ['Adults: 2–3 capsules per day']
  }),
  product({
    id: 'rhamnocap',
    name: 'Rhamnocap',
    genericName: 'Lactobacillus rhamnosus Capsules (6 Billion CFU)',
    tagline: 'Anti-Inflammatory & Immunity',
    form: 'Capsules',
    badge: 'Anti-Inflammatory',
    image: '/products/immunity/rhamnocap.jpg',
    description:
      "RHAMNOCAP harnesses the benefits of our flagship proprietary strain, Lactobacillus rhamnosus, to support gut health and overall well-being. This probiotic formulation is designed to help maintain a balanced gut microbiota and support the body's natural inflammatory response, contributing to digestive health and wellness.",
    benefits: [
      'Helps prevent inflammation and its associated conditions',
      'Promotes wound healing',
      'Enhances immunity',
      'Improves digestive health',
      'Supports gut health during antibiotic use',
      'Helps maintain intestinal barrier function'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: ['Lactobacillus rhamnosus – 6.0 billion CFU'],
    dosage: ['Adults: 1–2 capsules daily']
  }),
  product({
    id: 'terisol-d',
    name: 'Terisol – D',
    genericName: 'Lactobacillus reuteri + Vitamin D Oil Drops',
    tagline: 'Probiotics for Bone and Immune Health',
    form: 'Oil Drops',
    badge: 'Bone & Immune',
    image: '/products/immunity/terisol-d.jpg',
    description:
      'TERISOL-D Oil Drops combine our carefully selected proprietary probiotic strain, Limosilactobacillus reuteri (formerly Lactobacillus reuteri), with Vitamin D to support digestive health and immune function, while contributing to the maintenance of healthy bones and teeth. Its convenient liquid oil-drop formulation allows for easy administration, particularly for infants and children when appropriate, offering a practical alternative for those who have difficulty swallowing pills.',
    benefits: [
      'Helps build strong immunity',
      'Helps build muscle strength',
      'Promotes bone health',
      'Helps prevent osteoporosis',
      'Supports overall well-being'
    ],
    ingredientsLabel: 'Each dose of 5 drops contains',
    ingredients: ['Lactobacillus reuteri – 100 million CFU', 'Vitamin D – 400 IU'],
    dosage: [
      'Children (5–10 yrs): 5 drops once daily',
      'Children above 10 yrs: 5 drops twice daily'
    ]
  }),
  product({
    id: 'nano-zin-c',
    name: 'Nano Zin C',
    genericName: 'Vitamin C, Zinc & Lycopene Chewable Tablets',
    tagline: 'Probiotics for Immune Health',
    form: 'Chewable Tablets',
    badge: 'Vitamin C & Zinc',
    image: '/products/immunity/nano-zin-c.jpg',
    description:
      "NANO ZIN C is a carefully formulated combination of Ascorbic Acid, Sodium L-Ascorbate, Zinc Sulphate Monohydrate, and Lycopene, designed to support immune function and overall wellness. Its combination of Vitamin C, zinc, and antioxidant properties helps protect cells from oxidative stress and supports the body's natural defence mechanisms.",
    benefits: [
      'Excellent source of vitamins and minerals',
      'Aids in digestion',
      'Supports immunity',
      'Replenishes good gut bacteria'
    ],
    ingredientsLabel: 'Each chewable tablet contains',
    ingredients: [
      'Ascorbic Acid – 39 mg',
      'Sodium L-Ascorbate – 450 mcg',
      'Zinc Sulphate Monohydrate – 5 mcg',
      'Lycopene 6% – 1 mcg'
    ],
    dosage: [
      'Children above 5 years: 1–2 chewable tablets daily',
      'Adults: 2–3 chewable tablets daily'
    ]
  }),
  product({
    id: 'gut-world-c',
    name: 'Gut World-C',
    genericName: 'Lactobacillus reuteri + Vitamin C, Zinc & Lycopene Chewable Tablets',
    tagline: 'Probiotics for Immune Health',
    form: 'Chewable Tablets',
    badge: 'Probiotic + Vitamin C',
    image: '/products/immunity/gut-world-c.jpg',
    description:
      "GUT WORLD-C combines the probiotic strain Lactobacillus reuteri with Ascorbic Acid, Sodium L-Ascorbate, Zinc Sulphate, and Lycopene in a convenient chewable tablet. Designed to support immune function, replenish beneficial gut bacteria, and protect cells from oxidative stress, it helps support the body's natural defence mechanisms and overall wellness.",
    benefits: [
      'Excellent source of vitamins',
      'Aids in digestion',
      'Supports immunity',
      'Replenishes good gut bacteria'
    ],
    ingredientsLabel: 'Each chewable tablet contains',
    ingredients: [
      'Lactobacillus reuteri – 200 million CFU',
      'Zinc Sulphate – 5 mg',
      'Ascorbic Acid – 39 mg',
      'Sodium L-Ascorbate – 450 mcg',
      'Lycopene 6% – 1 mcg'
    ],
    dosage: [
      'Children above 5 years: 1–2 chewable tablets daily',
      'Adults: 2–3 chewable tablets daily'
    ]
  }),

  // ================= GENERAL WELLNESS (06–11) =================
  product({
    id: 'florabaci',
    name: 'Florabaci',
    genericName: 'Bacillus coagulans Probiotic Sachets (2 Billion CFU)',
    tagline: 'General Wellness – Supporting Gut Health & Overall Well-Being',
    form: 'Sachets',
    badge: 'Daily Wellness',
    image: '/products/immunity/florabaci.jpg',
    description:
      'Wellness begins with a healthy gut. FLORABACI delivers Bacillus coagulans in a convenient daily sachet to help maintain a balanced intestinal microbiota, support normal digestive function, and contribute to normal immune system function and overall well-being.',
    benefits: [
      'Helps maintain a balanced gut microbiota',
      'Supports normal digestive function',
      'Promotes intestinal health and gastrointestinal well-being',
      'Supports normal immune system function',
      'Contributes to overall health and wellness'
    ],
    ingredientsLabel: 'Each sachet contains',
    ingredients: ['Bacillus coagulans – 2.0 billion CFU'],
    dosage: ['Children: Take 1 sachet per day']
  }),
  product({
    id: 'combiflora-with-zinc',
    name: 'Combiflora with Zinc',
    genericName: 'Multi-Strain Synbiotic + Elemental Zinc Sachets',
    tagline: 'General Wellness – Digestive & Immune Support with Zinc',
    form: 'Sachets',
    badge: 'With Zinc',
    image: '/products/immunity/combiflora-with-zinc.jpg',
    description:
      'A healthy gut plays an important role in digestion, nutrient absorption, and normal immune system function. COMBIFLORA WITH ZINC combines five complementary probiotic strains with prebiotic fructooligosaccharides (FOS) and elemental zinc to support intestinal microbiota balance, macronutrient metabolism, and everyday wellness.',
    benefits: [
      'Gut microbiome balance: helps maintain a balanced intestinal microbiota',
      'Digestive health: supports normal gastrointestinal function',
      'Immune support: zinc contributes to normal immune system function',
      'Nutritional support: zinc contributes to normal macronutrient metabolism and protein synthesis',
      'Overall wellness: supports general health as part of a balanced lifestyle'
    ],
    ingredientsLabel: 'Each sachet contains',
    ingredients: [
      'Lactic Acid Bacillus sporogenes – 1.0 billion CFU',
      'Lactobacillus acidophilus – 0.75 billion CFU',
      'Bifidobacterium longum – 0.75 billion CFU',
      'Lactobacillus rhamnosus – 0.25 billion CFU',
      'Saccharomyces boulardii – 0.25 billion CFU',
      'Fructooligosaccharides (FOS) – 100 mg',
      'Elemental Zinc – 10 mg'
    ],
    dosage: ['Children: Take 1 sachet per day']
  }),
  product({
    id: 'mvit-pro',
    name: 'Mvit Pro',
    genericName: 'Multivitamin, Mineral, L-Lysine & Bacillus subtilis Oral Suspension',
    tagline: 'General Wellness – Complete Nutritional Support for Daily Wellness',
    form: 'Oral Suspension',
    badge: 'Multivitamin + Probiotic',
    image: '/products/immunity/mvit-pro.jpg',
    description:
      'MVIT PRO is a synergistic multivitamin, mineral, amino acid, and probiotic formulation designed to support overall daily wellness. Combining Vitamins A, D, E, and B-complex with L-Lysine, Copper, Iodine, Zinc, Selenium, and Bacillus subtilis, it supports immunity, energy metabolism, nutritional balance, and digestive well-being.',
    benefits: [
      'Supports immune health with Vitamins A, D, B6, B12, Zinc and Selenium',
      'Supports normal energy-yielding metabolism with B-complex vitamins',
      'Supports normal vision and maintenance of healthy skin (Vitamins A & B2)',
      'L-Lysine and essential micronutrients help bridge nutritional gaps',
      'Bacillus subtilis supports gut health and intestinal microbial balance',
      'Promotes overall physiological wellness and daily vitality'
    ],
    ingredientsLabel: 'Each 5 mL contains',
    ingredients: [
      'Bacillus subtilis – 2.0 billion CFU · L-Lysine – 5 mg',
      'Vitamin A (600 mcg), Vitamin D (400 IU), Vitamin E (10 mg)',
      'Vitamins B1 (1.7 mg), B2 (0.75 mg), B6 (0.5 mg), B12 (0.5 mg), Niacin (21 mg), Pantothenic Acid (5 mg)',
      'Zinc (12 mg), Copper (1.7 mg), Iodine (150 mcg), Selenium (40 mcg)'
    ],
    dosage: ['Adults & Children: 5 mL twice daily']
  }),
  product({
    id: 'mvit-pro-2',
    name: 'Mvit Pro 2',
    genericName: 'Multivitamin, Mineral, L-Lysine & Dual-Spore Probiotic Oral Suspension',
    tagline: 'General Wellness – Complete Nutritional Support with Dual Probiotics',
    form: 'Oral Suspension',
    badge: 'Dual Probiotic',
    image: '/products/immunity/mvit-pro-2.jpg',
    description:
      'MVIT PRO 2 is a comprehensive formulation combining essential vitamins, minerals, L-Lysine, and dual spore-forming probiotics (Bacillus subtilis and Bacillus clausii) to support overall wellness. Enriched with Vitamins A, D, E, B-complex, Zinc, Copper, Iodine, and Selenium, it supports normal immune function, energy metabolism, nutritional balance, and digestive health.',
    benefits: [
      'Supports immune health with Vitamins A, D, B6, B12, Zinc and Selenium',
      'Supports normal energy-yielding metabolism with B-complex vitamins',
      'Supports normal vision and maintenance of healthy skin (Vitamins A & B2)',
      'L-Lysine and essential micronutrients help meet daily nutritional needs',
      'Dual probiotics (Bacillus subtilis & Bacillus clausii) support intestinal microbial balance',
      'Promotes everyday vitality and overall physiological wellness'
    ],
    ingredientsLabel: 'Each 5 mL contains',
    ingredients: [
      'Bacillus subtilis – 2.0 billion CFU · Bacillus clausii – 1.0 billion CFU · L-Lysine – 5 mg',
      'Vitamin A (600 mcg), Vitamin D (400 IU), Vitamin E (10 mg)',
      'Vitamins B1 (1.7 mg), B2 (0.75 mg), B6 (0.5 mg), B12 (0.5 mg), Niacin (21 mg), Pantothenic Acid (5 mg)',
      'Zinc (12 mg), Copper (1.7 mg), Iodine (150 mcg), Selenium (40 mcg)'
    ],
    dosage: ['Adults & Children: 5 mL twice daily']
  }),
  product({
    id: 'thedigi-soft',
    name: 'Thedigi Soft',
    genericName: 'Bacillus coagulans, Digestive Enzymes & Herbal Oils Suspension',
    tagline: 'General Wellness – Digestive Enzymes & Gas Relief',
    form: 'Oral Suspension',
    badge: 'Digestive Enzymes',
    image: '/products/immunity/thedigi-soft.jpg',
    description:
      'THEDIGI SOFT combines Bacillus coagulans with digestive enzymes — alpha-amylase, papain, and lactase — alongside dill oil and fennel oil. This complementary formulation supports breakdown of starches, proteins, and lactose, promotes intestinal microbial balance, and helps relieve occasional gas, bloating, and digestive discomfort.',
    benefits: [
      'Helps digest starches, proteins, and lactose',
      'Supports digestive health and intestinal microbial balance',
      'Helps relieve occasional gas, bloating, and digestive discomfort',
      'Supports normal gastrointestinal function and digestive comfort'
    ],
    ingredientsLabel: 'Each 5 mL contains',
    ingredients: [
      'Bacillus coagulans – 500 million CFU',
      'Alpha Amylase – 20 mg · Papain – 10 mg · Lactase – 6 mg',
      'Dill Oil – 2 mg · Fennel Oil – 0.007 mL'
    ],
    dosage: ['Children: 5 mL twice daily']
  }),
  product({
    id: 'gut-logic-lite',
    name: 'Gut Logic Lite',
    genericName: 'Lactobacillus acidophilus, Electrolytes, Vitamin C & Zinc Powder',
    tagline: 'General Wellness – Nourish Your Gut, Elevate Your Wellness',
    form: 'Powder',
    badge: 'Gut & Electrolytes',
    image: '/products/immunity/gut-logic-lite.jpg',
    description:
      "GUT LOGIC LITE combines Lactobacillus acidophilus (3 Billion CFU) with balanced electrolytes, Vitamin C, and Zinc to support digestive health, intestinal microbial balance, and overall gastrointestinal well-being. Designed to complement the body's natural digestive processes and support nutrient absorption and daily hydration.",
    benefits: [
      'Supports normal digestive function and nutrient absorption',
      'Helps maintain a balanced gut microbiota',
      'Supports digestive comfort and intestinal health',
      'Replenishes essential electrolytes, Vitamin C, and Zinc for daily wellness'
    ],
    ingredientsLabel: 'Each 15 g contains',
    ingredients: [
      'Lactobacillus acidophilus – 3.0 billion CFU',
      'L-Ascorbic Acid – 0.0497 g · Zinc Sulphate – 32.5 mg',
      'Sodium Citrate (0.264 g), Sodium Chloride (0.168 g), Potassium Chloride (0.135 g)',
      'Sodium Phosphate Monobasic (0.111 g), Magnesium Sulphate (0.09 g), Calcium Lactate (0.078 g)'
    ],
    dosage: ['Adults: One teaspoon full (approx. 15 g) twice daily']
  })
]
