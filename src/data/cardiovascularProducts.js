// src/data/cardiovascularProducts.js
// Cardiovascular Health range. Source: "CARDIOVASCULAR" product document.
// Images live in /public/products/cardiovascular/

const CARDIO = 'Cardiovascular Health'

function product(p) {
  return {
    category: CARDIO,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const cardiovascularProducts = [
  product({
    id: 'procolac',
    name: 'Procolac',
    genericName: 'Lactobacillus salivarius Capsules (2 Billion CFU)',
    tagline: 'Probiotics for Heart Health',
    form: 'Capsules',
    badge: 'Heart Health',
    image: '/products/cardiovascular/procolac.jpg',
    description:
      'Certain probiotic strains produce an enzyme called bile salt hydrolase (BSH), which modifies bile salts and may influence cholesterol metabolism and absorption. PROCOLAC contains Lactobacillus salivarius, a beneficial probiotic species studied for its role in supporting healthy cholesterol levels, maintaining a healthy LDL and HDL lipid profile, and promoting overall gut and heart health.',
    benefits: [
      'Promotes heart health',
      'Helps reduce LDL ("bad") cholesterol levels',
      'Helps improve HDL ("good") cholesterol levels',
      'Helps reduce total cholesterol and triglyceride levels'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: ['Lactobacillus salivarius – 2.0 billion CFU'],
    dosage: ['Adults: 1–2 capsules daily']
  })
]
