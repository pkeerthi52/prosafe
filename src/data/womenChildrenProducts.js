// src/data/womenChildrenProducts.js
// Women's & Children's Health range (3 Women's Health + 9 Children's Health products).
// Sources: "WOMEN'S HEALTH" and "CHILDREN" product documents.
// Images live in /public/products/women-children/
//
// Fields used by the category page:  tagline, description, benefits,
//   ingredientsLabel, ingredients, dosage
// Fields used by the product-detail page / cards: summary, specs, indications, directions

const WOMEN_CHILDREN = "Women's & Children's Health"

function product(p) {
  return {
    category: WOMEN_CHILDREN,
    division: 'Human Health',
    summary: p.description.split('. ')[0] + '.',
    specs: p.ingredients,
    indications: p.benefits,
    directions: p.dosage,
    ...p,
    slug: p.id
  }
}

export const womenChildrenProducts = [
  // ================= WOMEN'S HEALTH (01–03) =================
  product({
    id: 'florabaci-gc',
    name: 'Florabaci GC',
    genericName: '7-Strain Probiotic + FOS Capsules',
    tagline: "Women's Health – Probiotics for Intimate Wellness",
    form: 'Capsules',
    badge: "Women's Health",
    image: '/products/women-children/florabaci-gc.jpg',
    description:
      "FLORABACI GC is formulated with seven carefully selected probiotic strains and prebiotic FOS to support women's intimate health and help maintain a balanced microbiome. These probiotics are studied for their roles in supporting microbial balance and modulating inflammatory responses, while emerging research explores the link between microbiota balance, bacterial vaginosis (BV), and polycystic ovary syndrome (PCOS).",
    benefits: [
      'Seven well-documented probiotic strains complementing each other',
      'Provides relief from BV symptoms — abnormal vaginal discharge, pruritus and unpleasant odour',
      'Helps prevent the recurrence of BV',
      'Helps reduce and manage PCOS and associated symptoms'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: [
      'Lactobacillus plantarum – 2.0 billion CFU',
      'Lactobacillus acidophilus – 1.0 billion CFU',
      'Lactobacillus rhamnosus – 1.0 billion CFU',
      'Lactobacillus reuteri – 1.0 billion CFU',
      'Lactobacillus casei – 1.0 billion CFU',
      'Lactobacillus fermentum – 1.0 billion CFU',
      'Bifidobacterium bifidum – 1.0 billion CFU',
      'Fructo-oligosaccharides (FOS) – 100 mg'
    ],
    dosage: ['Adults: Take 1–2 capsules daily']
  }),
  product({
    id: 'kapvazin',
    name: 'Kapvazin',
    genericName: 'Lactobacillus rhamnosus Capsules (1 Billion CFU)',
    tagline: "Women's Health – Probiotics for Vaginal & Gut Balance",
    form: 'Capsules',
    badge: "Women's Health",
    image: '/products/women-children/kapvazin.jpg',
    description:
      "KAPVAZIN Capsule is a specially formulated probiotic supplement containing a carefully selected, well-researched strain of Lactobacillus rhamnosus. It is designed to support women's health by helping maintain a balanced gut microbiota, supporting vaginal microbial balance, and promoting overall digestive well-being.",
    benefits: [
      'Helps support a balanced gut microbiota',
      'Restores beneficial bacteria in the gut',
      'Supports vaginal microbial balance',
      'Helps prevent the recurrence of BV'
    ],
    ingredientsLabel: 'Each capsule contains',
    ingredients: ['Lactobacillus rhamnosus – 1.0 billion CFU'],
    dosage: ['Adults: Take 1 capsule daily']
  }),
  product({
    id: 'gutlogic-mom',
    name: 'Gutlogic-Mom',
    genericName: 'Maternal Folic Acid, Multivitamin & Mineral Nutrition Powder',
    tagline: "Women's Health – Pregnancy & Maternal Nutrition",
    form: 'Powder',
    badge: 'Prenatal Care',
    image: '/products/women-children/gutlogic-mom.jpg',
    description:
      'GUTLOGIC-MOM is a specially formulated nutritional supplement containing folic acid, essential vitamins, and minerals to help meet the increased nutritional requirements of women during pregnancy and support maternal health and overall well-being. Its carefully selected ingredients help support normal fetal development and maintain the nutritional balance essential for a healthy pregnancy.',
    benefits: [
      'Folic acid and Vitamin B12 help form healthy red blood cells carrying oxygen around the body',
      'Powerful antioxidant support',
      'Supplies essential vitamins & minerals for maternal and fetal wellness',
      'Helps optimise calcium absorption and keeps bones healthy'
    ],
    ingredientsLabel: 'Each 100 g contains',
    ingredients: [
      'Folic Acid – 533.3 mcg · Vitamin B12 – 2.5 mcg · Iodine – 133.3 mcg',
      'Vitamins B1 (1.1 mg), B2 (2.4 mg), B6 (2.8 mg), Niacin (13.3 mg), Biotin (95.6 mcg), Pantothenic Acid (4.05 mg)',
      'Vitamins A (866.7 mcg), C (68.9 mcg), D (6.7 mcg), E (8.0 mg), K (43.3 mcg)',
      'Phosphorus (800 mg), Magnesium (116.3 mg), Potassium (15.3 mg), Zinc (4.2 mg), Copper (1.3 mg), Selenium (50 mcg)'
    ],
    dosage: ['Adults: Two teaspoons full (approx. 30 g) daily']
  }),

  // ================= CHILDREN'S HEALTH (04–12) =================
  product({
    id: 'unicflora-gg',
    name: 'Unicflora GG',
    genericName: 'Multi-Strain Paediatric Probiotic Sachets (13 Billion CFU)',
    tagline: "Children's Health – Supporting Little Tummies for Healthy Growth",
    form: 'Sachets',
    badge: "Children's Health",
    image: '/products/women-children/unicflora-gg.jpg',
    description:
      "UNICFLORA GG is a probiotic formulation designed to support children's digestive wellness and help maintain a healthy balance of intestinal microorganisms. Formulated with selected probiotic bacteria and yeast, it supports normal intestinal function and promotes everyday digestive comfort as part of a balanced diet and healthy lifestyle.",
    benefits: [
      'Supports intestinal microbial balance',
      'Helps maintain normal digestive function',
      'Supports gastrointestinal wellness',
      "Complements children's overall nutritional wellness"
    ],
    ingredientsLabel: 'Each sachet contains',
    ingredients: [
      'Lactobacillus rhamnosus – 6.0 billion CFU',
      'Saccharomyces boulardii – 5.0 billion CFU',
      'Bacillus coagulans – 2.0 billion CFU'
    ],
    dosage: ['Children: Take 1 sachet per day']
  }),
  product({
    id: 'proflora-gg',
    name: 'Proflora GG',
    genericName: 'Lactobacillus rhamnosus Paediatric Dry Syrup (1 Billion CFU)',
    tagline: "Children's Gut Health",
    form: 'Dry Syrup',
    badge: "Children's Health",
    image: '/products/women-children/proflora-gg.jpg',
    description:
      "A healthy gut microbiome plays an important role in children's digestive health, nutrient absorption, and normal immune function. PROFLORA GG is a probiotic dry syrup formulated with Lactobacillus rhamnosus to support children's digestive health, maintain a healthy balance of intestinal microorganisms, and promote gentle tummy comfort.",
    benefits: [
      "Kid-centred wellness: convenient dry syrup specifically formulated for children's health",
      'Targeted tummy care: gently balances and protects growing digestive systems',
      'Potent & easy dose: packs 1 billion CFU into a tiny 0.5 mL serving for easy administration'
    ],
    ingredientsLabel: 'Each 0.5 mL contains',
    ingredients: ['Lactobacillus rhamnosus – 1.0 billion CFU'],
    dosage: ['Children: 0.5 mL twice daily']
  }),
  product({
    id: 'sporiliq',
    name: 'Sporiliq',
    genericName: 'Bacillus subtilis Paediatric Oral Suspension (2 Billion CFU)',
    tagline: "Children's Gut Health and Overall Wellness",
    form: 'Oral Suspension',
    badge: "Children's Health",
    image: '/products/women-children/sporiliq.jpg',
    description:
      "A child's gut microbiome plays an important role in digestion, nutrient absorption, and immune development. SPORILIQ is a probiotic oral suspension designed to support children's gut health by helping maintain a balanced intestinal microbial environment, promoting digestive function and gastrointestinal comfort.",
    benefits: [
      'Supports digestive comfort and regular bowel function',
      'Contributes to normal immune function through gut health support',
      'Supports normal digestive function and gastrointestinal health',
      'Helps maintain intestinal microbial balance during dietary changes'
    ],
    ingredientsLabel: 'Each 5 mL contains',
    ingredients: ['Bacillus subtilis – 2.0 billion CFU'],
    dosage: ['Children: 5 mL twice daily']
  }),
  product({
    id: 'terisol',
    name: 'Terisol',
    genericName: 'Lactobacillus reuteri Paediatric Oral Drops (100 Million CFU)',
    tagline: "Children's Health – Nurturing Strong Immunity & Healthy Gut",
    form: 'Oral Drops',
    badge: "Children's Health",
    image: '/products/women-children/terisol.jpg',
    description:
      "A child's immune system develops throughout childhood, supported by balanced nutrition and a healthy gut microbiome. TERISOL is designed to support children's overall wellness by promoting a healthy gut microbiome, maintaining intestinal microbial balance, and supporting normal immune function.",
    benefits: [
      'Supports normal immune system function',
      'Contributes to overall wellness during childhood',
      'Helps maintain a healthy balance of intestinal microbiota',
      'Supports digestive health and gastrointestinal well-being',
      'Supports the gut–immune connection as part of a healthy lifestyle'
    ],
    ingredientsLabel: 'Each dose of 5 drops contains',
    ingredients: ['Lactobacillus reuteri – 100 million CFU'],
    dosage: [
      'Children (5–10 yrs): 5 drops once daily',
      'Children above 10 yrs: 5 drops twice daily'
    ]
  }),
  product({
    id: 'aviflora-gg',
    name: 'Aviflora GG',
    genericName: 'Lactobacillus rhamnosus GG Oral Drops (1 Billion CFU)',
    tagline: "Children's Health – Supporting Healthy Tummies & Happy Childhoods",
    form: 'Oral Drops',
    badge: "Children's Health",
    image: '/products/women-children/aviflora-gg.jpg',
    description:
      "AVIFLORA GG contains Lactobacillus rhamnosus GG, a well-studied probiotic strain that supports children's gastrointestinal health by helping maintain a balanced intestinal microbiota. It contributes to digestive well-being and may help reduce the risk of antibiotic-associated diarrhoea in children.",
    benefits: [
      'Contributes to normal immune system function',
      'Supports gastrointestinal health and digestive comfort',
      'Supports a healthy balance of intestinal microbiota',
      'Helps maintain normal digestive function'
    ],
    ingredientsLabel: 'Each dose of 5 drops contains',
    ingredients: ['Lactobacillus rhamnosus GG – 1.0 billion CFU'],
    dosage: [
      'Children (5–10 yrs): 5 drops once daily',
      'Children above 10 yrs: 5 drops twice daily'
    ]
  }),
  product({
    id: 'sacnorm',
    name: 'Sacnorm',
    genericName: 'Saccharomyces boulardii Paediatric Oral Drops (2.5 Billion CFU)',
    tagline: "Children's Health – Digestive Recovery & GI Care",
    form: 'Oral Drops',
    badge: 'Digestive Recovery',
    image: '/products/women-children/sacnorm.jpg',
    description:
      "SACNORM contains Saccharomyces boulardii, a probiotic yeast that supports children's gastrointestinal health by helping maintain a balanced intestinal microbiota. It may help reduce the duration of acute diarrhoea, support digestive recovery, and help prevent antibiotic-associated diarrhoea in children as part of appropriate paediatric care.",
    benefits: [
      'Helps manage acute diarrhoea',
      'May help reduce antibiotic-associated diarrhoea',
      'Supports digestive recovery and gastrointestinal well-being',
      'Supports intestinal microbial balance'
    ],
    ingredientsLabel: 'Each dose of 5 drops contains',
    ingredients: ['Saccharomyces boulardii – 2.5 billion CFU'],
    dosage: [
      'Children (5–10 yrs): 5 drops once daily',
      'Children above 10 yrs: 5 drops twice daily'
    ]
  }),
  product({
    id: 'reuteri',
    name: 'Reuteri',
    genericName: 'Lactobacillus reuteri Chewable Tablets (100 Million CFU)',
    tagline: "Children's Health – Healthy Digestion & Nutrient Absorption",
    form: 'Chewable Tablets',
    badge: "Children's Health",
    image: '/products/women-children/reuteri.jpg',
    description:
      "REUTERI delivers Lactobacillus reuteri, a well-studied probiotic microorganism that helps support children's digestive health by contributing to a balanced gut microbiota. Designed in a convenient chewable tablet format, it helps maintain gastrointestinal comfort, healthy bowel movements, and nutrient absorption.",
    benefits: [
      'Helps maintain healthy digestion and nutrient absorption',
      'Supports healthy bowel movements and gastrointestinal comfort',
      'Supports overall gastrointestinal well-being during childhood',
      'Convenient chewable tablet format for children and adults'
    ],
    ingredientsLabel: 'Each chewable tablet contains',
    ingredients: ['Lactobacillus reuteri – 100 million CFU'],
    dosage: [
      'Children above 5 years: 1–2 chewable tablets daily',
      'Adults: 2–3 chewable tablets daily'
    ]
  }),
  product({
    id: 'lacibact',
    name: 'Lacibact',
    genericName: 'Bacillus coagulans Paediatric Oral Suspension (2 Billion CFU)',
    tagline: "Children's Immune & Gut Health",
    form: 'Oral Suspension',
    badge: "Children's Health",
    image: '/products/women-children/lacibact.jpg',
    description:
      "LACIBACT contains Bacillus coagulans, a spore-forming probiotic that helps support children's digestive health by contributing to a balanced intestinal microbiota. It supports normal bowel function, gastrointestinal comfort, and normal immune system function to promote overall well-being during childhood.",
    benefits: [
      'Supports a healthy balance of intestinal microorganisms',
      'Contributes to overall gut health and bowel regularity',
      'Supports gastrointestinal comfort',
      "Supports normal immune system function and natural defences during childhood"
    ],
    ingredientsLabel: 'Each 5 mL contains',
    ingredients: ['Bacillus coagulans – 2.0 billion CFU'],
    dosage: ['Children: 5 mL twice daily']
  }),
  product({
    id: 'rezisac',
    name: 'Rezisac',
    genericName: 'Bacillus subtilis + Bacillus coagulans Oral Suspension',
    tagline: "Children's Health – Supporting Gut Health & Barrier Function",
    form: 'Oral Suspension',
    badge: 'Dual Spore',
    image: '/products/women-children/rezisac.jpg',
    description:
      'A healthy gut microbiome plays an important role in maintaining digestive balance, supporting normal gastrointestinal function, and contributing to overall wellness. REZISAC combines spore-forming probiotics Bacillus subtilis and Bacillus coagulans to help maintain intestinal microbial balance and support digestive health in infants and children.',
    benefits: [
      'Promotes gastrointestinal health and digestive comfort',
      'Supports normal intestinal barrier function',
      'Contributes to normal immune system function',
      'Supports digestive health in infants and children as advised by a healthcare professional',
      'Supports a balanced gut microbiome'
    ],
    ingredientsLabel: 'Each 5 mL contains',
    ingredients: [
      'Bacillus subtilis – 2.0 billion CFU',
      'Bacillus coagulans – 1.0 billion CFU'
    ],
    dosage: ['Children: 5 mL twice daily']
  })
]
