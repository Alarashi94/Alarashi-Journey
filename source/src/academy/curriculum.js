// Academy curriculum: stable chapter IDs and order. Content lives per language in ./en.js and ./ar.js (+ *-more.js).
// A chapter appears only if both languages exist AND its status is 'published'.
// status: 'writing' | 'factual_check' | 'editorial_check' | 'published' (unpublished chapters stay in source, off the landing page).
// sourcesChecked: the real date the chapter's claims were checked against its references (see ACADEMY-REVIEW.md) — never a build date.
// clinicalReview: stays null unless a qualified nutrition professional has actually reviewed the chapter.
// hero = illustration ID in art.jsx; color = theme-aware accent token (styles.css, contrast-checked for light and dark).
const C = (id, color) => ({ id, hero: id + '-hero', color: `var(--academy-${color})`, status: 'published', sourcesChecked: '2026-12-19', clinicalReview: null });
export const CHAPTERS = [
  C('energy', 'energy'), C('carbohydrates', 'carbs'), C('protein', 'protein'), C('fats', 'fats'), C('fibre', 'fibre'),
  C('salt', 'salt'), C('sugar', 'sugar'), C('micronutrients', 'micro'), C('hydration', 'water'), C('labels', 'labels')
];
// "Continue exploring": two related chapters for each chapter.
export const RELATED = {
  energy: ['carbohydrates', 'fats'], carbohydrates: ['fibre', 'sugar'], protein: ['energy', 'micronutrients'],
  fats: ['energy', 'micronutrients'], fibre: ['carbohydrates', 'hydration'], salt: ['labels', 'hydration'],
  sugar: ['carbohydrates', 'labels'], micronutrients: ['protein', 'salt'], hydration: ['salt', 'fibre'], labels: ['sugar', 'salt']
};

