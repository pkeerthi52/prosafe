// src/data/productCategories.js
// The 10 product categories shown on the Products page (in this order).
//
// HOW TO ADD A PRODUCT TO A CATEGORY
// In src/data/products.js set the product's `category` to one of the `key`
// values below, e.g.  category: 'Renal Health'
// To also list it under other categories, add:
//   categories: ['Immunity & General Wellness', 'Recovery & Hydration']

export const productCategories = [
  {
    key: 'Gut & Digestive Health',
    slug: 'gut-digestive-health',
    label: 'Gut & Digestive Health',
    tags: ['Gut Health', 'Oral Rehydration'],
    image: '/categories/gut-digestive.jpg',
    fallback: 'from-teal-700 to-emerald-500',
    description:
      'Clinically studied probiotics that restore gut flora, relieve diarrhoea, bloating and indigestion, and aid recovery after antibiotics.'
  },
  {
    key: 'Immunity & General Wellness',
    slug: 'immunity-wellness',
    label: 'Immunity & General Wellness',
    tags: ['Immunity', 'Wellness'],
    image: '/categories/immunity-wellness.jpg',
    fallback: 'from-amber-600 to-yellow-400',
    description:
      'Daily probiotic and nutraceutical support for natural immune defence and everyday vitality.'
  },
  {
    key: "Women's & Children's Health",
    slug: 'women-children-health',
    label: "Women's & Children's Health",
    tags: ["Women's Health", 'Children'],
    image: '/categories/women-children.jpg',
    fallback: 'from-pink-600 to-rose-400',
    description:
      'Gentle, age-appropriate formulations for women, infants and growing children.'
  },
  {
    key: 'Cardiovascular Health',
    slug: 'cardiovascular-health',
    label: 'Cardiovascular Health',
    tags: ['Cardiovascular'],
    image: '/categories/cardiovascular.jpg',
    fallback: 'from-red-700 to-rose-500',
    description:
      'Probiotic and nutritional support for healthy cholesterol levels and heart function.'
  },
  {
    key: 'Bone & Joint Health',
    slug: 'bone-joint-health',
    label: 'Bone & Joint Health',
    tags: ['Bone'],
    image: '/categories/bone-joint.jpg',
    fallback: 'from-slate-600 to-sky-500',
    description:
      'Formulations that support calcium absorption, bone density and joint mobility.'
  },
  {
    key: 'Metabolic & Weight Management',
    slug: 'metabolic-weight-management',
    label: 'Metabolic & Weight Management',
    tags: ['Diabetes', 'Obesity'],
    image: '/categories/metabolic-weight.jpg',
    fallback: 'from-lime-700 to-green-500',
    description:
      'Targeted strains that support healthy blood sugar, metabolism and weight management.'
  },
  {
    key: 'Brain & Cognitive Health',
    slug: 'brain-cognitive-health',
    label: 'Brain & Cognitive Health',
    tags: ['Cognitive'],
    image: '/categories/brain-cognitive.jpg',
    fallback: 'from-indigo-700 to-violet-500',
    description:
      'Gut–brain axis support for focus, memory, mood and stress balance.'
  },
  {
    key: 'Sports Nutrition & Performance',
    slug: 'sports-nutrition',
    label: 'Sports Nutrition & Performance',
    tags: ['Sports'],
    image: '/categories/sports-nutrition.jpg',
    fallback: 'from-orange-600 to-amber-500',
    description:
      'Probiotic nutrition for endurance, nutrient absorption and faster recovery in active lifestyles.'
  },
  {
    key: 'Renal Health',
    slug: 'renal-health',
    label: 'Renal Health',
    tags: ['Renal'],
    image: '/categories/renal-health.jpg',
    fallback: 'from-cyan-700 to-blue-500',
    description:
      'Specialised probiotics that help metabolise nitrogenous waste and support kidney health.'
  },
  {
    key: 'Recovery & Hydration',
    slug: 'recovery-hydration',
    label: 'Oral Health, Hydration & Recovery',
    tags: ['Oral Health', 'Oral Hydration', 'Hangover'],
    image: '/categories/recovery-hydration.jpg',
    fallback: 'from-sky-600 to-cyan-400',
    description:
      'Oral microbiome probiotics, oral rehydration energy powders, and hangover recovery formulations to restore balance fast.'
  }
]

/** Find a category by its key, slug or label (case-insensitive). */
export function findCategory(value) {
  if (!value) return null
  const v = String(value).toLowerCase()
  return (
    productCategories.find(
      (c) => c.key.toLowerCase() === v || c.slug === v || c.label.toLowerCase() === v
    ) || null
  )
}

/** True when a product should be listed under the given category. */
export function productInCategory(product, category) {
  return (
    product.category === category.key ||
    (Array.isArray(product.categories) && product.categories.includes(category.key))
  )
}
