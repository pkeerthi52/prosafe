// src/data/categoryContent.js
// Rich page content for individual category pages (/products/category/:slug).
// Keyed by the category `key` from productCategories.js.
// Categories without an entry here still get a page (hero + product grid).

export const categoryContent = {
  'Gut & Digestive Health': {
    title: 'Probiotics for Gut Health',
    eyebrow: 'Gut & Digestive Health',
    introHeading: 'A balanced gut is the foundation of good health',
    intro: [
      'The human body is home to a diverse community of microorganisms, including bacteria, archaea, fungi, protists and viruses. Collectively, these microorganisms form the human microbiome and play an important role in maintaining overall health. A balanced gut microbiota supports digestion, metabolism, immune function and protection against harmful microorganisms.',
      'Maintaining a healthy balance of gut microorganisms is essential for gastrointestinal (GI) health. Gut dysbiosis refers to an imbalance in the gut microbiota that may be associated with digestive discomfort and various gastrointestinal conditions, including diarrhoea, constipation and irritable bowel syndrome (IBS).',
      'We recognise the importance of maintaining a healthy gut microbiome through scientifically guided probiotic solutions. Probiotics are beneficial live microorganisms that, when administered in adequate amounts, can provide health benefits to the host. Depending on the strains used, probiotics may help maintain the balance of intestinal microflora, support digestive function and inhibit the growth of certain harmful microorganisms.'
    ],
    highlights: [
      { icon: 'Utensils', title: 'Digestion', text: 'Supports nutrient breakdown and absorption' },
      { icon: 'ShieldCheck', title: 'Immunity', text: 'Strengthens the gut’s natural defence barrier' },
      { icon: 'Scale', title: 'Microbial Balance', text: 'Restores flora disturbed by dysbiosis or antibiotics' },
      { icon: 'Activity', title: 'Bowel Regularity', text: 'Helps manage diarrhoea, constipation and IBS' }
    ],
    signsHeading: 'Signs you may need probiotics',
    signsIntro: 'Changes in the gut microbial community may occur due to antibiotic use, infections, dietary changes and certain health conditions.',
    signs: [
      'Digestive Discomfort',
      'Antibiotic Use',
      'Frequent Illness',
      'Food Sensitivities',
      'Allergic Reactions',
      'Recurring Skin Issues',
      'Mood Changes',
      'Asthma Symptoms',
      'Autoimmune Disorders',
      'Unexplained Weight Loss'
    ],
    faqs: [
      {
        q: 'Do probiotics help with gut health?',
        a: [
          'Yes, probiotics can help support gut health by maintaining a healthy balance of beneficial microorganisms in the gastrointestinal tract. These live microorganisms may provide health benefits by supporting digestion, promoting intestinal health and helping maintain a balanced gut microbiota.',
          "Probiotics may help support digestive regularity, improve certain types of diarrhoea and alleviate specific gastrointestinal symptoms, depending on the probiotic strain and individual needs. They may also help maintain the gut's natural protective barrier and support its defence against harmful microorganisms.",
          "We focus on carefully selected probiotic strains designed to support intestinal health, maintain microbial balance and promote digestive well-being. The benefits of probiotics depend on the strains used, their dosage and the individual's health condition."
        ]
      },
      {
        q: 'What are the top probiotics?',
        a: [
          "Probiotics play an important role in supporting gut health and maintaining a balanced gut microbiota. Research suggests that certain probiotic strains may help alleviate specific digestive symptoms, including some symptoms associated with lactose intolerance, irritable bowel syndrome (IBS) and antibiotic-associated diarrhoea. However, their effectiveness varies depending on the strain, dosage and individual health condition.",
          'Some of the most extensively studied probiotics for digestive health include Lactobacillus species (now classified under several updated genera), Bifidobacterium species and Saccharomyces boulardii. Certain strains of Bacillus species have also been studied for their role in supporting intestinal microbial balance.',
          'At Prosafe Biologicals, we recognise the importance of carefully selected probiotic strains. Selecting probiotics based on scientific evidence and specific health needs is essential to achieving their intended benefits.'
        ]
      },
      {
        q: 'Is it OK to take a probiotic every day?',
        a: [
          'Yes, taking a probiotic daily can be appropriate for many healthy individuals, provided it is used according to the product instructions and its intended purpose. Probiotics contain live microorganisms that may provide health benefits when consumed in adequate amounts.',
          'Daily probiotic use may help support a balanced gut microbiota, promote digestive well-being and maintain normal intestinal function. Certain probiotic strains have also been studied for specific benefits, such as helping manage some types of diarrhoea and alleviating selected digestive symptoms.'
        ]
      },
      {
        q: 'What are the signs you need probiotics?',
        a: [
          'The gut microbiome consists of a diverse community of microorganisms that contribute to digestion, intestinal function and overall well-being. Changes in this microbial community may occur due to factors such as antibiotic use, infections, dietary changes and certain health conditions.',
          'Common signs include digestive discomfort, recent antibiotic use, frequent illness, food sensitivities, allergic reactions, recurring skin issues and mood changes. Probiotics are not necessary for everyone — consult a healthcare professional for advice on your specific needs.'
        ]
      }
    ]
  },
  'Immunity & General Wellness': {
    title: 'Probiotics for Immune Health',
    eyebrow: 'Immunity & General Wellness',
    introHeading: 'A healthy gut is the cornerstone of strong immunity',
    intro: [
      'The human body, including the gut, skin, and other mucosal surfaces, is home to trillions of microorganisms that collectively form the microbiome. The relationship between gut microbiota and the host immune system is complex and dynamic. Factors such as dietary habits, lifestyle changes, and antibiotic use can disrupt the balance of gut microorganisms, potentially affecting immune function.',
      "A healthy gut plays an important role in supporting the immune system. The gut contains a large proportion of the body's immune cells within the gut-associated lymphoid tissue (GALT). These immune components include IgA-producing cells, T lymphocytes, and natural killer cells, which contribute to immune surveillance and help protect the body against harmful microorganisms.",
      "Probiotics are beneficial live microorganisms that may help maintain a balanced gut microbiome and limit the growth of certain harmful microbes. By supporting the gut's natural defence mechanisms, probiotics can contribute to overall immune health and help the body respond effectively to potential infections. Their benefits may vary depending on the probiotic strain, dosage, and individual health conditions."
    ],
    highlights: [
      { icon: 'ShieldCheck', title: 'GALT Immune Defence', text: 'Supports IgA cells, T lymphocytes & natural killer cells' },
      { icon: 'Sparkles', title: 'Antioxidant Protection', text: 'Helps fight free radicals and cellular oxidative stress' },
      { icon: 'HeartPulse', title: 'Inflammation Balance', text: 'Modulates the body’s natural inflammatory response' },
      { icon: 'Activity', title: 'Bone & Daily Vitality', text: 'Pairs probiotics with Vitamin D, Vitamin C & Zinc' }
    ],
    signsHeading: 'When to consider immune-support probiotics',
    signsIntro:
      'Factors such as dietary habits, lifestyle stress, seasonal changes, and antibiotic use can disrupt the gut microbiome and weaken natural immune defences.',
    signs: [
      'Frequent Colds & Infections',
      'Post-Antibiotic Recovery',
      'High Stress & Fatigue',
      'Seasonal Allergies',
      'Slow Wound Healing',
      'Vitamin D or Zinc Deficiency',
      'Digestive Discomfort',
      'Low Energy Levels'
    ],
    faqs: [
      {
        q: 'How does gut health affect the immune system?',
        a: [
          "A large proportion of the body's immune cells reside in the gut-associated lymphoid tissue (GALT), including IgA-producing cells, T lymphocytes, and natural killer cells. A balanced gut microbiome interacts closely with these immune cells to support immune surveillance and help protect against harmful microorganisms."
        ]
      },
      {
        q: 'Can probiotics help support immunity every day?',
        a: [
          'Yes. Regular intake of well-studied probiotic strains such as Lactobacillus rhamnosus, Lactobacillus reuteri, Bifidobacterium species, and Saccharomyces boulardii helps maintain a balanced gut microbiome and supports the gut barrier, contributing to ongoing immune resilience.'
        ]
      },
      {
        q: 'Why combine probiotics with Vitamin D, Vitamin C, and Zinc?',
        a: [
          'Probiotics support the gut–immune axis while micronutrients like Vitamin D, Vitamin C, Zinc, and Lycopene provide complementary antioxidant protection, bone and muscle support, and cellular defence against oxidative stress.'
        ]
      }
    ]
  },
  "Women's & Children's Health": {
    title: "Probiotics for Women's & Children's Health",
    eyebrow: "Women's & Children's Health",
    introHeading: 'Targeted microbiome care for every stage of life',
    intro: [
      "Women experience distinct physiological and hormonal changes throughout life — from puberty and pregnancy to the postpartum period and menopause. Similar to the gut, vaginal health depends on a balanced resident microbiota where beneficial Lactobacillus species maintain natural acidity and help protect against vaginal dysbiosis and bacterial vaginosis (BV).",
      "A child's developing body is also home to a unique, evolving gut microbiome. Maintaining a healthy balance of intestinal microorganisms during these early years is essential for normal digestion, nutrient absorption, gastrointestinal comfort, and healthy immune system development.",
      "Our Women's & Children's Health range pairs targeted multi-strain probiotics, maternal vitamins and minerals, and gentle paediatric drops, syrups, sachets, and suspensions to support intimate wellness, healthy pregnancy, and growing tummies."
    ],
    highlights: [
      { icon: 'Heart', title: "Women's Intimate Care", text: 'Supports vaginal pH, Lactobacillus balance & BV prevention' },
      { icon: 'Sparkles', title: 'Maternal Nutrition', text: 'Folic acid, essential vitamins & minerals for pregnancy' },
      { icon: 'Baby', title: 'Paediatric Gut Care', text: 'Gentle drops, dry syrups, sachets & chewables for kids' },
      { icon: 'ShieldCheck', title: 'Growing Immunity', text: 'Nurtures the gut–immune axis during early childhood' }
    ],
    signsHeading: 'When to consider targeted support',
    signsIntro:
      'Hormonal shifts, antibiotic use, pregnancy, and childhood dietary or seasonal changes can all influence microbiome balance.',
    signs: [
      'Vaginal Dysbiosis & BV Recurrence',
      'PCOS & Hormonal Fluctuations',
      'Pregnancy & Maternal Nutrition',
      'Post-Antibiotic Recovery',
      'Paediatric Digestive Discomfort',
      'Acute or Antibiotic-Associated Diarrhoea',
      'Developing Childhood Immunity',
      'Nutrient Absorption Support'
    ],
    faqs: [
      {
        q: 'What does a probiotic do for a woman?',
        a: [
          "Probiotics offer several potential health benefits for women by helping maintain a balanced gut microbiome and supporting digestive, vaginal, and urinary tract health. Selected probiotic strains, particularly Lactobacillus species, may help maintain vaginal microbial balance, support immune function, and promote intimate wellness as part of a comprehensive approach to women's health."
        ]
      },
      {
        q: 'Are probiotics good for vaginal health?',
        a: [
          'The vaginal microbiome consists of beneficial Lactobacillus species that help maintain natural microbial balance and an acidic vaginal environment. Changes due to hormonal fluctuations, antibiotic use, or other factors can lead to imbalance such as bacterial vaginosis (BV).',
          'Selected Lactobacillus strains have been studied for their potential to support vaginal microbiome balance by producing lactic acid and competing with unwanted microorganisms. Probiotics should complement — not replace — appropriate medical treatment when needed.'
        ]
      },
      {
        q: 'Should every woman take probiotics?',
        a: [
          "A woman's body undergoes various physiological and hormonal changes throughout life, from reproductive years and pregnancy to menopause. Maintaining a balanced microbiome and adequate nutritional status supports overall well-being, digestive health, and nutrient metabolism, though individual needs vary by strain and health goals."
        ]
      },
      {
        q: 'How do probiotics support children’s gut and immune health?',
        a: [
          "A balanced intestinal microbiota during childhood supports normal digestion, nutrient absorption, bowel regularity, and healthy immune system development. Age-appropriate formats — including liquid drops, dry syrups, oral suspensions, sachets, and chewable tablets — make daily paediatric administration simple and gentle."
        ]
      }
    ]
  },
  'Cardiovascular Health': {
    title: 'Probiotics for Heart & Cardiovascular Health',
    eyebrow: 'Cardiovascular Health',
    introHeading: 'Supporting heart health through the gut microbiome',
    intro: [
      'A healthy heart is essential for overall well-being. Adopting a balanced diet, engaging in regular physical activity, and maintaining a healthy lifestyle can help reduce the risk of cardiovascular diseases, including heart attacks and strokes. Emerging research suggests that the gut microbiome may also play an important role in cardiovascular health.',
      'An imbalance in the gut microbiota — known as gut dysbiosis — has been associated with several cardiometabolic conditions, including atherosclerosis, hypertension, heart failure, chronic kidney disease, obesity, and type 2 diabetes. Certain metabolites produced by gut microorganisms may influence inflammation and lipid metabolism.',
      'Selected probiotic strains produce an enzyme called bile salt hydrolase (BSH), which modifies bile salts and may influence cholesterol metabolism and absorption, supporting healthy LDL and HDL cholesterol levels alongside a balanced lifestyle.'
    ],
    highlights: [
      { icon: 'HeartPulse', title: 'Heart Support', text: 'Promotes cardiovascular wellness via the gut–heart axis' },
      { icon: 'Scale', title: 'Lipid Balance', text: 'Helps reduce LDL & total cholesterol while supporting HDL' },
      { icon: 'Activity', title: 'BSH Activity', text: 'Bile salt hydrolase modulates cholesterol metabolism' },
      { icon: 'ShieldCheck', title: 'Inflammation Care', text: 'Supports healthy cardiometabolic inflammatory balance' }
    ],
    signsHeading: 'Who may benefit from cardiovascular probiotics?',
    signsIntro:
      'Alongside a heart-healthy diet, exercise, and medical guidance, targeted probiotic strains may complement cardiovascular wellness.',
    signs: [
      'Elevated LDL Cholesterol',
      'Low HDL Levels',
      'High Triglycerides',
      'Cardiometabolic Risk Factors',
      'Sedentary Lifestyle',
      'Digestive & Lipid Imbalance'
    ],
    faqs: [
      {
        q: 'How do probiotics support healthy cholesterol levels?',
        a: [
          'Certain probiotic strains such as Lactobacillus salivarius produce bile salt hydrolase (BSH), an enzyme that modifies bile salts in the gut and may help influence cholesterol metabolism and absorption.'
        ]
      },
      {
        q: 'Can cardiovascular probiotics replace prescribed heart medication?',
        a: [
          'No. Probiotics are intended to complement a balanced diet, regular physical activity, and appropriate medical care rather than replace prescribed cardiovascular treatments.'
        ]
      }
    ]
  },
  'Bone & Joint Health': {
    title: 'Nutrition for Bone & Joint Health',
    eyebrow: 'Bone & Joint Health',
    introHeading: 'Strength, mineralisation and mobility for every stage of life',
    intro: [
      'Maintaining strong bones, healthy cartilage, and flexible joints is essential for long-term mobility and an active lifestyle. Adequate nutrition, essential minerals, and regular physical activity work together to support skeletal strength throughout life.',
      'Magnesium plays a vital role in maintaining normal bone structure, supporting calcium metabolism, and contributing to normal muscle and nerve function, while Co-enzyme Q10 and L-Acetyl Carnitine support cellular energy production and physical vitality.',
      'For comprehensive joint care, targeted combinations of glucosamine, chondroitin, collagen peptides (Types I–IV), MSM, sodium hyaluronate, and Vitamin C help nourish cartilage structure, connective tissue, joint lubrication, and everyday movement.'
    ],
    highlights: [
      { icon: 'ShieldCheck', title: 'Bone Strength', text: 'Magnesium Biglycinate supports bone mineralisation' },
      { icon: 'Activity', title: 'Joint Mobility', text: 'Glucosamine, chondroitin & MSM nourish cartilage' },
      { icon: 'Droplet', title: 'Joint Lubrication', text: 'Sodium hyaluronate supports smooth, flexible movement' },
      { icon: 'Sparkles', title: 'Collagen & Energy', text: 'Collagen peptides, Vitamin C, CoQ10 & L-Acetyl Carnitine' }
    ],
    signsHeading: 'When to consider bone & joint nutrition',
    signsIntro:
      'Ageing, high physical activity, and mineral gaps can place extra demands on bones, cartilage, and muscles.',
    signs: [
      'Joint Stiffness & Reduced Mobility',
      'Active & High-Impact Lifestyles',
      'Age-Related Bone Density Loss',
      'Muscle Fatigue & Cramps',
      'Cartilage Wear & Tear',
      'Magnesium or Collagen Gaps'
    ],
    faqs: [
      {
        q: 'How does Magnesium Biglycinate support bone health?',
        a: [
          'Magnesium is a key structural mineral in bone tissue that supports calcium metabolism, normal bone mineralisation, and healthy muscle and nerve function.'
        ]
      },
      {
        q: 'What makes a multi-ingredient joint formula effective?',
        a: [
          'Combining glucosamine, chondroitin, multi-type collagen peptides, MSM, sodium hyaluronate, and Vitamin C targets cartilage structure, connective tissue synthesis, joint lubrication, and antioxidant protection together.'
        ]
      }
    ]
  },
  'Metabolic & Weight Management': {
    title: 'Probiotics for Metabolic & Weight Management',
    eyebrow: 'Metabolic & Weight Management',
    introHeading: 'Supporting glucose balance, lipid metabolism & healthy weight',
    intro: [
      'Metabolic conditions such as diabetes mellitus and obesity are complex health concerns influenced by energy balance, lifestyle habits, genetics, and the gut microbiome. Research increasingly highlights how gut microbiota balance interacts with glucose regulation, insulin sensitivity, energy metabolism, and fat storage.',
      'An imbalance in the gut microbial community (gut dysbiosis) can affect intestinal barrier integrity and promote low-grade inflammation, which is associated with insulin resistance and metabolic disturbances.',
      'Our Metabolic & Weight Management range combines targeted multi-strain synbiotics (probiotics + prebiotic FOS) for diabetes wellness with high-BSH probiotic strains studied for lipid metabolism and weight management — designed to complement a balanced diet, regular exercise, and medical guidance.'
    ],
    highlights: [
      { icon: 'Activity', title: 'Glucose Wellness', text: 'Synbiotic support for gut–metabolic & glycaemic balance' },
      { icon: 'Scale', title: 'Weight Management', text: 'High-BSH strains supporting BMI & waist-to-hip ratio' },
      { icon: 'HeartPulse', title: 'Lipid Metabolism', text: 'Supports bile acid recycling and healthy lipid profiles' },
      { icon: 'ShieldCheck', title: 'Inflammatory Balance', text: 'Helps maintain gut barrier integrity and low-grade inflammation' }
    ],
    signsHeading: 'Who may benefit from metabolic probiotics?',
    signsIntro:
      'Probiotics are a complementary approach alongside a balanced diet, regular physical activity, and appropriate medical supervision.',
    signs: [
      'Blood Glucose Management Support',
      'Weight & BMI Management',
      'Elevated Waist-to-Hip Ratio',
      'Metabolic & Lipid Imbalance',
      'Gut Dysbiosis & Bloating',
      'Sedentary Lifestyle Habits'
    ],
    faqs: [
      {
        q: 'How does the gut microbiome relate to diabetes and weight management?',
        a: [
          'Gut microorganisms participate in energy harvest, short-chain fatty acid production, bile acid metabolism, and inflammatory signalling, all of which interact with insulin sensitivity, glucose metabolism, and body composition.'
        ]
      },
      {
        q: 'What is BSH activity in weight-management probiotics?',
        a: [
          'Bile salt hydrolase (BSH) is an enzyme produced by selected probiotic strains that deconjugates bile salts, which may influence cholesterol metabolism, bile acid recycling, and lipid absorption.'
        ]
      },
      {
        q: 'Should metabolic probiotics replace prescribed diabetes or obesity treatment?',
        a: [
          'No. They are designed as a complementary adjunct alongside prescribed medical care, a balanced diet, and regular physical activity.'
        ]
      }
    ]
  },
  'Brain & Cognitive Health': {
    title: 'Psychobiotics for Brain & Cognitive Health',
    eyebrow: 'Brain & Cognitive Health',
    introHeading: 'Nurturing mental clarity through the gut–brain axis',
    intro: [
      'Optimal brain health is essential for overall well-being, supporting cognitive function, memory, attention, and emotional balance. Maintaining cognitive wellness relies on balanced nutrition, adequate sleep, regular physical activity, and effective stress management.',
      'The gut microbiome plays an increasingly recognised role in brain health via the microbiome–gut–brain (MGB) axis — a bidirectional communication network connecting the gut and the brain through neural, immune, endocrine, and metabolic pathways.',
      'Cognitive probiotics (psychobiotics) are beneficial microorganisms studied for their ability to support neurotransmitter pathways such as GABA alongside amino acids like L-glutamine, helping promote relaxation, focus, and mental resilience.'
    ],
    highlights: [
      { icon: 'Sparkles', title: 'Gut–Brain Axis', text: 'Supports bidirectional neural, immune & metabolic signalling' },
      { icon: 'Heart', title: 'Stress & Mood', text: 'Selected GABA-supporting strains promote calm & balance' },
      { icon: 'Activity', title: 'Mental Focus', text: 'Designed to support clarity, attention & cognitive performance' },
      { icon: 'ShieldCheck', title: 'Digestive Harmony', text: 'Maintains intestinal microbial balance alongside L-glutamine' }
    ],
    signsHeading: 'When to consider cognitive probiotics',
    signsIntro:
      'High mental workload, chronic stress, poor sleep, and gut dysbiosis can all impact the microbiome–gut–brain axis.',
    signs: [
      'Daily Stress & Tension',
      'Mental Fatigue & Brain Fog',
      'Difficulty Focusing',
      'Mood Fluctuations',
      'Disturbed Sleep Patterns',
      'Stress-Related Digestive Upset'
    ],
    faqs: [
      {
        q: 'What are psychobiotics?',
        a: [
          'Psychobiotics are targeted probiotic strains studied for their potential influence on the microbiome–gut–brain axis, including neurotransmitter pathways such as GABA that relate to relaxation, mood, and cognitive well-being.'
        ]
      },
      {
        q: 'Why is L-glutamine paired with cognitive probiotics?',
        a: [
          'L-glutamine is an amino acid involved in neurotransmitter metabolism and intestinal barrier integrity, complementing probiotic strains that support gut–brain wellness.'
        ]
      }
    ]
  },
  'Sports Nutrition & Performance': {
    title: 'Sports Nutrition & Active Performance',
    eyebrow: 'Sports Nutrition & Performance',
    introHeading: 'Strong gut, smart nutrition and sustained performance',
    intro: [
      'Active individuals and athletes place higher demands on energy metabolism, muscle recovery, hydration, and gastrointestinal comfort. A comprehensive nutritional regimen helps bridge daily micronutrient and macronutrient needs.',
      'Combining protein, healthy fats, electrolytes, iron, Vitamin B12, and antioxidant vitamins with selected probiotic microorganisms supports muscle function, oxygen delivery, immune resilience, and nutrient absorption.',
      'Our Sports Nutrition & Performance formulation is designed to fuel everyday training and active lifestyles while keeping your gut balanced and resilient.'
    ],
    highlights: [
      { icon: 'Activity', title: 'Muscle & Energy', text: 'Protein, B-vitamins & minerals fuel active performance' },
      { icon: 'Droplet', title: 'Electrolyte Balance', text: 'Potassium, sodium & magnesium support cramp-free movement' },
      { icon: 'HeartPulse', title: 'Oxygen & Flow', text: 'Iron & Vitamin B12 support healthy red blood cell oxygen delivery' },
      { icon: 'ShieldCheck', title: 'Gut & Immunity', text: 'Probiotics & antioxidants protect recovery under training stress' }
    ],
    signsHeading: 'Ideal for active lifestyles',
    signsIntro:
      'Regular training, endurance exercise, and demanding schedules increase nutritional and hydration needs.',
    signs: [
      'Endurance & Strength Training',
      'Muscle Fatigue & Cramping',
      'High Daily Energy Demands',
      'Post-Workout Recovery',
      'Electrolyte & Mineral Depletion',
      'Active Gut & Immune Support'
    ],
    faqs: [
      {
        q: 'Why include probiotics in a sports nutrition formula?',
        a: [
          'Intense physical exertion can stress the gut barrier and immune system. Probiotics help maintain a balanced intestinal microbiota, supporting nutrient absorption, digestive comfort, and immune resilience.'
        ]
      }
    ]
  },
  'Renal Health': {
    title: 'Synbiotics for Renal Health',
    eyebrow: 'Renal Health',
    introHeading: 'Supporting kidney wellness through the gut–kidney axis',
    intro: [
      'Kidney health is essential for maintaining fluid and electrolyte balance and eliminating metabolic waste products from the body. Emerging research highlights the close bidirectional relationship between the gut microbiome and kidney function — known as the gut–kidney axis.',
      'Changes in gut microbial composition can influence the intestinal barrier and the production of gut-derived metabolites associated with renal health.',
      'Our Renal Health portfolio offers high-potency multi-strain probiotic and synbiotic (probiotic + prebiotic FOS) formulations designed to support a balanced gut microbiome, intestinal barrier integrity, and overall digestive well-being alongside appropriate medical care.'
    ],
    highlights: [
      { icon: 'ShieldCheck', title: 'Gut–Kidney Axis', text: 'Targeted strains studied for gut-derived metabolic balance' },
      { icon: 'Scale', title: 'High-Potency CFU', text: 'Specialised blends up to 45 Billion CFU per capsule' },
      { icon: 'Activity', title: 'Barrier Integrity', text: 'Supports healthy intestinal lining and microbial diversity' },
      { icon: 'Sparkles', title: 'Synbiotic Action', text: 'Pairs key strains with prebiotic FOS for sustained activity' }
    ],
    signsHeading: 'Designed for renal microbiome support',
    signsIntro:
      'Always use renal synbiotics as part of an overall health approach under the guidance of a healthcare professional.',
    signs: [
      'Gut–Kidney Axis Support',
      'Gut-Derived Metabolite Balance',
      'Intestinal Barrier Integrity',
      'Microbiome Dysbiosis',
      'Digestive & Metabolic Wellness'
    ],
    faqs: [
      {
        q: 'What is the gut–kidney axis?',
        a: [
          'The gut–kidney axis describes the interaction between intestinal microbiota, gut-derived metabolites, intestinal barrier integrity, and kidney function. Maintaining a balanced gut microbiome is an area of active clinical research in renal wellness.'
        ]
      },
      {
        q: 'Should renal probiotics be taken alongside medical supervision?',
        a: [
          'Yes. Individuals with kidney conditions should always consult their nephrologist or healthcare provider before adding any dietary or probiotic supplement.'
        ]
      }
    ]
  },
  'Recovery & Hydration': {
    title: 'Oral Health, Hydration & Recovery',
    eyebrow: 'Oral Health, Hydration & Recovery',
    introHeading: 'Oral microbiome care, fast rehydration & post-exertion recovery',
    intro: [
      'Maintaining a balanced oral microbiome supports healthy gums, oral tissues, fresh breath, and everyday oral hygiene — while alcohol consumption, heat, and physical exertion can rapidly deplete fluids, electrolytes, energy stores, and beneficial gut flora.',
      'Targeted oral and gut probiotic strains help support microbial balance in both the mouth and digestive tract, while dextrose, sucrose, elemental zinc, and Vitamin C support rapid energy replenishment, hydration, and antioxidant defence.',
      'Our Oral Health, Hydration & Recovery range brings together oral microbiome synbiotics, oral rehydration energy powders, and hangover gut-recovery sachets to restore balance quickly.'
    ],
    highlights: [
      { icon: 'Droplet', title: 'Rapid Rehydration', text: 'Supports fluid and electrolyte replenishment after exertion or heat' },
      { icon: 'Sparkles', title: 'Quick Energy', text: 'Dextrose & sucrose restore carbohydrates and vitality fast' },
      { icon: 'ShieldCheck', title: 'Hangover Gut Care', text: 'Bacillus clausii supports post-alcohol digestive balance' },
      { icon: 'Activity', title: 'Zinc & Vitamin C', text: 'Supports immune function and protects cells from oxidative stress' }
    ],
    signsHeading: 'When to reach for Recovery & Hydration',
    signsIntro:
      'Ideal for rehydrating, replenishing energy, and calming digestive discomfort when your body needs fast recovery.',
    signs: [
      'Post-Alcohol Hangover & Fatigue',
      'Dehydration & Excessive Sweating',
      'Heat & Physical Exertion',
      'Nausea & Stomach Discomfort',
      'Low Energy & Weakness',
      'Travel & Digestive Recovery'
    ],
    faqs: [
      {
        q: 'How do probiotics help after alcohol consumption?',
        a: [
          'Alcohol can disrupt intestinal microbiota and irritate the digestive tract. Spore-forming probiotics like Bacillus clausii help support microbial balance and normal gastrointestinal function during recovery.'
        ]
      },
      {
        q: 'When should I use an oral rehydration & energy powder?',
        a: [
          'Oral rehydration and energy powders are useful during hot weather, physical exertion, or fluid loss to replenish carbohydrates, fluids, zinc, and Vitamin C as directed.'
        ]
      }
    ]
  }
};