// Shared references (titles are proper names and stay in their original language).
export const REFS = {
  eu1169: { title: 'Regulation (EU) No 1169/2011 on the provision of food information to consumers (consolidated text)', org: 'EUR-Lex', url: 'https://eur-lex.europa.eu/eli/reg/2011/1169/2026-08-18' },
  eu1169_annex14: { title: 'Regulation (EU) No 1169/2011, Annex XIV — conversion factors for the calculation of energy', org: 'legislation.gov.uk (copy of the EU text)', url: 'https://legislation.gov.uk/eur/2011/1169/annex/XIV/data.pdf' },
  eu1169_annex15: { title: 'Regulation (EU) No 1169/2011, Annex XV — expression and presentation of the nutrition declaration', org: 'legislation.gov.uk (copy of the EU text)', url: 'https://legislation.gov.uk/eur/2011/1169/annex/XV/data.pdf' },
  eu1169_annex1: { title: 'Regulation (EU) No 1169/2011, Annex I — specific definitions (salt, protein, sugars)', org: 'legislation.gov.uk (copy of the EU text)', url: 'https://legislation.gov.uk/eur/2011/1169/annex/I/2020-12-31' },
  eu1169_annex7: { title: 'Regulation (EU) No 1169/2011, Annex VII — indication and designation of ingredients (Part A: order of ingredients)', org: 'legislation.gov.uk (copy of the EU text)', url: 'https://www.legislation.gov.uk/eur/2011/1169/annex/VII' },
  eu1169_art18: { title: 'Regulation (EU) No 1169/2011, Article 18 — list of ingredients', org: 'legislation.gov.uk (copy of the EU text)', url: 'https://www.legislation.gov.uk/eur/2011/1169/article/18/data.htm' },
  fsai_annex13: { title: 'FIC Annex XIII — reference intakes (Part B: energy and selected nutrients, adults)', org: 'Food Safety Authority of Ireland', url: 'https://www.fsai.ie/training/nutrition_labelling/story_content/external_files/ANNEX%20XIII.pdf' },
  youreurope: { title: 'Nutrition declaration — mandatory and voluntary information', org: 'Your Europe (European Union)', url: 'https://europa.eu/youreurope/business/product-requirements/food-labelling/nutrition-declaration/index_en.htm' },
  efsa_energy: { title: 'Scientific Opinion on Dietary Reference Values for energy. EFSA Journal 2013;11(1):3005', org: 'EFSA', url: 'https://efsa.europa.eu/en/efsajournal/pub/3005' },
  efsa_energy_news: { title: 'EFSA publishes advice on dietary reference values for energy (news, 10 January 2013)', org: 'EFSA', url: 'https://www.efsa.europa.eu/en/press/news/130110' },
  aus_energy: { title: 'Nutrient Reference Values — Dietary energy', org: 'Australian Government, NHMRC', url: 'https://eatforhealth.gov.au/nutrient-reference-values/nutrients/dietary-energy' },
  who_diet: { title: 'Healthy diet — fact sheet', org: 'World Health Organization', url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet' },
  efsa_protein_news: { title: 'EFSA sets population reference intakes for protein (news, 9 February 2012)', org: 'EFSA', url: 'https://www.efsa.europa.eu/en/press/news/120209' },
  efsa_protein: { title: 'Scientific Opinion on Dietary Reference Values for protein. EFSA Journal 2012;10(2):2557', org: 'EFSA', url: 'https://doi.org/10.2903/j.efsa.2012.2557' },
  ec_protein: { title: 'Dietary recommendations for protein intake for adults and older adults', org: 'European Commission — Knowledge for Policy', url: 'https://knowledge4policy.ec.europa.eu/health-promotion-knowledge-gateway/dietary-protein-intake-adults-3_en' },
  dge_protein: { title: 'Wie viel Protein brauchen wir? DGE veröffentlicht neue Referenzwerte für Protein (press release 08/2017)', org: 'Deutsche Gesellschaft für Ernährung (DGE)', url: 'https://www.dge.de/fileadmin/dok/presse/meldungen/2011-2018/DGE-Pressemeldung-aktuell-08-2017-Referenzwert-Protein.pdf' },
  issn_protein: { title: 'Jäger R. et al. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20', org: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/28642676/' },
  at_protein: { title: 'Eiweiß (Protein)', org: 'Österreichisches Gesundheitsportal (gesundheit.gv.at)', url: 'https://www.gesundheit.gv.at/leben/ernaehrung/info/eiweiss.html' },
  vz_protein: { title: 'Proteine und Proteinpräparate: Gerade für ältere Menschen wichtig', org: 'Verbraucherzentrale', url: 'https://www.verbraucherzentrale.de/wissen/lebensmittel/ernaehrung-fuer-senioren/proteine-und-proteinpraeparate-gerade-fuer-aeltere-menschen-wichtig-48676' },
  // ---- added v0.7 (R-numbers refer to the Academy Completion specification's registry) ----
  who_carbs: { title: 'Carbohydrate intake for adults and children: WHO guideline (2023)', org: 'World Health Organization', url: 'https://www.who.int/publications/i/item/9789240073593' }, // R1
  niddk_digest: { title: 'Your Digestive System & How It Works', org: 'NIDDK, National Institutes of Health', url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works' }, // R2
  medline_carbs: { title: 'Carbohydrates', org: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/carbohydrates.html' }, // R3
  who_fats: { title: 'Saturated fatty acid and trans-fatty acid intake for adults and children: WHO guideline (2023)', org: 'World Health Organization', url: 'https://www.who.int/publications/i/item/9789240073630' }, // R4
  niddk_constipation: { title: 'Eating, Diet, & Nutrition for Constipation', org: 'NIDDK, National Institutes of Health', url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/eating-diet-nutrition' }, // R6
  who_sodium: { title: 'Sodium reduction — fact sheet', org: 'World Health Organization', url: 'https://www.who.int/news-room/fact-sheets/detail/salt-reduction' }, // R7
  medline_hypona: { title: 'Low blood sodium', org: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/ency/article/000394.htm' }, // R8
  who_sugars: { title: 'Guideline: sugars intake for adults and children (2015)', org: 'World Health Organization', url: 'https://www.who.int/publications/i/item/9789241549028' }, // R9/R10
  eu_labelling: { title: 'Nutrition labelling', org: 'European Commission, Food Safety', url: 'https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation/nutrition-labelling_en' }, // R12
  ods_iron: { title: 'Iron — Fact Sheet for Consumers', org: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/Iron-Consumer/' }, // R14
  ods_calcium: { title: 'Calcium — Fact Sheet for Consumers', org: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/Calcium-Consumer/' }, // R15
  ods_vitd: { title: 'Vitamin D — Fact Sheet for Consumers', org: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/VitaminD-Consumer/' }, // R16
  ods_potassium: { title: 'Potassium — Fact Sheet for Consumers', org: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/Potassium-Consumer/' }, // R17
  ods_b12: { title: 'Vitamin B12 — Fact Sheet for Consumers', org: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/' }, // R18
  ods_magnesium: { title: 'Magnesium — Fact Sheet for Consumers', org: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/Magnesium-Consumer/' }, // R19
  efsa_water: { title: 'Scientific Opinion on Dietary Reference Values for water. EFSA Journal 2010;8(3):1459', org: 'EFSA', url: 'https://doi.org/10.2903/j.efsa.2010.1459' }, // R20 (water section)
  nhs_dehydration: { title: 'Dehydration', org: 'NHS (United Kingdom)', url: 'https://www.nhs.uk/conditions/dehydration/' }, // R21
  medline_fluid: { title: 'Fluid imbalance', org: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/ency/article/001187.htm' }, // R22 (page actually checked)
  medline_fats: { title: 'Dietary fats explained', org: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/ency/patientinstructions/000104.htm' }, // R24
  k4p_salt: { title: 'Dietary salt/sodium', org: 'European Commission — Knowledge for Policy', url: 'https://knowledge4policy.ec.europa.eu/health-promotion-knowledge-gateway/dietary-saltsodium_en' }, // R25
  efsa_fats: { title: 'Scientific Opinion on Dietary Reference Values for fats. EFSA Journal 2010;8(3):1461', org: 'EFSA', url: 'https://doi.org/10.2903/j.efsa.2010.1461' },
  efsa_carbs: { title: 'Scientific Opinion on Dietary Reference Values for carbohydrates and dietary fibre. EFSA Journal 2010;8(3):1462', org: 'EFSA', url: 'https://doi.org/10.2903/j.efsa.2010.1462' },
  efsa_carbs_news: { title: 'EFSA sets European dietary reference values for nutrient intakes (news, 26 March 2010)', org: 'EFSA', url: 'https://www.efsa.europa.eu/en/press/news/nda100326' },
  who_salt_sub: { title: 'Use of lower-sodium salt substitutes: WHO guideline (2025)', org: 'World Health Organization', url: 'https://www.who.int/publications/i/item/9789240105591' },
  msd_overhydration: { title: 'Overhydration', org: 'MSD Manual, Consumer Version', url: 'https://www.msdmanuals.com/home/kidney-disorders/water-balance/overhydration' }
};

export const CHAPTER_REFS = {
  energy: ['eu1169_annex14', 'efsa_energy', 'efsa_energy_news', 'aus_energy', 'who_diet'],
  carbohydrates: ['niddk_digest', 'medline_carbs', 'who_carbs', 'who_diet', 'who_sugars'],
  fats: ['medline_fats', 'efsa_fats', 'niddk_digest', 'who_fats'],
  fibre: ['efsa_carbs', 'niddk_digest', 'niddk_constipation', 'eu_labelling', 'efsa_carbs_news'],
  salt: ['k4p_salt', 'who_sodium', 'eu1169_annex1', 'medline_hypona', 'who_salt_sub', 'ods_potassium'],
  sugar: ['eu1169_annex1', 'who_sugars', 'who_diet', 'eu_labelling'],
  micronutrients: ['ods_iron', 'ods_calcium', 'ods_vitd', 'ods_b12', 'ods_potassium', 'ods_magnesium'],
  hydration: ['medline_fluid', 'efsa_water', 'nhs_dehydration', 'msd_overhydration'],
  protein: ['efsa_protein_news', 'efsa_protein', 'ec_protein', 'dge_protein', 'issn_protein', 'at_protein', 'vz_protein'],
  labels: ['eu1169', 'youreurope', 'eu1169_annex15', 'eu1169_annex14', 'eu1169_annex1', 'fsai_annex13', 'eu1169_art18', 'eu1169_annex7']
};
