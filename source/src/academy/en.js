import more from './en-more.js';
// Academy — English. Original prose; every number is backed by a reference listed in curriculum.js.
// Section: { id, heading, paragraphs, table?, note?, figures?: [{ asset, alt, caption, labels?, legend? }], refs?: [refKey] }
// Section ids, figure assets and every number must match the Arabic file (checked by tests/academy.test.js).
export default {
  title: 'Nutrition Academy',
  opening: 'Every bite has a story',
  intro: 'A world of knowledge lies behind the food on your table. Follow the journey from ingredients to the body, and discover why each nutrient matters.',
  coverAlt: '',
  chapters: {
    energy: {
      eyebrow: 'Energy',
      title: 'The Energy of Life',
      teaser: 'From your breakfast to your heartbeat: discover how food powers the body.',
      subtitle: 'From the morning’s first bite to the beat of your heart — how food gives us the energy to live.',
      sections: [
        { id: 'opening', heading: 'A morning like any other', paragraphs: [
          'Early in the morning you eat a slice of bread and a little yoghurt, then head into your day. It looks like a simple meal, but behind it runs a world of processes that never stop. Your heart beats, your brain thinks, your muscles get ready to move and your body keeps itself warm.',
          'All of that needs energy — and the calorie is simply a unit that helps us measure and understand it.'
        ] },
        { id: 'what', heading: 'What is it?', refs: ['eu1169_annex14'], paragraphs: [
          'Energy in food is measured in kilocalories (kcal) or kilojoules (kJ). One kilocalorie equals 4.184 kilojoules. EU labels show both, which is why a German label says “Brennwert 1650 kJ / 394 kcal”.',
          'Food energy comes mainly from carbohydrates, protein and fat. For labels, EU law fixes how much energy each gram is counted for:'
        ], figures: [{ asset: 'energy-factors', alt: 'Bar diagram: energy counted per gram on EU labels — carbohydrate 4, protein 4, fat 9, fibre 2, polyols 2.4 kilocalories.', caption: 'One gram of each, drawn to scale. The exact factors are in the table below.',
          labels: { carbs: 'Carbs', protein: 'Protein', fat: 'Fat', fibre: 'Fibre', polyols: 'Polyols', unit: 'kcal counted per gram on EU labels' } }],
          table: { head: ['Per gram', 'kJ', 'kcal'], rows: [['Carbohydrate', '17', '4'], ['Protein', '17', '4'], ['Fat', '37', '9'], ['Alcohol', '29', '7'], ['Fibre', '8', '2'], ['Polyols (sugar alcohols)', '10', '2.4']] },
          note: 'The energy you calculate from protein, carbohydrate and fat can differ from the value printed on the pack — because of fibre, sugar alcohols and other ingredients, and because of rounding. If the gap is large, it is worth checking the label and the values you entered. The label value itself is calculated with fixed factors: an estimate, not exactly the energy your body absorbs.' },
        { id: 'inside', heading: 'Inside your body', refs: ['efsa_energy', 'efsa_energy_news'], paragraphs: [
          'Your body spends energy in three ways: on the work of staying alive at rest — breathing, circulation, the brain, body temperature — on digesting food, and on every movement, from walking to the kitchen to a training session.',
          'Food is not turned into movement on the spot. It is digested, absorbed, used or stored, and drawn on over hours and days.',
          'Scientists estimate daily needs by multiplying the energy used at rest by a “physical activity level”. The European Food Safety Authority (EFSA) uses levels from 1.4 for a mostly sitting lifestyle to 2.0 for a very active one. Same body, different day — different need.'
        ], figures: [{ asset: 'energy-body', alt: 'Simplified illustration of energy use at rest, during digestion and during movement.', caption: 'A simplified picture. How much each part uses differs from person to person and from day to day.',
          labels: { rest: 'At rest', digest: 'Digesting', move: 'Moving' } }] },
        { id: 'why', heading: 'Why it matters', refs: ['who_diet'], paragraphs: [
          'Over weeks and months, body weight follows the balance between the energy you take in and the energy you use. The World Health Organization describes a healthy diet as one where energy intake is in balance with energy expenditure.',
          'Energy is not “good” or “bad”. It is the fuel for thinking, growing, healing, playing with your children and recovering after training.'
        ] },
        { id: 'low', heading: 'When intake stays low', paragraphs: [
          'When intake stays far below needs for a long time, the body draws more and more on its reserves, and it becomes harder to get enough protein, vitamins and minerals. A single lighter day, or a dip on the scales, says little on its own.',
          'Very low intakes, children and teenagers, pregnancy and medical conditions are situations for professional advice, not for an app.'
        ] },
        { id: 'high', heading: 'When intake stays high', paragraphs: [
          'One generous day changes little. When intake stays above needs for a long time, the extra energy is stored, mostly as body fat. Because fat provides 9 kcal per gram instead of 4, fat-rich foods add up faster than their size suggests.'
        ] },
        { id: 'where', heading: 'Where to find it', paragraphs: [
          'Every food with carbohydrate, protein or fat supplies energy. Foods rich in water and fibre — cucumbers, salads, soups, many fruits — provide little energy per bite. Oils, nuts, tahini, butter and pastries provide a lot.',
          'Neither group is forbidden. Knowing which is which simply makes your numbers easier to read.'
        ] },
        { id: 'myth', heading: 'Myth and reality', refs: ['aus_energy'], paragraphs: [
          'Myth: “My calorie target is an exact biological number.”',
          'Reality: it is an estimate. Prediction formulas work for groups; individual needs vary widely with body size, activity, genetics and more. Labels also have tolerances. Treat a target as a starting point, not as a line you must hit to the calorie.'
        ] },
        { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
          'A calorie is a measurement, not a verdict on a meal. Behind the numbers is a living body with needs that can change.'
        ] }
      ]
    },
    protein: {
      eyebrow: 'Protein',
      title: 'The Building Blocks',
      teaser: 'How the protein on your plate becomes enzymes, tissue and defence.',
      subtitle: 'From the table to your cells — a story of building, repair and renewal.',
      sections: [
        { id: 'opening', heading: 'A workshop that never closes', paragraphs: [
          'At every moment your body is renewing its tissues and making the substances it needs for its daily work. At the heart of this permanent workshop is protein.',
          'Imagine amino acids as small building blocks that your body rearranges as it needs: sometimes they become part of a muscle, sometimes part of an enzyme or an antibody. That is why protein matters not only to athletes, but to everyone.'
        ] },
        { id: 'what', heading: 'What is it?', paragraphs: [
          'Proteins are long chains of amino acids. Your body can make some amino acids itself; others — the indispensable (“essential”) amino acids — must come from food.',
          'Protein also provides energy: it is counted as 4 kcal per gram, the same as carbohydrate.'
        ] },
        { id: 'inside', heading: 'Inside your body', refs: ['at_protein'], paragraphs: [
          'During digestion, protein is split into amino acids, which travel in the blood to wherever they are needed. They become building material for cells and tissues, and part of enzymes, hormones, antibodies, blood-clotting factors and transport proteins.',
          'There is plenty of protein in your body — in muscles, organs, skin and blood — but no dedicated store kept in reserve the way fat is stored. Tissues are rebuilt continuously, so a regular supply helps.'
        ], figures: [{ asset: 'protein-amino', alt: 'Simplified diagram: a protein chain is split into amino acids, which are reused to build tissue, enzymes and antibodies.', caption: 'A simplified model. Not all the protein you eat becomes muscle — amino acids go to many jobs, and some are used for energy.',
          labels: { protein: 'Protein in food', amino: 'Amino acids', tissue: 'Tissue', enzyme: 'Enzyme', antibody: 'Antibody', reuse: 'Reused for many jobs' } }] },
        { id: 'why', heading: 'Why it matters', refs: ['issn_protein'], paragraphs: [
          'Protein keeps the everyday machinery running: renewing skin, blood and gut lining, running the enzymes that drive digestion and metabolism, and building the antibodies of the immune system.',
          'Exercise — especially resistance training — and protein intake both stimulate muscle protein building, and they work best together. Training gives the signal; protein provides the material.'
        ], figures: [{ asset: 'protein-functions', alt: 'Three panels: tissue being renewed, an enzyme at work, and an antibody recognising a germ.', caption: 'Three of protein’s many jobs.',
          labels: { renew: 'Renewing tissue', enzyme: 'Enzymes at work', defence: 'Immune defence' } }] },
        { id: 'amount', heading: 'How much?', refs: ['efsa_protein_news', 'dge_protein', 'issn_protein'], paragraphs: [
          'These are reference values for healthy populations, not personal prescriptions:'
        ], table: { head: ['Source', 'Group', 'Reference'], rows: [
          ['EFSA (EU)', 'Adults, incl. older adults', '0.83 g per kg body weight per day'],
          ['DGE (Germany)', 'Adults 19 to under 65', '0.8 g per kg per day'],
          ['DGE (Germany)', 'Adults from 65', '1.0 g per kg per day (estimated value)'],
          ['ISSN (sports science)', 'People who exercise, to build or keep muscle', 'from 1.4 to 2.0 g per kg per day']
        ] }, note: 'Example: at 80 kg, 0.83 g/kg is about 66 g a day. These figures describe populations; your own needs depend on age, body, activity and health. The sports-science range describes people who train regularly; it is not a general target. Your target in Alarashi Journey is your setting — this chapter does not change it.' },
        { id: 'low', heading: 'When intake stays low', refs: ['ec_protein'], paragraphs: [
          'EFSA considers protein intake in Europe to be adequate for most people. When intake stays too low over a long period, the body’s protein balance shifts and muscle mass can be lost.',
          'A day below your target is not a deficiency. Clinical protein deficiency is a medical diagnosis, usually together with a lack of energy and other nutrients.'
        ] },
        { id: 'high', heading: 'When intake stays high', refs: ['efsa_protein_news'], paragraphs: [
          'EFSA did not set an upper limit for protein, and notes that intakes up to twice the reference value are eaten by some active, healthy adults in Europe and are regarded as safe. Having no official limit does not mean any amount is safe.',
          'Amino acids that are not needed for building are broken down; much of their energy is used or stored, so protein still counts toward your energy intake. People with kidney disease or other medical conditions should agree their protein intake with their doctor.'
        ] },
        { id: 'where', heading: 'Where to find it', refs: ['efsa_protein_news'], paragraphs: [
          'In European diets, the main protein sources are meat, grain products and dairy. Eggs, fish, skyr and quark, lentils, chickpeas, beans and peas are rich sources too — think hummus, ful medames or a lentil soup.',
          'Different plant proteins complement each other: grains and pulses together cover each other’s gaps in amino acids.'
        ] },
        { id: 'myth', heading: 'Myth and reality', paragraphs: [
          'Myth: “The more protein I eat, the more muscle I build.”',
          'Reality: muscle grows from the training signal plus enough protein. Beyond what the body can use for building, more protein mainly adds energy. Consistency over weeks matters more than one huge shake.'
        ] },
        { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
          'Protein is one of the body’s building materials, not a contest for the largest number. Its role belongs within an adequate, varied diet.'
        ] }
      ]
    },
    labels: {
      eyebrow: 'Food labels',
      title: 'Beyond the Label',
      teaser: 'Learn the small print on the back of the pack — and what it really tells you.',
      subtitle: 'How to read the language of the pack — and discover what it tells you about your food.',
      sections: [
        { id: 'opening', heading: 'Two packs, two different stories', paragraphs: [
          'You stand at the shelf holding two desserts. The first says 152 kcal, the second only 98. At first glance the second looks lighter — but do the numbers tell the whole story?',
          'The answer may lie in the weight of the pack, the size of a portion, or the way the values are presented. This is where our journey into the small print on the back of every product begins.'
        ] },
        { id: 'compare', heading: 'Compare on the same basis', refs: ['youreurope'], paragraphs: [
          'In this made-up example, the first dessert is a 200 g cup and its 152 kcal are for the whole cup. The second is a 125 g cup with 98 kcal for the whole cup.',
          'Per 100 g, the first has 76 kcal and the second about 78 kcal — almost the same. The second number was smaller only because the cup is smaller. Compare per 100 g; decide by the amount you actually eat.'
        ], figures: [{ asset: 'labels-compare', alt: 'Two dessert cups: 200 grams with 152 kcal per cup, 76 kcal per 100 grams; 125 grams with 98 kcal per cup, about 78 kcal per 100 grams.', caption: 'Made-up example with calculated values.',
          labels: { a: 'Dessert A', b: 'Dessert B', aPack: '152 kcal per cup', bPack: '98 kcal per cup', aPer100: '76 kcal per 100 g', bPer100: '≈ 78 kcal per 100 g' } }] },
        { id: 'shelf', heading: 'From the shelf to a comparison', refs: ['youreurope'], action: 'compare', paragraphs: [
          'Two similar puddings sit side by side. First find the label’s reference amount, so you compare like with like. Then look at what matters to you, such as protein or fibre.',
          'Protein per 100 kcal describes how much protein comes with the energy — it does not rank how healthy a food is overall. A blank fibre field is not evidence that there is none. And when you think about a real meal, use the portion you actually eat.'
        ], table: { head: ['Made-up label', 'Calculation', 'Result'], rows: [['8 g protein per 100 g', '8 × 150 ÷ 100', '12 g protein in a 150 g portion']] },
          note: 'A calculation, not a recommendation. In Alarashi Journey you can put two or three of your own products side by side in My foods → Compare.' },
        { id: 'what', heading: 'What must be on the label?', refs: ['youreurope', 'eu1169'], paragraphs: [
          'For most pre-packed foods in the EU, the nutrition declaration must show: energy, fat, saturates, carbohydrate, sugars, protein and salt. Fibre, vitamins and some other nutrients may be added voluntarily.',
          'German labels use these terms:'
        ], table: { head: ['On the label', 'Meaning'], rows: [
          ['Brennwert', 'Energy (kJ / kcal)'], ['Fett', 'Fat'], ['davon gesättigte Fettsäuren', 'of which saturates'],
          ['Kohlenhydrate', 'Carbohydrate'], ['davon Zucker', 'of which sugars'], ['Ballaststoffe', 'Fibre (voluntary)'],
          ['Eiweiß', 'Protein'], ['Salz', 'Salt'], ['Nettofüllmenge', 'Net quantity of the pack']
        ] } },
        { id: 'anatomy', heading: 'Reading a label, line by line', refs: ['eu1169_annex15'], paragraphs: [
          'Values must be given per 100 g or per 100 ml, so any two products can be compared directly. Many packs also give values per portion — but the portion is chosen by the manufacturer and may not be what you eat.'
        ], figures: [{ asset: 'labels-anatomy', alt: 'A made-up German nutrition table for biscuits, with numbered markers for energy, fat, carbohydrate, sugars, protein, salt and the pack size.', caption: 'A made-up label for biscuits. Its values are consistent with the EU conversion factors.',
          legend: ['Energy in kJ and kcal, per 100 g', 'Fat — the line below shows how much of it is saturated', 'Carbohydrate, including sugars', 'Sugars: all sugars, natural or added', 'Protein', 'Salt (sodium × 2.5)', 'Pack size and the manufacturer’s portion'] }],
          note: 'That is exactly how Alarashi Journey works: it stores the per-100 values once, and your own portions (“1 cup = 200 g”) do the maths each time.' },
        { id: 'salt', heading: 'Salt and sugars', refs: ['eu1169_annex1'], paragraphs: [
          'The “salt” value is not measured salt: by law it is the sodium content multiplied by 2.5. So 0.4 g sodium appears as 1 g salt.',
          '“Sugars” means all sugars in the product — including those that occur naturally, such as lactose in milk or fructose in fruit. The table cannot tell you how much was added or counts as “free sugars”; the ingredient list can give clues, nothing more.'
        ] },
        { id: 'ri', heading: 'The percentages (“RI”)', refs: ['fsai_annex13'], paragraphs: [
          'Some packs show “% of reference intake”. These percentages refer to one fixed average adult (8400 kJ / 2000 kcal), set in EU law — not to you:'
        ], table: { head: ['Nutrient', 'Reference intake'], rows: [['Energy', '8400 kJ / 2000 kcal'], ['Fat', '70 g'], ['Saturates', '20 g'], ['Carbohydrate', '260 g'], ['Sugars', '90 g'], ['Protein', '50 g'], ['Salt', '6 g']] },
          note: 'Your own targets in Alarashi Journey may be very different — or you may have none at all.' },
        { id: 'ingredients', heading: 'The ingredient list', refs: ['eu1169_art18', 'eu1169_annex7'], paragraphs: [
          'Ingredients are generally listed in descending order of weight at the time they were used, with some exceptions — for example, ingredients making up less than 2% of the finished product may be listed after the others in any order, and added water is counted by its weight in the finished product. The first ingredient is the largest — which does not mean it makes up most of the product.'
        ] },
        { id: 'myth', heading: 'Myth and reality', paragraphs: [
          'Myth: “If fibre isn’t on the label, the product has none.”',
          'Reality: fibre is voluntary on EU labels. Missing means unknown, not zero. That is why Alarashi Journey keeps empty fields as “unknown” and marks totals as incomplete instead of counting them as 0.'
        ] },
        { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
          'Compare per 100 g, decide by your portion. Read salt as sodium × 2.5, remember that “sugars” includes natural sugars, and that the percentages describe an average adult — your targets are your own.'
        ] }
      ]
    }
  ,...more
  }
};
