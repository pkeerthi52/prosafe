// src/data/metabolicProducts.js
// Metabolic & Weight Management range (Diabetes + Obesity).
// Sources: "DIABETES" and "OBESITY" product documents.
// Images live in /public/products/metabolic/

const METABOLIC = 'Metabolic & Weight Management'

function product(p) {
  return {
    category: METABOLIC,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const metabolicProducts = [
  // ================= DIABETES =================
  product({
    id: 'prodia',
    name: 'Prodia',
    genericName: '6-Strain Synbiotic + FOS Capsules (12 Billion CFU)',
    tagline: 'Diabetes & Metabolic Health',
    form: 'Capsules',
    badge: 'Diabetes Support',
    image: '/products/metabolic/prodia.jpg',
    description:
      'PRODIA is a synbiotic combination of six carefully selected probiotic strains and prebiotic fructooligosaccharides (FOS) designed to support a balanced gut microbiome and metabolic wellness. Emerging research suggests the gut microbiome influences glucose metabolism, insulin sensitivity, and inflammatory balance. Intended to complement a balanced diet, healthy lifestyle, and prescribed diabetes care.',
    benefits: [
      'Supports diabetes management as a complementary adjunct to standard care',
      'Supports gut microbiome balance and microbial diversity',
      'Promotes digestive health and well-being',
      'Supports a healthy inflammatory balance'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Lactobacillus salivarius – 2.0 billion CFU',
      'Lactobacillus casei – 2.0 billion CFU',
      'Lactobacillus plantarum – 2.0 billion CFU',
      'Lactobacillus acidophilus – 2.0 billion CFU',
      'Bifidobacterium breve – 2.0 billion CFU',
      'Bacillus coagulans – 2.0 billion CFU',
      'Fructooligosaccharides (FOS) – 100 mg'
    ],
    dosage: ['Adults: Take 1–2 capsules daily']
  }),

  // ================= OBESITY =================
  product({
    id: 'weight-loss',
    name: 'Weight Loss',
    genericName: '7-Strain High-BSH Probiotic Capsules (6.6 Billion CFU)',
    tagline: 'Probiotics for Obesity & Weight Management',
    form: 'Capsules',
    badge: 'Weight Management',
    image: '/products/metabolic/weight-loss.jpg',
    description:
      'WEIGHT LOSS CAPSULES is a carefully formulated 7-strain probiotic combination selected for high in-vitro bile salt hydrolase (BSH) activity. BSH plays a role in bile salt deconjugation, which may influence cholesterol metabolism, bile acid recycling, and lipid absorption. Designed to complement a balanced diet and regular physical activity as part of a weight management program.',
    benefits: [
      'Supports safe and effective weight management',
      'Helps reduce body mass index (BMI)',
      'Helps lower waist-to-hip ratio',
      'Promotes digestive health',
      'Supports metabolic health',
      'Supports healthy lipid metabolism'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Lactobacillus plantarum – 2.0 billion CFU',
      'Lactobacillus acidophilus – 1.0 billion CFU',
      'Lactobacillus rhamnosus – 1.0 billion CFU',
      'Lactobacillus reuteri – 1.0 billion CFU',
      'Bacillus coagulans – 1.0 billion CFU',
      'Saccharomyces boulardii – 0.3 billion CFU',
      'Bifidobacterium bifidum – 0.3 billion CFU'
    ],
    dosage: ['Adults: 1–2 capsules daily']
  })
]
