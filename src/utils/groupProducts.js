// src/utils/groupProducts.js
// Simple utility to group the product list into the top‑level categories you defined.
// It uses keyword matching on the product name and genericName. Feel free to adjust
// the matching rules to suit your catalogue.
import { productCategories } from "../data/productCategories.js";

export function groupProducts(products) {
  // Initialise empty arrays for every category
  const groups = {};
  productCategories.forEach((cat) => (groups[cat] = []));

  products.forEach((p) => {
    const searchable = `${p.name} ${p.genericName}`.toLowerCase();
    // Order matters – first match wins
    if (searchable.includes("women")) groups["Women Health"].push(p);
    else if (searchable.includes("ren") || searchable.includes("renal")) groups["Renal"].push(p);
    else if (searchable.includes("obesity")) groups["Obesity"].push(p);
    else if (searchable.includes("immun")) groups["Immunity"].push(p);
    else if (searchable.includes("child")) groups["Children"].push(p);
    else if (searchable.includes("bone") || searchable.includes("cognitive")) groups["Bone Cognitive"].push(p);
    else if (searchable.includes("diabet")) groups["Diabetics"].push(p);
    else if (searchable.includes("sport")) groups["Sports"].push(p);
    else if (searchable.includes("strain") || searchable.includes("prebiotic")) groups["Strains Research"].push(p);
    else if (searchable.includes("well") || searchable.includes("nutrition")) groups["Wellness"].push(p);
    else groups["Women Health"].push(p); // fallback bucket
  });
  return groups;
}

