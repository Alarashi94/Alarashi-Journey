// Academy — English, chapters 4–10 (added in v0.7). Same structure and rules as en.js.
// Every claim is mapped to a reference in curriculum.js; see ACADEMY-REVIEW.md for the source-check log.
export default {
  carbohydrates: {
    eyebrow: 'Carbohydrates',
    title: 'Energy in Every Bite',
    teaser: 'From a loaf of bread to a moving muscle, follow the journey of carbohydrates.',
    subtitle: 'Bread, oats, rice and fruit look nothing alike — yet many share one family of nutrients.',
    sections: [
      { id: 'opening', heading: 'The morning journey', paragraphs: [
        'Bread, oats, rice and fruit may look entirely different. Yet many share a family of nutrients called carbohydrates.',
        'After a meal, the journey of those nutrients continues long after the plate is empty.'
      ] },
      { id: 'inside', heading: 'From table to cell', refs: ['niddk_digest', 'medline_carbs'], paragraphs: [
        'Digestion breaks most digestible carbohydrates into simple sugars, including glucose. Glucose travels through the blood and can be used by cells.',
        'The liver and muscles also store glucose in a form called glycogen. Think of glycogen as a reserve the body can draw on later, rather than a second kind of food.',
        'Dietary fibre takes a different path: it is not digested in the small intestine and travels on to the large intestine.'
      ], figures: [{ asset: 'carbohydrates-journey', alt: 'Simplified diagram: starch and sugars from bread and fruit are broken into glucose, which travels in the blood to cells and is partly stored in the liver and muscles. Fibre continues separately to the large intestine.', caption: 'A simplified journey: glucose can be used by cells or stored for later. Fibre takes its own route.',
        labels: { food: 'Starch & sugars', glucose: 'Glucose', blood: 'In the blood', cells: 'Used by cells', store: 'Stored in liver & muscles', fibre: 'Fibre continues to the large intestine' } }] },
      { id: 'more', heading: 'More than a number', refs: ['who_carbs', 'who_diet'], paragraphs: [
        'Starch, sugars and dietary fibre have different properties. Whole grains, beans, lentils, fruit and vegetables offer a range of nutrients and often fibre as well.',
        'Two foods with the same carbohydrate figure need not have the same nutritional qualities or effects. The type of food and the rest of the meal matter.'
      ] },
      { id: 'balance', heading: 'When balance changes', refs: ['who_carbs', 'who_sugars'], paragraphs: [
        'Changing how much carbohydrate you eat changes the mix of fuel available to the body. Eating less of it can also mean less fibre and variety, if whole grains, pulses and fruit are dropped without suitable alternatives.',
        'Frequent high intake of free sugars raises different questions from eating whole fruit or legumes. Medical conditions can change how these foods are best managed — that is a conversation for a professional.'
      ] },
      { id: 'myth', heading: 'Myth and reality', paragraphs: [
        'Myth: “All carbohydrates are just sugar, so they should be avoided.”',
        'Reality: that treats very different foods as identical. The quality of the carbohydrate and the overall pattern of eating matter more than this simple label.'
      ] },
      { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
        'A carbohydrate figure tells part of the story. The food carrying it tells much more.'
      ] }
    ]
  },
  fats: {
    eyebrow: 'Fats',
    title: 'The Other Side of Fats',
    teaser: 'Discover why a nutrient often feared has essential jobs in the body.',
    subtitle: 'A spoon of olive oil, a handful of nuts — and a story that reaches every cell.',
    sections: [
      { id: 'opening', heading: 'A spoon of olive oil', paragraphs: [
        'At the table, a little olive oil brings together the flavours of a salad.',
        'Fat is often discussed only in terms of energy, yet its story also belongs to every living cell.'
      ] },
      { id: 'inside', heading: 'Inside the body', refs: ['medline_fats', 'efsa_fats', 'niddk_digest'], paragraphs: [
        'Dietary fats provide energy and help build the membranes around every cell. Some fatty acids cannot be made by the body and must come from food.',
        'Fat also helps the body absorb the fat-soluble vitamins A, D, E and K. During digestion, fats are broken into fatty acids and glycerol that can be absorbed.'
      ], figures: [{ asset: 'fats-roles', alt: 'Three small panels: a cell surrounded by its membrane, droplets carrying vitamins A, D, E and K, and three separate jars labelled unsaturated, saturated and trans fats.', caption: 'Fats support cell structures and vitamin absorption as well as supplying energy. A conceptual drawing, not an anatomical one.',
        labels: { membrane: 'Cell membranes', vitamins: 'Vitamins A · D · E · K', families: 'Three families', unsat: 'Unsaturated', sat: 'Saturated', trans: 'Trans' } }] },
      { id: 'family', heading: 'The family of fats', refs: ['medline_fats', 'who_fats'], paragraphs: [
        'Unsaturated fats are found in foods such as olive oil, nuts and seeds. Saturated fats occur in foods including butter and some dairy products.',
        'Trans fats are a separate group; industrially produced trans fats are a public-health concern. Most foods contain several types of fat at once.'
      ] },
      { id: 'balance', heading: 'When balance changes', refs: ['who_fats', 'efsa_fats'], paragraphs: [
        'Very little dietary fat can make it harder to cover essential fatty acids and some vitamins. Over the long term, eating patterns high in saturated and trans fats are linked to a higher risk of heart and blood-vessel disease.',
        'Replacing some saturated fats with unsaturated ones is different from removing fat altogether. And a single meal does not decide anyone’s health.'
      ] },
      { id: 'myth', heading: 'Myth and reality', paragraphs: [
        'Myth: “Fat-free always means healthier.”',
        'Reality: the overall make-up of a food and its role in the meal matter. A lower total-fat number on its own is not a health rating.'
      ] },
      { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
        'Fat has a place at the table. Its type, variety and context are worth understanding.'
      ] }
    ]
  },
  fibre: {
    eyebrow: 'Dietary fibre',
    title: 'The Quiet Companion',
    teaser: 'Meet the quiet component of food that supports the digestive journey.',
    subtitle: 'A bowl of lentils holds more than its calories — including a companion that travels further.',
    sections: [
      { id: 'opening', heading: 'A bowl of lentil soup', paragraphs: [
        'A warm bowl of lentils contains more than the numbers on a familiar tracking screen.',
        'Fibre often receives less attention, yet it contributes to the way the digestive system works.'
      ] },
      { id: 'inside', heading: 'An unusual nutrient', refs: ['efsa_carbs', 'niddk_digest'], paragraphs: [
        'Dietary fibre is made of parts of plant foods that resist digestion in the small intestine and pass on to the large intestine.',
        'Some fibres hold water or form a gel; others add bulk. Bacteria in the large intestine can break down certain fibres. These different properties help explain why fibre sources do not all act alike.'
      ], figures: [{ asset: 'fibre-gut', alt: 'Simplified gut drawn as a winding path with three separate stops: fibre holding water, fibre adding bulk, and gut bacteria breaking down some fibre in the large intestine.', caption: 'Different fibres have different properties; gut bacteria can use some of them. A conceptual drawing.',
        labels: { water: 'Holds water', bulk: 'Adds bulk', microbes: 'Used by gut bacteria', small: 'Small intestine', large: 'Large intestine' } }] },
      { id: 'where', heading: 'Where to find it', refs: ['niddk_constipation', 'eu_labelling'], paragraphs: [
        'Whole-grain bread, oats, chickpeas, beans, vegetables, fruit, nuts and seeds can all contribute fibre.',
        'The pack may not list fibre at all: on ordinary EU nutrition declarations it is voluntary. A blank does not mean zero.'
      ] },
      { id: 'balance', heading: 'When balance changes', refs: ['niddk_constipation', 'efsa_carbs_news'], paragraphs: [
        'Eating little fibre can contribute to constipation, and in adults higher fibre intakes are associated with health benefits.',
        'A sudden large increase may bring bloating or discomfort. Adding fibre a little at a time and drinking enough fluids helps the body adjust. People with digestive conditions may need individual advice.'
      ] },
      { id: 'myth', heading: 'Myth and reality', paragraphs: [
        'Myth: “Fibre only matters if you are constipated.”',
        'Reality: fibre has wider roles in the gut and in the quality of what we eat; its value is not limited to one symptom.'
      ] },
      { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
        'The journey of food does not end at absorption. Fibre reminds us that the digestive system has its own needs.'
      ] }
    ]
  },
  salt: {
    eyebrow: 'Salt & sodium',
    title: 'A Delicate Balance',
    teaser: 'A small mineral with a surprising role in the body’s everyday balance.',
    subtitle: 'A pinch on the table — and a mineral at work in every nerve and muscle.',
    sections: [
      { id: 'opening', heading: 'A familiar pinch', refs: ['k4p_salt'], paragraphs: [
        'Salt is in the kitchen — and in foods that do not always taste noticeably salty. Bread, cheese, preserved foods, sauces and ready meals can contain very different amounts.',
        'The label helps reveal what taste alone cannot.'
      ] },
      { id: 'inside', heading: 'Salt and sodium', refs: ['who_sodium', 'eu1169_annex1', 'k4p_salt'], paragraphs: [
        'Table salt is mainly sodium chloride. Sodium is an essential mineral that helps keep body fluids in balance and is needed for nerve signals and normal cell function.',
        'Salt and sodium are not the same quantity. EU labels show salt calculated as sodium × 2.5 — so 400 mg of sodium appears as 1 g of salt.'
      ], figures: [{ asset: 'salt-balance', alt: 'Left: a conceptual drawing of sodium helping to balance fluids and carry nerve signals. Right: a calculation card showing 400 milligrams of sodium multiplied by 2.5 equals 1 gram of salt.', caption: 'Sodium takes part in fluid balance and nerve signals; on EU labels, salt = sodium × 2.5.',
        labels: { fluid: 'Fluid balance', nerve: 'Nerve signals', calc: 'On the label', sodium: '400 mg sodium', times: '× 2.5', salt: '= 1 g salt' } }] },
      { id: 'balance', heading: 'When balance changes', refs: ['who_sodium', 'medline_hypona'], paragraphs: [
        'Persistently high sodium intake can raise blood pressure and increase the risk of heart and blood-vessel disease.',
        'Low blood sodium is a medical issue in its own right — not simply a sign that someone ate too little salt. Illness, some medicines and fluid imbalance can be involved. People with specific conditions may need professional guidance.'
      ] },
      { id: 'closer', heading: 'A closer look', refs: ['k4p_salt', 'who_salt_sub', 'ods_potassium'], paragraphs: [
        'Compare similar foods on the same basis (per 100 g), then think about the portion you actually eat and the rest of the meal.',
        'Iodised salt can supply iodine — which does not mean more salt is needed. Potassium-based salt substitutes are not suitable for everyone, especially people with kidney disease or taking certain medicines.'
      ] },
      { id: 'myth', heading: 'Myth and reality', refs: ['k4p_salt'], paragraphs: [
        'Myth: “Sea salt is different enough to solve the sodium question.”',
        'Reality: salts can differ in texture and in traces of other minerals, but ordinary sea salt is still mostly sodium chloride.'
      ] },
      { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
        'Salt is neither an enemy nor a cure. Understanding sodium helps us read foods with perspective.'
      ] }
    ]
  },
  sugar: {
    eyebrow: 'Sugars',
    title: 'Sweetness in Balance',
    teaser: 'The difference between sweetness, sugar on a label and the whole food.',
    subtitle: 'An apple and a glass of juice may taste alike — but they tell different stories.',
    sections: [
      { id: 'opening', heading: 'An apple and a glass of juice', paragraphs: [
        'Both can taste sweet. But a whole apple carries fibre and a physical structure that juice does not keep in the same form.',
        'Sweetness alone cannot describe what a food offers.'
      ] },
      { id: 'terms', heading: 'Three terms that matter', refs: ['eu1169_annex1', 'who_sugars', 'who_diet'], paragraphs: [
        'Total sugars include sugars naturally present in a food and those added to it. Added sugars are put in during processing or cooking.',
        'The World Health Organization’s “free sugars” include added sugars plus the sugars in honey, syrups, fruit juices and juice concentrates. They do not include sugars inside whole fruit or the sugars naturally present in milk.'
      ], figures: [{ asset: 'sugar-types', alt: 'Nested circles: the large circle is total sugars; inside it, free sugars; inside that, added sugars. Honey and juice sit in free sugars; a whole apple and a glass of milk sit in total sugars but outside free sugars.', caption: 'Free sugars are part of total sugars; the label alone usually cannot tell them apart. The circles show definitions, not amounts.',
        labels: { total: 'Total sugars', free: 'Free sugars', added: 'Added sugars', honey: 'Honey, juice, syrups', fruit: 'Whole fruit', milk: 'Milk' } }] },
      { id: 'balance', heading: 'When balance changes', refs: ['who_sugars'], paragraphs: [
        'Frequent high intake of free sugars is linked to tooth decay and can crowd out foods that bring other nutrients.',
        'Eating fewer free sugars is not the same as giving up fruit, milk or all carbohydrates. One day’s number does not diagnose anything; people with diabetes or other conditions need individual guidance.'
      ] },
      { id: 'label', heading: 'Read the label carefully', refs: ['eu_labelling', 'eu1169_annex1'], paragraphs: [
        '“Davon Zucker” on an EU label means total sugars — not added or free sugars. The ingredient list may reveal added sweet ingredients but usually does not say how much.',
        'That is why the sugar field in Alarashi Journey is total sugars. It is not a free-sugar tracker.'
      ] },
      { id: 'myth', heading: 'Myth and reality', refs: ['who_sugars'], paragraphs: [
        'Myth: “Honey isn’t sugar because it’s natural.”',
        'Reality: its origin may differ, but the sugars in honey count as free sugars.'
      ] },
      { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
        'Make room for understanding sweetness without guilt — and look beyond a single sugar figure.'
      ] }
    ]
  },
  micronutrients: {
    eyebrow: 'Vitamins & minerals',
    title: 'Small Nutrients, Mighty Roles',
    teaser: 'Nutrients we need in small amounts, with roles that reach far beyond the plate.',
    subtitle: 'From a drop of blood to the strength of a bone — tiny amounts, essential work.',
    sections: [
      { id: 'opening', heading: 'A meal full of unseen details', paragraphs: [
        'A table with lentils, yoghurt, vegetables and fish brings more than protein, fat and carbohydrate.',
        'Vitamins and minerals are needed in far smaller amounts, but they help the body perform tasks it cannot do without.'
      ] },
      { id: 'roles', heading: 'Six examples', refs: ['ods_iron', 'ods_calcium', 'ods_vitd', 'ods_b12', 'ods_potassium', 'ods_magnesium'], paragraphs: [
        'Here are six of them, each with one important role and a few familiar foods. They are examples, not complete lists — amounts vary from food to food.'
      ], table: { head: ['Nutrient', 'One important role', 'Familiar food examples'], rows: [
        ['Iron', 'Helps red blood cells carry oxygen', 'Lentils, beans, meat'],
        ['Calcium', 'Bones, muscles and nerves', 'Yoghurt, milk, calcium-fortified alternatives'],
        ['Vitamin D', 'Helps the body absorb calcium', 'Oily fish, fortified foods'],
        ['Vitamin B12', 'Keeps blood and nerve cells healthy', 'Eggs, dairy, fish, meat, fortified foods'],
        ['Potassium', 'Muscles, nerves, heart and kidneys', 'Potatoes, lentils, bananas'],
        ['Magnesium', 'Enzymes, muscles and nerves', 'Nuts, legumes, whole grains']
      ] }, figures: [{ asset: 'micronutrients-roles', alt: 'Six small icons: a red blood cell for iron, a bone for calcium, a bone with an arrow of absorption for vitamin D, a nerve cell for vitamin B12, a heart and muscle for potassium, and gears for magnesium’s enzyme work.', caption: 'Vitamins and minerals support many different systems. A conceptual drawing.',
        labels: { iron: 'Iron', calcium: 'Calcium', vitd: 'Vitamin D', b12: 'Vitamin B12', potassium: 'Potassium', magnesium: 'Magnesium' } }] },
      { id: 'balance', heading: 'When balance changes', refs: ['ods_iron', 'ods_b12', 'ods_vitd'], paragraphs: [
        'Getting or absorbing too little over time can lead to deficiency. For example, iron deficiency can lead to anaemia, and vitamin B12 deficiency can damage nerves.',
        'Too much of some nutrients can also be harmful — usually from high-dose supplements rather than food. More is not always better.'
      ] },
      { id: 'supplements', heading: 'Understanding before supplementing', refs: ['ods_b12', 'ods_iron'], paragraphs: [
        'A food diary, a single symptom or a missing label value cannot diagnose a deficiency.',
        'Testing and advice matter especially for persistent symptoms, pregnancy, medical conditions, medicines that interact with nutrients, or eating patterns with particular nutrient risks.'
      ] },
      { id: 'myth', heading: 'Myth and reality', paragraphs: [
        'Myth: “A multivitamin makes a varied diet unnecessary.”',
        'Reality: supplements cannot reproduce everything food provides. They can have real roles — which depend on each person’s needs.'
      ] },
      { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
        'Small amounts, big effects. A varied table is a reminder that nutrition is more than the numbers we track.'
      ] }
    ]
  },
  hydration: {
    eyebrow: 'Water',
    title: 'The Secret of Life',
    teaser: 'Follow the water that connects your meals, your movement and your body temperature.',
    subtitle: 'From the first sip to the last step, water is part of every moment of the journey.',
    sections: [
      { id: 'opening', heading: 'A glass of water after a walk', refs: ['medline_fluid'], paragraphs: [
        'You come back from a walk and reach for a glass. A simple moment — and a glimpse of a constant process.',
        'Water moves through the body all the time, and some is lost through breathing, urine and sweat.'
      ] },
      { id: 'inside', heading: 'Inside the body', refs: ['efsa_water', 'medline_fluid'], paragraphs: [
        'Water carries substances around the body, takes part in its chemistry and is especially important for keeping temperature steady. The kidneys play a major role in keeping body water and dissolved minerals in balance.',
        'Fluid comes from drinks and also from the water in food.'
      ], figures: [{ asset: 'hydration-balance', alt: 'Conceptual water-balance drawing: drinks and food flow in on one side; water is distributed through the body; the kidneys regulate; water leaves through breathing, sweat and urine. No amounts are shown.', caption: 'Water balance: what comes in, how it is regulated, and normal losses. No amounts are implied.',
        labels: { drinks: 'Drinks', food: 'Food', kidneys: 'Kidneys regulate', breath: 'Breathing', sweat: 'Sweat', urine: 'Urine' } }] },
      { id: 'needs', heading: 'Why needs change', refs: ['efsa_water'], paragraphs: [
        'Weather, activity, body size, life stage, health and some medicines all affect how much fluid you need. A quiet day and a hot, active day are not the same.',
        'No single amount fits everyone in every situation.'
      ] },
      { id: 'balance', heading: 'When balance changes', refs: ['nhs_dehydration', 'medline_fluid', 'msd_overhydration'], paragraphs: [
        'Losing more fluid than you take in leads to dehydration. Drinking far more water than the body can get rid of can also upset the balance of dissolved minerals, including sodium, and can be dangerous.',
        'Illness and medical fluid restrictions need individual guidance. Water does not replace meals.'
      ] },
      { id: 'myth', heading: 'Myth and reality', paragraphs: [
        'Myth: “The more water you drink, the healthier you are.”',
        'Reality: the body needs enough fluid — not unlimited amounts.'
      ] },
      { id: 'takeaway', heading: 'A thought to take with you', paragraphs: [
        'Think of hydration as an ongoing balance, not a competition with a water bottle.'
      ] }
    ]
  }
};
