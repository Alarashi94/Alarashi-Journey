// Academy curriculum: stable chapter IDs and order. Content lives per language in ./en.js and ./ar.js.
// A chapter appears only if both languages exist. `reviewed` is set once the chapter has been read and approved;
// until then the app shows a "draft for review" note on the chapter.
// hero = illustration ID in art.jsx; color = theme-aware accent token (styles.css, contrast-checked for light and dark).
// Review: set reviewed: true and lastReviewed: 'YYYY-MM-DD' only after a qualified review (see ACADEMY-REVIEW.md).
export const CHAPTERS = [
  { id: 'energy', hero: 'energy-hero', color: 'var(--academy-energy)', reviewed: false, lastReviewed: null },
  { id: 'protein', hero: 'protein-hero', color: 'var(--academy-protein)', reviewed: false, lastReviewed: null },
  { id: 'labels', hero: 'labels-hero', color: 'var(--academy-labels)', reviewed: false, lastReviewed: null }
];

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
  vz_protein: { title: 'Proteine und Proteinpräparate: Gerade für ältere Menschen wichtig', org: 'Verbraucherzentrale', url: 'https://www.verbraucherzentrale.de/wissen/lebensmittel/ernaehrung-fuer-senioren/proteine-und-proteinpraeparate-gerade-fuer-aeltere-menschen-wichtig-48676' }
};

export const CHAPTER_REFS = {
  energy: ['eu1169_annex14', 'efsa_energy', 'efsa_energy_news', 'aus_energy', 'who_diet'],
  protein: ['efsa_protein_news', 'efsa_protein', 'ec_protein', 'dge_protein', 'issn_protein', 'at_protein', 'vz_protein'],
  labels: ['eu1169', 'youreurope', 'eu1169_annex15', 'eu1169_annex14', 'eu1169_annex1', 'fsai_annex13', 'eu1169_art18', 'eu1169_annex7']
};
