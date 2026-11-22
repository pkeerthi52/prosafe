// src/data/gutHealthProducts.js
// Gut & Digestive Health range. Source: "Probiotics for Gut Health" product document.
// Images live in /public/products/gut/
//
// Fields used by the category page:  tagline, description, benefits,
//   ingredientsLabel, ingredients, dosage
// Fields used by the product-detail page / cards: summary, specs, indications, directions

const GUT = 'Gut & Digestive Health'
const IMMUNITY = 'Immunity & General Wellness'
const WOMEN_CHILDREN = "Women's & Children's Health"

function product(p) {
  return {
    category: GUT,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const gutHealthProducts = [
  product({
    id: 'enterover',
    name: 'Enterover',
    genericName: 'Bacillus clausii Oral Suspension (2 Billion CFU)',
    tagline: 'Gut Health – Probiotics for IBS',
    form: 'Mini-bottle',
    badge: 'IBS Support',
    image: '/products/gut/enterover.jpg',
    description:
      'ENTEROVER is formulated with carefully selected Bacillus clausii probiotic strains designed to support intestinal health and help maintain a balanced gut microbiota. Its formulation aims to promote digestive well-being and support gastrointestinal comfort.',
    benefits: [
      'Helps manage diarrhoea',
      'Reduces gut sensitivity, bloating & flatulence',
      'Regulates bowel movement',
      'Replenishes gut flora',
      'Improves stool consistency'
    ],
    ingredientsLabel: 'Each 5 mL mini-bottle contains',
    ingredients: ['Bacillus clausii – 2.0 billion CFU'],
    dosage: ['Children: 2–3 mini-bottles daily', 'Adults: 2–3 mini-bottles daily']
  }),
  product({
    id: 'enterovar-plus',
    name: 'Enterovar Plus',
    genericName: 'Bacillus clausii Oral Suspension (4 Billion CFU)',
    tagline: 'Gut Health – Probiotics for IBS',
    form: 'Mini-bottle',
    badge: 'High Strength',
    image: '/products/gut/enterovar-plus.jpg',
    description:
      'ENTEROVAR PLUS is formulated with carefully selected Bacillus clausii probiotic strains to support intestinal health and help maintain a balanced gut microbiota. Its formulation is designed to promote digestive well-being, support the natural balance of beneficial gut microorganisms, and help maintain gastrointestinal comfort.',
    benefits: [
      'Helps manage diarrhoea',
      'Reduces gut sensitivity, bloating & flatulence',
      'Regulates bowel movement',
      'Replenishes gut flora',
      'Improves stool consistency'
    ],
    ingredientsLabel: 'Each 5 mL mini-bottle contains',
    ingredients: ['Bacillus clausii – 4.0 billion CFU'],
    dosage: ['Children: 2–3 mini-bottles daily', 'Adults: 2–3 mini-bottles daily']
  }),
  product({
    id: 'spoci',
    name: 'Spoci',
    genericName: 'Bacillus clausii + Zinc Oral Suspension',
    tagline: 'Gut Health – Probiotics for IBS',
    form: 'Mini-bottle',
    badge: 'With Zinc',
    image: '/products/gut/spoci.jpg',
    description:
      'SPOCI is formulated with carefully selected Bacillus clausii probiotic strains to support intestinal health and help maintain a balanced gut microbiota. Its formulation is designed to promote digestive well-being, support the natural balance of beneficial gut microorganisms, and help maintain gastrointestinal comfort.',
    benefits: [
      'Restores intestinal flora and maintains the gut ecosystem',
      'Restores digestive health (diarrhoea, constipation, IBS, IBD, functional abdominal pain)',
      'Enhances immunity'
    ],
    ingredientsLabel: 'Each 5 mL mini-bottle contains',
    ingredients: ['Bacillus clausii – 2.0 billion CFU', 'Zinc gluconate – 5 mg'],
    dosage: ['Children: 2–3 mini-bottles daily', 'Adults: 2–3 mini-bottles daily'],
    categories: [IMMUNITY]
  }),
  product({
    id: 'enterobion',
    name: 'Enterobion',
    genericName: 'Bacillus coagulans + Bacillus subtilis Oral Suspension',
    tagline: 'Probiotics for Gut Health',
    form: 'Mini-bottle',
    badge: 'Digestive Relief',
    image: '/products/gut/enterobion.jpg',
    description:
      'ENTEROBION is formulated with carefully selected probiotic strains, Bacillus coagulans and Bacillus subtilis, to support gut health, promote digestive well-being, and help maintain a balanced intestinal microbiota. Its formulation is designed to support gastrointestinal comfort and maintain a healthy gut environment. The addition of a prebiotic helps nourish beneficial gut microorganisms and supports probiotic growth and activity.',
    benefits: [
      'Helps neutralise stomach acids',
      'Relieves indigestion',
      'Reduces gas & bloating',
      'Promotes the growth of good gut bacteria'
    ],
    ingredientsLabel: 'Each 5 mL mini-bottle contains',
    ingredients: ['Bacillus coagulans – 1.0 billion CFU', 'Bacillus subtilis – 2.0 billion CFU'],
    dosage: ['Children: 2–3 mini-bottles daily', 'Adults: 2–3 mini-bottles daily']
  }),
  product({
    id: 'bolac',
    name: 'Bolac',
    genericName: 'Saccharomyces boulardii Capsules (5 Billion CFU)',
    tagline: 'Probiotics for Digestive Health – Diarrhoea',
    form: 'Capsules',
    badge: 'Anti-Diarrhoeal',
    image: '/products/gut/bolac.jpg',
    description:
      'BOLAC contains Saccharomyces boulardii, a non-pathogenic probiotic yeast that supports intestinal health and helps maintain a balanced gut microbiota. It is resistant to gastric acid and many commonly used antibiotics, helping it reach the intestine and support the restoration of the natural balance of beneficial gut microorganisms. BOLAC is designed to promote digestive well-being and support gastrointestinal health.',
    benefits: [
      "Helps reduce diarrhoea of all types (viral, bacterial, antibiotic-associated and traveller's diarrhoea)",
      'Helps reduce symptoms of irritable bowel syndrome and colitis',
      'Reduces bloating and gas',
      'Restores normal bowel function'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: ['Saccharomyces boulardii – 5.0 billion CFU'],
    dosage: ['Adults: 1–2 capsules daily']
  }),
  product({
    id: 'bolac-plus',
    name: 'Bolac Plus',
    genericName: 'Saccharomyces boulardii + Bacillus coagulans',
    tagline: 'Rejoice with Good Gut Health',
    form: 'Capsules / Sachets',
    badge: 'Dual Action',
    image: '/products/gut/bolac-plus.jpg',
    description:
      'BOLAC PLUS combines Saccharomyces boulardii, a non-pathogenic probiotic yeast, with Bacillus coagulans to support intestinal health and help maintain a balanced gut microbiota. Resistant to gastric acid and many commonly used antibiotics, it reaches the intestine and supports the restoration of the natural balance of beneficial gut microorganisms, promoting digestive well-being and gastrointestinal health.',
    benefits: [
      'Restores intestinal flora and maintains the gut ecosystem',
      'Restores digestive health (diarrhoea, constipation, IBS, IBD, functional abdominal pain)',
      'Enhances immunity',
      'Reduces dental caries'
    ],
    ingredientsLabel: 'Each capsule / sachet contains',
    ingredients: ['Saccharomyces boulardii – 1.0 billion CFU', 'Bacillus coagulans – 2.5 billion CFU'],
    dosage: ['Adults: 1–2 capsules / sachets per day'],
    categories: [IMMUNITY]
  }),
  product({
    id: 'gut-safe',
    name: 'Gut Safe',
    genericName: '7-Strain Multi-Probiotic Capsules',
    tagline: 'Probiotics for Gut & Immune Health',
    form: 'Capsules',
    badge: 'Multi-Strain',
    image: '/products/gut/gut-safe.jpg',
    description:
      'GUT SAFE is formulated with a combination of carefully selected probiotic strains, including Lactobacillus acidophilus, Bacillus coagulans, Bifidobacterium bifidum, Saccharomyces boulardii, Lactobacillus rhamnosus, Lactobacillus plantarum, and Lactobacillus reuteri. This multi-strain formulation is designed to support digestive health, help maintain a balanced intestinal microbiota, and promote gastrointestinal comfort. It may also help support bowel regularity and manage certain digestive disturbances, such as diarrhoea and symptoms associated with irritable bowel syndrome (IBS), depending on the specific strains and formulation.',
    benefits: [
      'Restores intestinal flora and maintains the gut ecosystem',
      'Restores digestive health (diarrhoea, constipation, IBS, IBD, functional abdominal pain)',
      'Enhances immunity',
      'Reduces dental caries'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Lactobacillus acidophilus – 1.0 billion CFU',
      'Bacillus coagulans – 1.0 billion CFU',
      'Bifidobacterium bifidum – 0.3 billion CFU',
      'Saccharomyces boulardii – 0.3 billion CFU',
      'Lactobacillus rhamnosus – 1.0 billion CFU',
      'Lactobacillus plantarum – 2.0 billion CFU',
      'Lactobacillus reuteri – 1.0 billion CFU'
    ],
    dosage: ['Adults: 1–2 capsules per day'],
    categories: [IMMUNITY]
  }),
  product({
    id: 'seroflora',
    name: 'Seroflora',
    genericName: 'Lactobacillus rhamnosus + Lactobacillus reuteri Capsules',
    tagline: 'Probiotics for Gut & Immune Health',
    form: 'Capsules',
    badge: 'Adults & Children',
    image: '/products/gut/seroflora.jpg',
    description:
      'SEROFLORA is formulated with carefully selected probiotic strains, Lactobacillus rhamnosus and Lactobacillus reuteri, which have been studied for their beneficial effects on digestive health in both children and adults. These beneficial bacteria help maintain a balanced intestinal microbiota, support gastrointestinal health, and promote digestive well-being. SEROFLORA may also help manage certain types of diarrhoea and support the natural balance of beneficial microorganisms in the gut, depending on the specific strains and formulation.',
    benefits: [
      'Reduces all types of diarrhoea and associated symptoms',
      'Reduces necrotising enterocolitis (NEC) in preterm infants',
      'Relieves indigestion',
      'Reduces respiratory infections',
      'Promotes the growth of good gut bacteria'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: ['Lactobacillus rhamnosus – 0.5 billion CFU', 'Lactobacillus reuteri – 0.5 billion CFU'],
    dosage: ['Adults & Children: 1–2 capsules per day'],
    categories: [WOMEN_CHILDREN, IMMUNITY]
  }),
  product({
    id: 'proteri',
    name: 'Proteri',
    genericName: 'Lactobacillus reuteri Capsules (100 Million CFU)',
    tagline: 'Probiotics for Gut & Immune Health',
    form: 'Capsules',
    badge: 'Single Strain',
    image: '/products/gut/proteri.jpg',
    description:
      'PROTERI contains Lactobacillus reuteri, a probiotic bacterium studied for its potential benefits in supporting digestive health in both children and adults. It helps maintain a balanced intestinal microbiota by supporting beneficial microorganisms and limiting the growth of certain undesirable bacteria. PROTERI is designed to promote gastrointestinal well-being and may help manage certain types of diarrhoea, depending on the specific strain and formulation.',
    benefits: [
      'Reduces all types of diarrhoea and associated symptoms',
      'Reduces necrotising enterocolitis (NEC) in preterm infants',
      'Relieves indigestion',
      'Reduces respiratory infections',
      'Promotes the growth of good gut bacteria'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: ['Lactobacillus reuteri – 100 million CFU'],
    dosage: ['Adults & Children: 1–2 capsules per day']
  }),
  product({
    id: 'proteri-plus',
    name: 'Proteri Plus',
    genericName: 'Lactobacillus reuteri Capsules (200 Million CFU)',
    tagline: 'Probiotics for Gut & Immune Health',
    form: 'Capsules',
    badge: 'Higher Strength',
    image: '/products/gut/proteri-plus.jpg',
    description:
      'PROTERI PLUS contains Lactobacillus reuteri, a probiotic bacterium studied for its potential benefits in supporting digestive health in both children and adults. It helps maintain a balanced intestinal microbiota by supporting beneficial microorganisms and limiting the growth of certain undesirable bacteria. PROTERI PLUS is designed to promote gastrointestinal well-being and may help manage certain types of diarrhoea, depending on the specific strain and formulation.',
    benefits: [
      'Reduces all types of diarrhoea and associated symptoms',
      'Reduces necrotising enterocolitis (NEC) in preterm infants',
      'Relieves indigestion',
      'Reduces respiratory infections',
      'Promotes the growth of good gut bacteria'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: ['Lactobacillus reuteri – 200 million CFU'],
    dosage: ['Adults & Children: 1–2 capsules per day']
  }),
  product({
    id: 'lacfis-gg',
    name: 'Lacfis GG',
    genericName: 'Lactobacillus rhamnosus Sachets (5 Billion CFU)',
    tagline: 'Probiotics for Gut & Immune Health',
    form: 'Sachets',
    badge: 'Kids & Adults',
    image: '/products/gut/lacfis-gg.jpg',
    description:
      'LACFIS GG is formulated with carefully selected probiotic strains, including Lactobacillus rhamnosus, which has been studied for its potential benefits in supporting digestive health in both children and adults. This beneficial bacterium helps maintain a balanced intestinal microbiota, supports gastrointestinal function, and promotes digestive well-being. LACFIS GG may also help manage certain types of diarrhoea and support the natural balance of beneficial microorganisms in the gut, depending on the specific strain and formulation.',
    benefits: [
      'Reduces all types of diarrhoea and associated symptoms',
      'Reduces necrotising enterocolitis (NEC) in preterm infants',
      'Relieves indigestion',
      'Reduces respiratory infections',
      'Promotes the growth of good gut bacteria'
    ],
    ingredientsLabel: 'Each sachet contains',
    ingredients: ['Lactobacillus rhamnosus – 5.0 billion CFU'],
    dosage: ['Adults & Children: 1–2 sachets per day'],
    categories: [WOMEN_CHILDREN]
  }),
  product({
    id: 'baby-lact',
    name: 'Baby Lact',
    genericName: 'Lactic Acid Bacillus Powder (1500 Million CFU)',
    tagline: 'Probiotics for Gut & Immune Health',
    form: 'Powder',
    badge: 'Paediatric',
    image: '/products/gut/baby-lact.jpg',
    description:
      'BABY LACT contains Lactic Acid Bacillus, a probiotic that helps support digestive health and maintain a balanced intestinal microbiota. It promotes gastrointestinal well-being and supports normal bowel function. Depending on the specific strain and formulation, it may help manage certain digestive disturbances, such as diarrhoea, and support intestinal comfort.',
    benefits: [
      'Restores intestinal flora and maintains the gut ecosystem',
      'Restores digestive health (diarrhoea, constipation, IBS, IBD, functional abdominal pain)',
      'Enhances immunity'
    ],
    ingredientsLabel: 'Each 2 spoons contain',
    ingredients: ['Lactic acid bacillus – NLT 1500 million CFU'],
    dosage: ['Children: 1–2 teaspoons of powder per day'],
    categories: [WOMEN_CHILDREN]
  }),
  product({
    id: 'prospore-plus',
    name: 'Prospore Plus',
    genericName: 'Lactic Acid Bacillus Tablets (100 Million CFU)',
    tagline: 'Probiotics for Gut & Immune Health',
    form: 'Tablets',
    badge: 'Daily Support',
    image: '/products/gut/prospore-plus.jpg',
    description:
      'PROSPORE PLUS contains Lactic Acid Bacillus, a probiotic that helps support digestive health and maintain a balanced intestinal microbiota. It promotes gastrointestinal well-being and supports normal bowel function. Depending on the specific strain and formulation, it may help manage certain digestive disturbances, such as diarrhoea, and support intestinal comfort.',
    benefits: [
      'Restores intestinal flora and maintains the gut ecosystem',
      'Restores digestive health (diarrhoea, constipation, IBS, IBD, functional abdominal pain)',
      'Enhances immunity'
    ],
    ingredientsLabel: 'Each tablet contains',
    ingredients: ['Lactic acid bacillus – 100 million CFU'],
    dosage: ['Adults: 1–2 tablets per day']
  })
]

