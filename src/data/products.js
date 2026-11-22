// src/data/products.js
import { gutHealthProducts } from './gutHealthProducts.js'
import { immunityProducts } from './immunityProducts.js'
import { womenChildrenProducts } from './womenChildrenProducts.js'
import { cardiovascularProducts } from './cardiovascularProducts.js'
import { boneJointProducts } from './boneJointProducts.js'
import { metabolicProducts } from './metabolicProducts.js'
import { cognitiveProducts } from './cognitiveProducts.js'
import { sportsProducts } from './sportsProducts.js'
import { renalProducts } from './renalProducts.js'
import { recoveryHydrationProducts } from './recoveryHydrationProducts.js'

export const products = [
  // Gut & Digestive Health range (current product document — 13 products in gutHealthProducts.js)
  ...gutHealthProducts,
  ...immunityProducts,
  ...womenChildrenProducts,
  ...cardiovascularProducts,
  ...boneJointProducts,
  ...metabolicProducts,
  ...cognitiveProducts,
  ...sportsProducts,
  ...renalProducts,
  ...recoveryHydrationProducts,
  {
    id: 'animal-health-pro',
    slug: 'animal-health-pro',
    name: 'Prosafe Aqua & Vet Probiotics',
    genericName: 'Probiotics for Aquaculture, Poultry & Livestock',
    category: 'Animal Health',
    division: 'Animal Health',
    image: '/services/humanhealth.png',
    badge: 'Veterinary Grade',
    summary: 'High-density spore solutions for water quality management, feed conversion improvement and pathogen exclusion in animals.',
    specs: [
      'Potency up to 100 Billion CFU/g in concentrated powder and liquid form',
      'Strains: Bacillus subtilis, Bacillus licheniformis, Nitrosomonas, Nitrobacter',
      'Improves feed conversion ratio (FCR) significantly'
    ],
    indications: [
      'Shrimp & fish pond water bioremediation',
      'Poultry gut health and egg shell quality enhancement',
      'Livestock digestion, ruminal health and milk yield improvement'
    ],
    directions: [
      'Blend with feed or broadcast in aquaculture ponds according to standard stocking densities.'
    ]
  },
  {
    id: 'agro-bio-fert',
    slug: 'agro-bio-fert',
    name: 'Prosafe Agro-Bio Solutions',
    genericName: 'Biofertilizers & Soil Probiotics',
    category: 'Agriculture',
    division: 'Agriculture',
    image: '/services/3.png',
    badge: 'Eco-Friendly',
    summary: 'Biological micro-organisms that restore soil fertility, enhance root growth, and reduce chemical pesticide dependency.',
    specs: [
      'Nitrogen fixing, Phosphate solubilizing, and Potassium mobilizing microbes',
      'Liquid formulations and carrier-based biofertilizers',
      '100% Organic and certified safe for sustainable farming'
    ],
    indications: [
      'Seed treatment, seedling root dip, and drip irrigation fertigation',
      'Soil nutrient activation and rejuvenation',
      'Crop resistance against soil-borne root diseases'
    ],
    directions: [
      'Apply 1L to 2L per acre through drip irrigation or mix with compost.'
    ]
  }
];
