// src/data/cognitiveProducts.js
// Brain & Cognitive Health range. Source: "COGNITIVE" product document.
// Images live in /public/products/cognitive/

const COGNITIVE = 'Brain & Cognitive Health'

function product(p) {
  return {
    category: COGNITIVE,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const cognitiveProducts = [
  product({
    id: 'procogni',
    name: 'Procogni',
    genericName: '6-Strain Psychobiotic + L-Glutamine Capsules (7 Billion CFU)',
    tagline: 'Cognitive Health – The Gut–Brain Connection',
    form: 'Capsules',
    badge: 'Psychobiotic',
    image: '/products/cognitive/procogni.jpg',
    description:
      'The probiotic strains in PROCOGNI are carefully selected for their potential to produce gamma-aminobutyric acid (GABA), an important neurotransmitter involved in regulating neuronal activity and promoting relaxation. Combined with L-glutamine, an amino acid involved in neurotransmitter metabolism, PROCOGNI is designed to support the microbiome–gut–brain axis, stress balance, and overall cognitive wellness.',
    benefits: [
      'Helps reduce stress, anxiety, and low mood',
      'Enhances mental focus and cognitive performance',
      'Supports health and microbial balance in the gut',
      'Supports normal digestive function and intestinal well-being'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Bacillus clausii – 2.0 billion CFU',
      'Lactobacillus rhamnosus – 1.0 billion CFU',
      'Lactobacillus plantarum – 1.0 billion CFU',
      'Bifidobacterium lactis – 1.0 billion CFU',
      'Bifidobacterium longum – 1.0 billion CFU',
      'Bifidobacterium breve – 1.0 billion CFU',
      'L-Glutamine – 250 mg'
    ],
    dosage: ['Adults: 1–2 capsules daily']
  })
]
