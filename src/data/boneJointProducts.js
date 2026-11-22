// src/data/boneJointProducts.js
// Bone & Joint Health range. Source: "BONE" product document.
// Images live in /public/products/bone-joint/

const BONE = 'Bone & Joint Health'

function product(p) {
  return {
    category: BONE,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const boneJointProducts = [
  product({
    id: 'magfysi-lc',
    name: 'Magfysi LC',
    genericName: 'Magnesium Biglycinate, Co-enzyme Q10 & L-Acetyl Carnitine Tablets',
    tagline: 'Building Bone Strength & Musculoskeletal Wellness',
    form: 'Tablets',
    badge: 'Bone Strength',
    image: '/products/bone-joint/magfysi-lc.jpg',
    description:
      'MAGFYSI LC combines Magnesium Biglycinate, Co-enzyme Q10, and L-Acetyl Carnitine to support skeletal health, muscle function, and everyday vitality. Magnesium plays an important role in maintaining normal bone structure, supporting calcium metabolism, and contributing to normal muscle and nerve function, while Co-enzyme Q10 and L-Acetyl Carnitine support cellular energy production and metabolism.',
    benefits: [
      'Supports the maintenance of strong and healthy bones',
      'Helps maintain normal bone mineralisation and calcium metabolism',
      'Contributes to normal muscle and nerve function',
      'Complements a balanced diet for long-term skeletal health',
      'Supports cellular energy production and general physical well-being',
      'Supports overall skeletal and musculoskeletal health'
    ],
    ingredientsLabel: 'Each tablet contains',
    ingredients: [
      'Magnesium Biglycinate – 360 mg',
      'L-Acetyl Carnitine – 300 mg',
      'Co-enzyme Q10 – 30 mg'
    ],
    dosage: ['Adults: Take 1–2 tablets per day']
  }),
  product({
    id: 'tendify-forte',
    name: 'Tendify Forte',
    genericName: 'Glucosamine, Collagen Peptides (I–IV), MSM, Chondroitin & Hyaluronic Acid Tablets',
    tagline: 'Overall Joint Care & Mobility Support',
    form: 'Tablets',
    badge: 'Joint Care',
    image: '/products/bone-joint/tendify-forte.jpg',
    description:
      'TENDIFY FORTE is a comprehensive joint-health formulation combining glucosamine, chondroitin, collagen peptides (Types I, II, III & IV), MSM, sodium hyaluronate, and Vitamin C. It is designed to support cartilage structure, connective-tissue maintenance, joint lubrication, flexibility, and comfortable everyday mobility.',
    benefits: [
      'Supports normal joint function, flexibility and comfortable movement',
      'Glucosamine and chondroitin help support cartilage structure',
      'Collagen peptides provide structural components for connective tissues',
      'Sodium hyaluronate helps support joint lubrication',
      'Vitamin C contributes to normal collagen formation and antioxidant protection',
      'Supports musculoskeletal wellness and active everyday mobility'
    ],
    ingredientsLabel: 'Each tablet contains',
    ingredients: [
      'Glucosamine Sulphate Potassium Chloride – 550 mg',
      'Collagen Peptide Type I, II, III, IV – 300 mg',
      'Methyl Sulphonyl Methane (MSM) – 250 mg',
      'Chondroitin Sulphate Sodium – 100 mg',
      'Vitamin C – 40 mg',
      'Sodium Hyaluronate – 30 mg'
    ],
    dosage: ['Adults: Take 1–2 tablets per day']
  })
]
