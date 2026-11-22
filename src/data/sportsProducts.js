// src/data/sportsProducts.js
// Sports Nutrition & Performance range. Source: "SPORTS" product document.
// Images live in /public/products/sports/

const SPORTS = 'Sports Nutrition & Performance'

function product(p) {
  return {
    category: SPORTS,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const sportsProducts = [
  product({
    id: 'gutlogic-sf',
    name: 'Gutlogic – SF',
    genericName: 'Protein, Electrolytes, Vitamins, Minerals & Probiotic Sports Formula',
    tagline: 'Strong Gut. Smart Nutrition. Game On.',
    form: 'Powder',
    badge: 'Sports Nutrition',
    image: '/products/sports/gutlogic-sf.jpg',
    description:
      'GUTLOGIC-SF is a comprehensive sports nutrition and probiotic formulation enriched with protein, healthy fats, essential vitamins, minerals, electrolytes, and selected probiotic microorganisms. Designed to support muscle maintenance, energy metabolism, oxygen transport, and intestinal microbial balance as part of an active lifestyle.',
    benefits: [
      'Cramp-Free Movement: electrolytes lock in hydration and support smooth muscle function',
      'Max Oxygen & Flow: Iron and Vitamin B12 support healthy red blood cells and oxygen delivery',
      'Strong Defences: antioxidants fight oxidative stress and keep immune defences resilient',
      'Gut Balance: multi-strain probiotics support intestinal microbial balance and nutrient absorption'
    ],
    ingredientsLabel: 'Each 5 g contains',
    ingredients: [
      'Protein – 1.03 g · Fat – 0.80 g',
      'Vitamins B1 (0.15 mg), B2 (0.15 mg), B6 (0.05 mg), B12 (0.125 mcg), Vitamin C (1.5 mg), Calcium Pantothenate (5 mg)',
      'Potassium (40 mg), Phosphorus (20 mg), Sodium (12 mg), Magnesium (0.1 mg)',
      'Iron (0.4 mg), Manganese (25 mcg), Copper (15 mcg), Chromium (1 mcg), Selenium (1 mcg)'
    ],
    dosage: ['Adults: Take 5 g per day']
  })
]
