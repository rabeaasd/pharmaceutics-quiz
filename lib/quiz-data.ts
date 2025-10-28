type Options = Record<string, string>;

interface QuestionItem {
  question: string;
  options: Options;
  answer: string;
}

type MedicalTerminology = Record<string, QuestionItem>;

/**
 * Shuffle an array in-place (Fisher–Yates)
 */
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffle answers and question order
 */
function shuffleQuestions(data: MedicalTerminology): QuestionItem[] {
  // Convert object → array for shuffling questions
  const entries = Object.entries(data);

  // Shuffle questions
  const shuffledQuestions = shuffleArray(entries).map(([key, item]) => {
    // Shuffle answer options
    const optionEntries = Object.entries(item.options);
    const shuffledOptions = shuffleArray(optionEntries);

    const newOptions: Options = {};
    let newAnswer = "";

    shuffledOptions.forEach(([oldKey, text], index) => {
      const newKey = String.fromCharCode(65 + index); // A, B, C, D...
      newOptions[newKey] = text;
      if (oldKey === item.answer) {
        newAnswer = newKey;
      }
    });

    return {
      question: item.question,
      options: newOptions,
      answer: newAnswer,
    };
  });

  return shuffledQuestions;
}















const baseQuestions: MedicalTerminology = {
  "page_2": {
    "question": "What is the general definition of a solution?",
    "options": {
      "A": "A heterogenous multi-phase system.",
      "B": "A homogenous one-phase system consisting of two or more components.",
      "C": "A system where the solute is unevenly distributed.",
      "D": "A liquid system consisting of only one component."
    },
    "answer": "B"
  },
  "page_2_2": {
    "question": "What is the term for the component which is dispersed as molecules or ions in the solvent?",
    "options": {
      "A": "The solvent",
      "B": "The solution",
      "C": "The phase",
      "D": "The solute"
    },
    "answer": "D"
  },
  "page_2_3": {
    "question": "What is the term for the phase in which the dispersion occurs?",
    "options": {
      "A": "The solute",
      "B": "The solvent",
      "C": "The solution",
      "D": "The component"
    },
    "answer": "B"
  },
  "page_2_4": {
    "options": {
      "A": "Solid only",
      "B": "Liquid only",
      "C": "Solid and liquid only",
      "D": "Solid, liquid, and gas"
    },
    "answer": "D",
    "question": "According to the lecture, the solute could be in which state(s) of matter?"
  },
  "page_2_5": {
    "options": {
      "A": "Uniformly and completely",
      "B": "Unevenly and partially",
      "C": "As a separate phase",
      "D": "As suspended particles"
    },
    "answer": "A",
    "question": "In a solution, how is the solute distributed within the solvent?"
  },
  "page_3": {
    "options": {
      "A": "A liquid preparation where the drug is suspended in a vehicle.",
      "B": "A solid preparation containing a therapeutic agent.",
      "C": "A liquid preparation where the therapeutic agent and excipients are dissolved in a solvent system.",
      "D": "Any mixture of a drug and a vehicle."
    },
    "answer": "C",
    "question": "What is the definition of a 'Pharmaceutical solution'?"
  },
  "page_3_2": {
    "options": {
      "A": "Drug",
      "B": "Excipient",
      "C": "Vehicle",
      "D": "Solute"
    },
    "answer": "C",
    "question": "In a pharmaceutical solution, the chosen solvent system is also known as the:"
  },
  "page_3_3": {
    "options": {
      "A": "Excipients",
      "B": "Solutes",
      "C": "Suspensions",
      "D": "Extractives"
    },
    "answer": "A",
    "question": "Besides the therapeutic agent (drug), what other components are mentioned as being dissolved in a pharmaceutical solution?"
  },
  "page_4": {
    "options": {
      "A": "They are always chemically stable in water.",
      "B": "They can be formulated for different routes of administration.",
      "C": "They are inexpensive to ship and carry.",
      "D": "They do not require preservatives."
    },
    "answer": "B",
    "question": "Which of the following is listed as an advantage of solutions?"
  },
  "page_4_2": {
    "options": {
      "A": "Orally",
      "B": "In mouth & throat",
      "C": "In body cavities",
      "D": "Topical"
    },
    "answer": "A",
    "question": "Syrups, Elixirs, and Drops are given as examples of solutions for which route of administration?"
  },
  "page_4_3": {
    "options": {
      "A": "Orally",
      "B": "Topically",
      "C": "In mouth & throat",
      "D": "In body cavities"
    },
    "answer": "D",
    "question": "Douches and enemas are examples of solutions for administration:"
  },
  "page_4_4": {
    "options": {
      "A": "Orally",
      "B": "Topically",
      "C": "In mouth & throat",
      "D": "In body cavities"
    },
    "answer": "C",
    "question": "Mouthwash and gargles are examples of solutions for administration:"
  },
  "page_4_5": {
    "options": {
      "A": "Orally",
      "B": "Topical",
      "C": "In mouth & throat",
      "D": "In body cavities"
    },
    "answer": "B",
    "question": "Collodions and lotions are examples of solutions for which route of administration?"
  },
  "page_4_6": {
    "options": {
      "A": "Healthy adults",
      "B": "Athletes",
      "C": "Elderly patients and infants",
      "D": "Patients with no difficulty in swallowing"
    },
    "answer": "C",
    "question": "Solutions are 'easier to swallow,' which is an advantage for which patient groups?"
  },
  "page_4_7": {
    "options": {
      "A": "It is less than solid-dosage forms.",
      "B": "It is greater than solid-dosage forms.",
      "C": "It is exactly the same as solid-dosage forms.",
      "D": "Bioavailability is not a factor."
    },
    "answer": "B",
    "question": "How does the bioavailability of pharmaceutical solutions compare to oral solid-dosage forms?"
  },
  "page_4_8": {
    "options": {
      "A": "It requires a dissolution step.",
      "B": "It does not require a dissolution step before absorption.",
      "C": "It has a lower bioavailability.",
      "D": "It must be shaken before use."
    },
    "answer": "B",
    "question": "Why is the therapeutic response of a solution faster than a solid dosage form?"
  },
  "page_4_9": {
    "options": {
      "A": "They are homogenous, providing a uniform dose.",
      "B": "They require shaking to ensure a uniform dose.",
      "C": "They are less uniform than suspensions.",
      "D": "They must be administered with a special device."
    },
    "answer": "A",
    "question": "What is the advantage of solutions regarding dose uniformity?"
  },
  "page_4_10": {
    "options": {
      "A": "Aspirin",
      "B": "Antibiotics",
      "C": "Paracetamol",
      "D": "Sodium Bicarbonate"
    },
    "answer": "A",
    "question": "What drug is given as an example of an irritant whose effect can be diluted by formulation as a solution?"
  },
  "page_4_11": {
    "options": {
      "A": "They concentrate the irritant effect.",
      "B": "They dilute the irritant effect and minimize adverse effects.",
      "C": "They bypass the GIT.",
      "D": "They make the drug chemically unstable."
    },
    "answer": "B",
    "question": "How do solutions help with the irritant effect of some drugs in the GIT?"
  },
  "page_5": {
    "options": {
      "A": "They are easy to swallow.",
      "B": "They provide a uniform dose.",
      "C": "They are difficult to mask the unpleasant taste.",
      "D": "They have a fast therapeutic response."
    },
    "answer": "C",
    "question": "Which of the following is listed as a disadvantage of solutions?"
  },
  "page_5_2": {
    "options": {
      "A": "Aspirin",
      "B": "Antibiotics",
      "C": "Collodions",
      "D": "Aspirin"
    },
    "answer": "B",
    "question": "Solutions are unsuitable for therapeutic agents that are chemically unstable in water. What example is given?"
  },
  "page_5_3": {
    "options": {
      "A": "Poor solubility",
      "B": "High stability",
      "C": "Good taste",
      "D": "Low irritant effect"
    },
    "answer": "A",
    "question": "What property of certain therapeutic agents may prohibit their formulation as solutions?"
  },
  "page_5_4": {
    "options": {
      "A": "They are lightweight.",
      "B": "They are expensive to ship and are bulky.",
      "C": "They are non-breakable.",
      "D": "They have a pleasant taste."
    },
    "answer": "B",
    "question": "What is a logistical disadvantage of solutions mentioned in the lecture?"
  },
  "page_5_5": {
    "options": {
      "A": "To mask the unpleasant taste.",
      "B": "Because they are excellent growth media for bacteria.",
      "C": "To make them easier to swallow.",
      "D": "To increase their bioavailability."
    },
    "answer": "B",
    "question": "Why is a preservative required for solutions?"
  },
  "page_5_6": {
    "options": {
      "A": "Glass bottles are liable to be broken.",
      "B": "Glass bottles are inexpensive.",
      "C": "They do not require containers.",
      "D": "They are easy to carry."
    },
    "answer": "A",
    "question": "What disadvantage is related to the container of solutions?"
  },
  "page_5_7": {
    "options": {
      "A": "A preservative",
      "B": "Shaking",
      "C": "Heating",
      "D": "A measuring device"
    },
    "answer": "D",
    "question": "What is required for the administration of a solution dose, which is listed as a disadvantage?"
  },
  "page_6": {
    "options": {
      "A": "Simple Solutions Method",
      "B": "Solutions by chemical reactions",
      "C": "Solutions by Extraction",
      "D": "Solutions by Deionization"
    },
    "answer": "D",
    "question": "Which of the following is NOT listed as a method of solution preparation?"
  },
  "page_7": {
    "options": {
      "A": "Stirring or heating",
      "B": "Extraction",
      "C": "Chemical reaction",
      "D": "Precipitation"
    },
    "answer": "A",
    "question": "The 'Simple solutions method' involves dissolving a solute in a solvent by:"
  },
  "page_7_2": {
    "options": {
      "A": "The finer the subdivision, the more slowly it will be soluble.",
      "B": "Subdivision has no effect on solubility speed.",
      "C": "The finer a drug is in subdivision, the more quickly it will be soluble.",
      "D": "Only large particles can be dissolved."
    },
    "answer": "C",
    "question": "What is the relationship between a drug's subdivision and its solubility speed?"
  },
  "page_7_3": {
    "options": {
      "A": "Lime water",
      "B": "Lugol's solution",
      "C": "Magnesium citrate solution",
      "D": "Orange flower water"
    },
    "answer": "B",
    "question": "Strong iodine solution, USP, is also known as:"
  },
  "page_7_4": {
    "options": {
      "A": "Lime water",
      "B": "Lugol's solution",
      "C": "Magnesium citrate solution",
      "D": "Peppermint water"
    },
    "answer": "A",
    "question": "Calcium hydroxide topical solution, USP, is also known as:"
  },
  "page_7_5": {
    "options": {
      "A": "Preservatives",
      "B": "Vehicles or ingredients in more complex preparations.",
      "C": "Solid-dosage forms.",
      "D": "Pyrogens."
    },
    "answer": "B",
    "question": "Simple solutions can be used as complete medicinal agents and as:"
  },
  "page_8": {
    "options": {
      "A": "The solvent will deteriorate from heat.",
      "B": "A volatile or aromatic liquid would be lost.",
      "C": "The solute may be decomposed by heat.",
      "D": "The solute is a stable, non-volatile salt."
    },
    "answer": "D",
    "question": "Heating is undesirable when preparing solutions in all of the following cases EXCEPT:"
  },
  "page_8_2": {
    "options": {
      "A": "Chloral hydrate or sodium bicarbonate",
      "B": "Iodine or calcium hydroxide",
      "C": "Aspirin or antibiotics",
      "D": "Magnesium carbonate or citric acid"
    },
    "answer": "A",
    "question": "What two examples are given of solutes that may be decomposed by heat?"
  },
  "page_8_3": {
    "options": {
      "A": "Loss of the volatile substance.",
      "B": "Decomposition of the solvent.",
      "C": "A faster chemical reaction.",
      "D": "Precipitation of the solute."
    },
    "answer": "A",
    "question": "Heating aids in the preparation of solutions except when a volatile or aromatic liquid is hot, which would result in:"
  },
  "page_9": {
    "options": {
      "A": "Reacting two or more solutes with each other in a suitable solvent.",
      "B": "Simply dissolving a solute in a solvent.",
      "C": "Extracting a drug from a vegetable origin.",
      "D": "Boiling the solvent and condensing the steam."
    },
    "answer": "A",
    "question": "'Solutions By Chemical Reaction' are prepared by:"
  },
  "page_9_2": {
    "options": {
      "A": "Water",
      "B": "Citric acid",
      "C": "Iodine",
      "D": "Sodium bicarbonate"
    },
    "answer": "B",
    "question": "Magnesium citrate solution is formed by reacting Magnesium carbonate with:"
  },
  "page_10": {
    "options": {
      "A": "Synthetic mineral",
      "B": "Chemical reaction",
      "C": "Vegetable or animal origin",
      "D": "Volatile oil"
    },
    "answer": "C",
    "question": "'Solutions by Extraction' are typically used for drugs of what origin?"
  },
  "page_10_2": {
    "options": {
      "A": "Simple solutions",
      "B": "Aromatic waters",
      "C": "'Extractives'",
      "D": "Tinctures"
    },
    "answer": "C",
    "question": "Preparations made by extraction are often classified as:"
  },
  "page_10_3": {
    "options": {
      "A": "Water containing other substances.",
      "B": "Alcohol only.",
      "C": "Volatile oils.",
      "D": "Strong acids."
    },
    "answer": "A",
    "question": "In the 'Solutions by Extraction' method, drugs are extracted with water or:"
  },
  "page_11": {
    "options": {
      "A": "The active drug",
      "B": "The preservative",
      "C": "The medium containing the ingredients of the drug.",
      "D": "The container for the solution."
    },
    "answer": "C",
    "question": "What is a 'vehicle' defined as in a drug preparation?"
  },
  "page_11_2": {
    "options": {
      "A": "The nature & physicochemical properties of active ingredients.",
      "B": "The color of the final solution.",
      "C": "The cost of the bottle.",
      "D": "The availability of preservatives."
    },
    "answer": "A",
    "question": "The choice of a vehicle depends on the intended use and:"
  },
  "page_11_3": {
    "options": {
      "A": "The solvent",
      "B": "The solute",
      "C": "The excipient",
      "D": "The preservative"
    },
    "answer": "A",
    "question": "In solutions, what component serves as the vehicle?"
  },
  "page_12": {
    "options": {
      "A": "Aqueous solutions",
      "B": "Viscid aqueous solution",
      "C": "Non-aqueous solutions",
      "D": "Extractive solutions"
    },
    "answer": "D",
    "question": "Which of the following is NOT one of the classifications of solutions according to the nature of the vehicle?"
  },
  "page_13": {
    "options": {
      "A": "Water",
      "B": "Aromatic water",
      "C": "Extracts (aqueous acids)",
      "D": "Alcohol"
    },
    "answer": "D",
    "question": "Aqueous solutions may use all of the following vehicles EXCEPT:"
  },
  "page_14": {
    "options": {
      "A": "It is a favorable medium for many chemical reactions.",
      "B": "It supports the growth of microorganisms.",
      "C": "In pure form, it adds cost to the product.",
      "D": "It is tasteless and pharmacologically inactive (inert)."
    },
    "answer": "D",
    "question": "Which of the following is listed as an ADVANTAGE of using water as a vehicle?"
  },
  "page_14_2": {
    "options": {
      "A": "It is tasteless.",
      "B": "It supports the growth of microorganisms when contaminated.",
      "C": "It is pharmacologically inactive (inert).",
      "D": "It dissolves a wide range of materials."
    },
    "answer": "B",
    "question": "Which of the following is listed as a DISADVANTAGE of using water as a vehicle?"
  },
  "page_14_3": {
    "options": {
      "A": "It is a favorable medium for many chemical reactions.",
      "B": "It is inert (pharmacologically inactive).",
      "C": "It supports microbial growth.",
      "D": "It is expensive in pure form."
    },
    "answer": "B",
    "question": "What is an advantage of water as a solvent related to its chemical activity?"
  },
  "page_14_4": {
    "options": {
      "A": "It is a favorable medium for many chemical reactions.",
      "B": "It is inert (pharmacologically inactive).",
      "C": "It lacks toxicity.",
      "D": "It is tasteless."
    },
    "answer": "A",
    "question": "What is a disadvantage of water related to its chemical reactivity?"
  },
  "page_15": {
    "options": {
      "A": "Potable water (Tap water)",
      "B": "Deionized water",
      "C": "Reverse osmosis water",
      "D": "Medicated water"
    },
    "answer": "A",
    "question": "Which of the following is listed as a 'Type of Water'?"
  },
  "page_15_2": {
    "options": {
      "A": "Potable water",
      "B": "Freshly boiled & cooled water",
      "C": "Purified water",
      "D": "Distilled water"
    },
    "answer": "D",
    "question": "Which of these is NOT one of the four types of water listed?"
  },
  "page_16": {
    "options": {
      "A": "Possible bacterial contamination and presence of dissolved salts.",
      "B": "It is too pure and expensive.",
      "C": "It is sterile and pyrogen-free.",
      "D": "It cannot be boiled."
    },
    "answer": "A",
    "question": "Why is 'Potable water' (Tap water) NOT permitted for dispensing pharmaceutical dosage forms?"
  },
  "page_16_2": {
    "options": {
      "A": "Boiling does not destroy vegetative bacteria.",
      "B": "It cannot be used for any pharmaceutical preparation.",
      "C": "On storage for a long time, spores may yield vegetative microorganisms.",
      "D": "It is more contaminated than tap water."
    },
    "answer": "C",
    "question": "What is the limitation of 'Freshly boiled and cooled water'?"
  },
  "page_16_3": {
    "options": {
      "A": "A structure produced by bacteria to resist extreme conditions.",
      "B": "A type of vegetative bacteria.",
      "C": "A dissolved salt found in tap water.",
      "D": "A pyrogen."
    },
    "answer": "A",
    "question": "What is a 'spore', as defined in the context of boiled water?"
  },
  "page_16_4": {
    "options": {
      "A": "It has no effect.",
      "B": "It makes them multiply.",
      "C": "It can destroy them.",
      "D": "It turns them into spores."
    },
    "answer": "C",
    "question": "What effect does boiling have on vegetative bacteria?"
  },
  "page_17": {
    "options": {
      "A": "Oral use",
      "B": "Topical use",
      "C": "Parenteral administration",
      "D": "Nasal use"
    },
    "answer": "C",
    "question": "'Purified water' is used for all aqueous dosage forms EXCEPT those intended for:"
  },
  "page_17_2": {
    "options": {
      "A": "All ions",
      "B": "Pyrogens",
      "C": "Volatile oils",
      "D": "Dissolved drugs"
    },
    "answer": "B",
    "question": "'Water For Injection (WFI)' is defined as purified water that is free from:"
  },
  "page_17_3": {
    "options": {
      "A": "As a solvent in oral syrups.",
      "B": "As a solvent in parenteral solutions.",
      "C": "To make aromatic waters.",
      "D": "As a cleansing gargle."
    },
    "answer": "B",
    "question": "What is the primary use of 'Water For Injection (WFI)'?"
  },
  "page_17_4": {
    "options": {
      "A": "Sterile means the same as pyrogen-free.",
      "B": "Pyrogen-free means the same as contaminated.",
      "C": "Sterile does not mean pyrogen-free.",
      "D": "All purified water is sterile."
    },
    "answer": "C",
    "question": "What important note (N.B.) is made regarding sterility?"
  },
  "page_17_5": {
    "options": {
      "A": "Vegetative bacteria",
      "B": "Bacterial spores",
      "C": "Bacterial endotoxins & exotoxins",
      "D": "Dissolved salts"
    },
    "answer": "C",
    "question": "What are pyrogens explicitly defined as?"
  },
  "page_18": {
    "options": {
      "A": "Distillation",
      "B": "Deionization",
      "C": "Reverse osmosis",
      "D": "Extraction"
    },
    "answer": "B",
    "question": "Which method for preparing purified water involves the 'removal of ions... using ion exchange resins'?"
  },
  "page_18_2": {
    "options": {
      "A": "Distillation",
      "B": "Deionization",
      "C": "Reverse osmosis",
      "D": "Extraction"
    },
    "answer": "A",
    "question": "Which method for preparing purified water involves 'boiling of water then condensing the steam'?"
  },
  "page_18_3": {
    "options": {
      "A": "Distillation",
      "B": "Deionization",
      "C": "Reverse osmosis",
      "D": "Extraction"
    },
    "answer": "C",
    "question": "Which method for preparing purified water involves using a 'semi-permeable membrane and applying pressure'?"
  },
  "page_18_4": {
    "options": {
      "A": "$H^{+}$ and $OH^{-}$ ions",
      "B": "$Na^{+}$ and $Cl^{-}$ ions",
      "C": "Pyrogens",
      "D": "Volatile oils"
    },
    "answer": "A",
    "question": "In deionization, ions are removed from water and replaced with what?"
  },
  "page_18_5": {
    "options": {
      "A": "Deionized water",
      "B": "Distilled water",
      "C": "Potable water",
      "D": "Water for injection"
    },
    "answer": "A",
    "question": "What is the product of the 'Deionization' method called?"
  },
  "page_18_6": {
    "options": {
      "A": "Deionized water",
      "B": "Distilled water",
      "C": "Potable water",
      "D": "Water for injection"
    },
    "answer": "B",
    "question": "What is the product of the 'Distillation' method called?"
  },
  "page_18_7": {
    "options": {
      "A": "Pyrogens",
      "B": "Ions only",
      "C": "Dissolved salts",
      "D": "All bacteria"
    },
    "answer": "C",
    "question": "What does 'Reverse osmosis' primarily remove from water?"
  },
  "page_20": {
    "options": {
      "A": "Medicated Waters",
      "B": "Simple Solutions",
      "C": "Extractives",
      "D": "Elixirs"
    },
    "answer": "A",
    "question": "'Aromatic Waters' are also known as:"
  },
  "page_20_2": {
    "options": {
      "A": "Volatile oil or other aromatic or volatile substances.",
      "B": "Non-volatile substances only.",
      "C": "Therapeutic agents and excipients.",
      "D": "Dissolved salts and pyrogens."
    },
    "answer": "A",
    "question": "Aromatic waters are defined as clear, saturated aqueous solutions of:"
  },
  "page_20_3": {
    "options": {
      "A": "As a parenteral solvent.",
      "B": "As flavored or perfumed vehicles.",
      "C": "As a main therapeutic agent.",
      "D": "To remove ear wax."
    },
    "answer": "B",
    "question": "What is the principal use of aromatic waters?"
  },
  "page_20_4": {
    "options": {
      "A": "They are completely different.",
      "B": "They are similar.",
      "C": "They are odorless and tasteless.",
      "D": "They are always unpleasant."
    },
    "answer": "B",
    "question": "How do the odors and tastes of aromatic waters compare to their source materials?"
  },
  "page_21": {
    "options": {
      "A": "They are compatible with all salts.",
      "B": "They are incompatible with soluble salts.",
      "C": "They require salt to be stable.",
      "D": "They are a type of salt solution."
    },
    "answer": "B",
    "question": "What is the 'Salting-out' effect in relation to aromatic waters?"
  },
  "page_21_2": {
    "options": {
      "A": "In warm, bright places.",
      "B": "In cool dark places.",
      "C": "Frozen.",
      "D": "They do not require special storage."
    },
    "answer": "B",
    "question": "How should aromatic waters be stored?"
  },
  "page_21_3": {
    "options": {
      "A": "They deteriorate (become cloudy) with time.",
      "B": "They are very expensive.",
      "C": "They are incompatible with water.",
      "D": "They are flammable."
    },
    "answer": "A",
    "question": "Why should aromatic waters be freshly prepared?"
  },
  "page_21_4": {
    "options": {
      "A": "Light and excessive heat",
      "B": "Cold and darkness",
      "C": "Salts and acids",
      "D": "Stirring and shaking"
    },
    "answer": "A",
    "question": "Aromatic waters are sensitive to what two environmental factors?"
  },
  "page_22": {
    "options": {
      "A": "Distillation method and Solution method",
      "B": "Extraction method and Simple method",
      "C": "Chemical Reaction method and Heating method",
      "D": "Deionization method and Osmosis method"
    },
    "answer": "A",
    "question": "What are the two methods listed for the preparation of Aromatic Water?"
  },
  "page_23": {
    "options": {
      "A": "Orange flower water",
      "B": "Peppermint water",
      "C": "Lime water",
      "D": "Rose water"
    },
    "answer": "A",
    "question": "Which aromatic water is given as an example of the 'Distillation method'?"
  },
  "page_23_2": {
    "options": {
      "A": "Slow and expensive",
      "B": "Fast and economic",
      "C": "Simple and quick",
      "D": "New and efficient"
    },
    "answer": "A",
    "question": "How is the distillation method for preparing aromatic water described?"
  },
  "page_23_3": {
    "options": {
      "A": "It is placed in a still with water and then distilled.",
      "B": "It is agitated with water for 15 minutes.",
      "C": "It is filtered out before starting.",
      "D": "It is added to the final product."
    },
    "answer": "A",
    "question": "In the distillation method, what is done with the 'odoriferous portion of the plant'?"
  },
  "page_23_4": {
    "options": {
      "A": "By adding soluble salts.",
      "B": "By returning the distillate to the still several times with fresh drug.",
      "C": "By shaking vigorously for 12 hours.",
      "D": "By filtering the excess oil."
    },
    "answer": "B",
    "question": "In the distillation method, how can a 'saturated' aromatic water be obtained?"
  },
  "page_24": {
    "options": {
      "A": "Orange flower water",
      "B": "Peppermint water",
      "C": "Lugol's solution",
      "D": "Anise water"
    },
    "answer": "B",
    "question": "Which aromatic water is given as an example of the 'Solution method'?"
  },
  "page_24_2": {
    "options": {
      "A": "15 minutes",
      "B": "1 hour",
      "C": "At least 12 hours",
      "D": "At least 24 hours"
    },
    "answer": "C",
    "question": "In the solution method, after agitating with water for 15 minutes, how long must the mixture be 'set aside'?"
  },
  "page_24_3": {
    "options": {
      "A": "Slow and expensive",
      "B": "Complicated and slow",
      "C": "Simple, quick and economic",
      "D": "Ineffective and unstable"
    },
    "answer": "C",
    "question": "How is the solution method for preparing aromatic water described?"
  },
  "page_24_4": {
    "options": {
      "A": "The volatile substance is agitated with purified water for 15 minutes.",
      "B": "The substance is placed in a still and distilled.",
      "C": "The solution is filtered.",
      "D": "The mixture is set aside for 12 hours."
    },
    "answer": "A",
    "question": "What is the first step in the 'Solution method' for preparing aromatic water?"
  },
  "page_25": {
    "options": {
      "A": "Mold growth",
      "B": "Salting-out",
      "C": "Extraction",
      "D": "Heating"
    },
    "answer": "A",
    "question": "Deterioration of aromatic water can occur due to Volatilization, Decomposition, and:"
  },
  "page_25_2": {
    "options": {
      "A": "A cloudy preparation",
      "B": "A bright blue color",
      "C": "Formation of large crystals",
      "D": "It becomes very viscous"
    },
    "answer": "A",
    "question": "What is the visual sign of deteriorated aromatic water?"
  },
  "page_25_3": {
    "options": {
      "A": "A pleasant, stronger odor",
      "B": "A disagreeable odor",
      "C": "A sweet taste",
      "D": "A high viscosity"
    },
    "answer": "B",
    "question": "Besides being cloudy, what other characteristic does deteriorated aromatic water have?"
  },
  "page_26": {
    "options": {
      "A": "Aqueous",
      "B": "Viscid Aqueous",
      "C": "Non-Aqueous",
      "D": "Extracts"
    },
    "answer": "B",
    "question": "According to the classification chart, 'Syrups' and 'Mucilage' are examples of what type of solution?"
  },
  "page_26_2": {
    "options": {
      "A": "Aqueous",
      "B": "Viscid Aqueous",
      "C": "Non-Aqueous",
      "D": "Extracts"
    },
    "answer": "C",
    "question": "According to the classification chart, 'Elixirs', 'Spirits', and 'Collodions' are examples of what type of solution?"
  },
  "page_26_3": {
    "options": {
      "A": "Aqueous",
      "B": "Viscid Aqueous",
      "C": "Non-Aqueous",
      "D": "Extracts"
    },
    "answer": "A",
    "question": "According to the classification chart, 'Gargles', 'Enemas', and 'Nasal washes' are examples of what type of solution?"
  },
  "page_26_4": {
    "options": {
      "A": "Elixirs",
      "B": "Gargles",
      "C": "Linctus",
      "D": "Liniments"
    },
    "answer": "C",
    "question": "Which of the following is an example of a 'Viscid Aqueous' solution?"
  },
  "page_26_5": {
    "options": {
      "A": "Syrups",
      "B": "Tinctures",
      "C": "Mouthwashes",
      "D": "Jellies"
    },
    "answer": "B",
    "question": "Which of the following is an example of a 'Non-Aqueous' solution?"
  },
  "page_26_6": {
    "options": {
      "A": "Aqueous Solutions",
      "B": "Non-Aqueous Solutions",
      "C": "Aromatic Waters",
      "D": "Viscid Aqueous Solutions"
    },
    "answer": "D",
    "question": "Honey, Mucilage, and Jellies are all classified as:"
  },
  "page_26_7": {
    "options": {
      "A": "Aqueous Solutions",
      "B": "Non-Aqueous Solutions",
      "C": "Aromatic Waters",
      "D": "Viscid Aqueous Solutions"
    },
    "answer": "B",
    "question": "Liniments and Glycerins are classified as:"
  },
  "page_26_8": {
    "options": {
      "A": "Aqueous Solutions",
      "B": "Non-Aqueous Solutions",
      "C": "Aromatic Waters",
      "D": "Viscid Aqueous Solutions"
    },
    "answer": "A",
    "question": "Otic solutions and Sprays are classified as:"
  },
  "page_28": {
    "options": {
      "A": "A solution for treating the pharynx.",
      "B": "A device used to introduce a stream of water into the body for medical or hygienic reasons.",
      "C": "A viscid solution used as a vehicle.",
      "D": "A solution for removing ear wax."
    },
    "answer": "B",
    "question": "What is a 'Douche'?"
  },
  "page_28_2": {
    "options": {
      "A": "It can cause an imbalance of the pH of the vagina.",
      "B": "It bypasses the first pass effect.",
      "C": "It is expensive to ship.",
      "D": "It can cause electrolyte imbalance."
    },
    "answer": "A",
    "question": "What is the main disadvantage of frequent douching?"
  },
  "page_28_3": {
    "options": {
      "A": "To avoid transferring intestinal bacteria into the vagina.",
      "B": "To avoid an imbalance of pH.",
      "C": "To prevent 'salting-out'.",
      "D": "To save costs."
    },
    "answer": "A",
    "question": "Why must the same bag NOT be used for an enema and a vaginal douche?"
  },
  "page_29": {
    "options": {
      "A": "Treating sore throats",
      "B": "Nasal congestion",
      "C": "Constipation",
      "D": "Removing ear wax"
    },
    "answer": "C",
    "question": "What is a primary use for 'Enemas'?"
  },
  "page_29_2": {
    "options": {
      "A": "It can by-pass the first pass effect.",
      "B": "It is easy to swallow.",
      "C": "It enhances oral hygiene.",
      "D": "It treats the pharynx."
    },
    "answer": "A",
    "question": "What is a key advantage of administering a drug via an enema?"
  },
  "page_29_3": {
    "options": {
      "A": "By absorbing water from the intestine.",
      "B": "By causing expansion of the lower intestinal tract, leading to cramping and peristalsis.",
      "C": "By dissolving the contents of the intestine.",
      "D": "By numbing the rectal tissues."
    },
    "answer": "B",
    "question": "How do enemas work to cause evacuation?"
  },
  "page_29_4": {
    "options": {
      "A": "Electrolyte imbalance (repeated enema)",
      "B": "High bioavailability",
      "C": "Bypassing the first pass effect",
      "D": "High cost"
    },
    "answer": "A",
    "question": "Which of the following is listed as a disadvantage of enemas?"
  },
  "page_29_5": {
    "options": {
      "A": "Douches",
      "B": "Gargles",
      "C": "Enemas",
      "D": "Otic solutions"
    },
    "answer": "C",
    "question": "Ruptures to the bowel or rectal tissues are a listed disadvantage for which preparation?"
  },
  "page_30": {
    "options": {
      "A": "Rectum and colon",
      "B": "Nasal passages",
      "C": "Pharynx and nasopharynx",
      "D": "Ear canal"
    },
    "answer": "C",
    "question": "'Gargles' are solutions used for treating the:"
  },
  "page_30_2": {
    "options": {
      "A": "It is swallowed immediately.",
      "B": "It is held in the throat and air is forced from the lungs, then it is expectorated.",
      "C": "It is introduced into a body cavity via a douche bag.",
      "D": "It is applied topically to wounds."
    },
    "answer": "B",
    "question": "How is a gargle used?"
  },
  "page_30_3": {
    "options": {
      "A": "Antiseptics, antibiotics, or anesthetics",
      "B": "Volatile oils and aromatic substances",
      "C": "Magnesium carbonate and citric acid",
      "D": "Cerumen removers"
    },
    "answer": "A",
    "question": "What types of ingredients are typically found in gargles?"
  },
  "page_30_4": {
    "options": {
      "A": "Removing ear wax",
      "B": "Nasal irrigation",
      "C": "Cleansing wounds",
      "D": "Relieving constipation"
    },
    "answer": "C",
    "question": "Besides sore throats and viral infections, gargles can also be used topically for:"
  },
  "page_30_5": {
    "options": {
      "A": "Rapid relief of pharyngeal and oral pain.",
      "B": "High systemic bioavailability.",
      "C": "Bypassing the first-pass effect.",
      "D": "Long-term stability."
    },
    "answer": "A",
    "question": "What is the main advantage of gargles?"
  },
  "page_31": {
    "options": {
      "A": "Anesthetic",
      "B": "Antiseptic",
      "C": "Antibiotic",
      "D": "Astringent"
    },
    "answer": "B",
    "question": "Mouthwash (or Mouth rinse) is used to enhance oral hygiene and as an:"
  },
  "page_31_2": {
    "options": {
      "A": "Gingivitis",
      "B": "Sore throat",
      "C": "Nasal congestion",
      "D": "Ear infections"
    },
    "answer": "A",
    "question": "Anti-plaque mouth rinses kill bacterial plaque that causes caries, bad breath, and:"
  },
  "page_31_3": {
    "options": {
      "A": "Caries",
      "B": "Gingivitis",
      "C": "Pharyngitis",
      "D": "Cerumen"
    },
    "answer": "B",
    "question": "Mouthwash helps fight early gum disease, which is also known as:"
  },
  "page_32": {
    "options": {
      "A": "Drops or sprays",
      "B": "Gargles or rinses",
      "C": "Enemas or douches",
      "D": "Syrups or elixirs"
    },
    "answer": "A",
    "question": "Nasal solutions are designed to be administered as:"
  },
  "page_32_2": {
    "options": {
      "A": "They are highly vascularized tissues.",
      "B": "They contain pyrogen-free water.",
      "C": "They are not sensitive to pH.",
      "D": "They are part of the GIT."
    },
    "answer": "A",
    "question": "Why are the nasal passages a good site for rapid systemic absorption?"
  },
  "page_32_3": {
    "options": {
      "A": "It avoids first pass metabolism.",
      "B": "It is easy to swallow.",
      "C": "It has a pleasant taste.",
      "D": "It can be used for constipation."
    },
    "answer": "A",
    "question": "A key advantage of nasal solutions for systemic absorption is that:"
  },
  "page_32_4": {
    "options": {
      "A": "Injections",
      "B": "Oral solid-dosage forms",
      "C": "Topical lotions",
      "D": "Oral solutions"
    },
    "answer": "A",
    "question": "For peptides and small molecular compounds, intranasal bioavailability is comparable to:"
  },
  "page_32_5": {
    "options": {
      "A": "Bioavailability decreases as the molecular weight of a compound increases.",
      "B": "Bioavailability is always very low.",
      "C": "It is only good for large molecular weight compounds.",
      "D": "It is affected by the first pass effect."
    },
    "answer": "A",
    "question": "What is the main disadvantage of nasal solutions regarding bioavailability?"
  },
  "page_32_6": {
    "options": {
      "A": "Naphazoline",
      "B": "Corticosteroids",
      "C": "Hormones",
      "D": "Aspirin"
    },
    "answer": "A",
    "question": "What drug is given as an example for reducing nasal congestion?"
  },
  "page_32_7": {
    "options": {
      "A": "Medication Delivery",
      "B": "Nasal Irrigation",
      "C": "Reducing nasal congestion",
      "D": "Cleansing wounds"
    },
    "answer": "A",
    "question": "Hormones and Antihistamines are given as examples of what use for nasal solutions?"
  },
  "page_33": {
    "options": {
      "A": "Excessive cerumen (ear wax)",
      "B": "Plaque",
      "C": "Pyrogens",
      "D": "Nasal congestion"
    },
    "answer": "A",
    "question": "'Otic Solutions' are used for treating ear infections, inflammation, or pain, and for the removal of:"
  },
  "page_33_2": {
    "options": {
      "A": "Rapid delivery of drugs to the site of action.",
      "B": "High systemic bioavailability.",
      "C": "Pleasant taste.",
      "D": "Avoids first-pass metabolism."
    },
    "answer": "A",
    "question": "What is the main advantage of otic solutions?"
  },
  "page_33_3": {
    "options": {
      "A": "Rapid delivery to site of action.",
      "B": "It sometimes creates skin irritation.",
      "C": "It is used for ear wax removal.",
      "D": "It is an aqueous solution."
    },
    "answer": "B",
    "question": "Which of the following is listed as a disadvantage of otic solutions?"
  },
  "page_33_4": {
    "options": {
      "A": "Ear preparation",
      "B": "Nasal solutions",
      "C": "Gargles",
      "D": "Liniments"
    },
    "answer": "A",
    "question": "Otic solutions are also known as:"
  },
  "page_33_5": {
    "options": {
      "A": "Volatile oils",
      "B": "Appropriate buffers, solvents, and dispersants.",
      "C": "Magnesium carbonate and citric acid",
      "D": "Antibiotics only"
    },
    "answer": "B",
    "question": "What ingredients may otic solutions contain?"
  },
  "page_33_6": {
    "options": {
      "A": "A type of bacteria",
      "B": "Ear wax",
      "C": "A pyrogen",
      "D": "A preservative"
    },
    "answer": "B",
    "question": "What is 'cerumen'?"
  },
  "page_33_7": {
    "options": {
      "A": "Rapid delivery",
      "B": "Relief from pain",
      "C": "Appropriate quantity",
      "D": "Systemic absorption"
    },
    "answer": "C",
    "question": "A disadvantage of otic solutions is that 'sometimes can't give...'"
  },
  "page_27": {
    "options": {
      "A": "Douches",
      "B": "Gargles",
      "C": "Syrups",
      "D": "Nasal washes"
    },
    "answer": "C",
    "question": "Which of these is NOT listed as an example of a pharmaceutical aqueous solution"
  },
  "2_page_1": {
    "question": "What is the title of the presentation listed on page 1?",
    "options": {
      "A": "Pharmaceutical Solution, Lecture 2",
      "B": "Viscid Aqueous Solutions, Lecture 2",
      "C": "Non-Aqueous Solutions, Lecture 3",
      "D": "Pharmaceutics I, Lecture 2"
    },
    "answer": "A"
  },
  "2_page_2": {
    "question": "According to the classification chart on page 2, 'Syrups' and 'Honey' are examples of what?",
    "options": {
      "A": "Aqueous Solutions",
      "B": "Viscid Aqueous Solutions",
      "C": "Non-Aqueous Solutions",
      "D": "Extractives"
    },
    "answer": "B"
  },
  "2_page_2_2": {
    "question": "Which of the following is classified as a 'Non-Aqueous' solution in the chart?",
    "options": {
      "A": "Gargles",
      "B": "Mucilage",
      "C": "Otic solutions",
      "D": "Elixirs"
    },
    "answer": "D"
  },
  "2_page_2_3": {
    "question": "'Douches', 'Enemas', and 'Nasal washes' are all listed as examples of which type of solution?",
    "options": {
      "A": "Aqueous",
      "B": "Viscid Aqueous",
      "C": "Non-Aqueous",
      "D": "Spirits"
    },
    "answer": "A"
  },
  "2_page_2_4": {
    "question": "According to the chart, 'Linctus' and 'Liniments' fall under which category?",
    "options": {
      "A": "Aqueous",
      "B": "Viscid Aqueous",
      "C": "Non-Aqueous",
      "D": "Jellies"
    },
    "answer": "C"
  },
  "2_page_2_5": {
    "question": "Which of the following is NOT listed as a 'Viscid Aqueous' solution?",
    "options": {
      "A": "Syrups",
      "B": "Honey",
      "C": "Tinctures",
      "D": "Jellies"
    },
    "answer": "C"
  },
  "2_page_2_6": {
    "question": "'Collodions', 'Spirits', and 'Glycerins' are all classified as:",
    "options": {
      "A": "Aqueous Solutions",
      "B": "Viscid Aqueous Solutions",
      "C": "Non-Aqueous Solutions",
      "D": "Medicated Waters"
    },
    "answer": "C"
  },
  "2_page_3": {
    "question": "What are the four types of 'Viscid Aqueous Solutions' listed?",
    "options": {
      "A": "Syrup, Honey, Mucilage, Jellies",
      "B": "Syrup, Elixir, Spirit, Tincture",
      "C": "Douche, Enema, Gargle, Spray",
      "D": "Collodion, Linctus, Liniment, Glycerin"
    },
    "answer": "A"
  },
  "2_page_3_2": {
    "question": "Viscid aqueous solutions are described as viscous liquids or:",
    "options": {
      "A": "Gases",
      "B": "Solids",
      "C": "Semisolids",
      "D": "Powders"
    },
    "answer": "C"
  },
  "2_page_3_3": {
    "question": "Mucilage is also referred to by what term in parentheses?",
    "options": {
      "A": "(gums)",
      "B": "(syrups)",
      "C": "(jellies)",
      "D": "(honey)"
    },
    "answer": "A"
  },
  "2_page_4": {
    "question": "What is the first disadvantage listed for viscid solutions?",
    "options": {
      "A": "Delayed onset of action",
      "B": "Not suitable for unconscious patients",
      "C": "Not convenient for GIT disorders",
      "D": "Very expensive"
    },
    "answer": "A"
  },
  "2_page_4_2": {
    "question": "Why do viscid solutions have a delayed onset of action?",
    "options": {
      "A": "Because absorption takes time",
      "B": "Because they are hyperacidic",
      "C": "Because they are used in emergencies",
      "D": "Because they are non-viscous"
    },
    "answer": "A"
  },
  "2_page_4_3": {
    "question": "For which two patient types are viscid solutions considered 'not suitable'?",
    "options": {
      "A": "Conscious and stable patients",
      "B": "Emergency and unconscious patients",
      "C": "Pediatric and geriatric patients",
      "D": "Patients with skin disorders"
    },
    "answer": "B"
  },
  "2_page_4_4": {
    "question": "Viscid solutions are not convenient for patients with which kind of disorder?",
    "options": {
      "A": "Respiratory disorder",
      "B": "Cardiovascular disorder",
      "C": "Gastrointestinal disorder",
      "D": "Neurological disorder"
    },
    "answer": "C"
  },
  "2_page_4_5": {
    "question": "Which of these is NOT listed as a gastrointestinal disorder for which viscid solutions are inconvenient?",
    "options": {
      "A": "Diarrhea",
      "B": "Constipation",
      "C": "Ulceration",
      "D": "Vomiting"
    },
    "answer": "D"
  },
  "2_page_4_6": {
    "question": "Hyperacidity in the stomach is given as an example of what type of disorder?",
    "options": {
      "A": "Gastrointestinal disorder",
      "B": "Emergency condition",
      "C": "A condition for unconscious patients",
      "D": "A reason for delayed onset"
    },
    "answer": "A"
  },
  "2_page_5": {
    "question": "How is 'Syrup' defined?",
    "options": {
      "A": "Sweet concentrated 'saturated' aqueous solutions of sugar",
      "B": "Any liquid containing sorbitol",
      "C": "A non-aqueous solution",
      "D": "A type of mucilage"
    },
    "answer": "A"
  },
  "2_page_5_2": {
    "question": "What is the main sugar used in syrups?",
    "options": {
      "A": "Fructose",
      "B": "Glucose",
      "C": "Sorbitol",
      "D": "Sucrose"
    },
    "answer": "D"
  },
  "2_page_5_3": {
    "question": "Which substance is NOT listed as another substance that can be used to prepare syrups?",
    "options": {
      "A": "Sorbitol",
      "B": "Glycerol",
      "C": "Propylene glycol",
      "D": "Methyl paraben"
    },
    "answer": "D"
  },
  "2_page_5_4": {
    "question": "What are the two main uses of syrup listed?",
    "options": {
      "A": "Medicinal agent and preservative",
      "B": "Sweetening agent and a vehicle",
      "C": "Viscosity modifier and colorant",
      "D": "Emollient and lubricant"
    },
    "answer": "B"
  },
  "2_page_5_5": {
    "question": "What is the concentration of 'Syrup USP'?",
    "options": {
      "A": "85% w/v or ~85% w/w",
      "B": "60% w/v",
      "C": "<85% w/v",
      "D": ">85% w/w"
    },
    "answer": "A"
  },
  "2_page_5_6": {
    "question": "What happens if the sucrose concentration in syrup is LESS than 85% (Dilute syrup)?",
    "options": {
      "A": "Crystallization of sugar",
      "B": "Growth of microorganism",
      "C": "Inversion of sugar",
      "D": "It becomes non-nutritive"
    },
    "answer": "B"
  },
  "2_page_5_7": {
    "question": "What happens if the sucrose concentration in syrup is GREATER than 85% (Concentrated)?",
    "options": {
      "A": "Crystallization of sugar",
      "B": "Growth of microorganism",
      "C": "It becomes a medicated syrup",
      "D": "It requires a preservative"
    },
    "answer": "A"
  },
  "2_page_6": {
    "question": "Which of the following is NOT listed as a component of syrup on the diagram?",
    "options": {
      "A": "Sweetening Agent",
      "B": "Antimicrobial Preservatives",
      "C": "Colorants",
      "D": "Gelling Agent"
    },
    "answer": "D"
  },
  "2_page_6_2": {
    "question": "What component is responsible for modifying the 'body' of the syrup?",
    "options": {
      "A": "Sweetening Agent",
      "B": "Colorants",
      "C": "Viscosity modifier",
      "D": "Flavorings"
    },
    "answer": "C"
  },
  "2_page_6_3": {
    "question": "What is listed in parentheses next to 'Sweetening Agent'?",
    "options": {
      "A": "(sugar and sugar substitute)",
      "B": "(preservatives)",
      "C": "(colorants)",
      "D": "(viscosity modifier)"
    },
    "answer": "A"
  },
  "2_page_6_4": {
    "question": "Flavorings, Colorants, and Viscosity modifiers are all listed as components of what?",
    "options": {
      "A": "Syrup",
      "B": "Mucilage",
      "C": "Honey",
      "D": "Jellies"
    },
    "answer": "A"
  },
  "2_page_7": {
    "question": "How many types of syrups are listed on page 7?",
    "options": {
      "A": "4",
      "B": "5",
      "C": "6",
      "D": "7"
    },
    "answer": "C"
  },
  "2_page_7_2": {
    "question": "Which of the following is NOT listed as a type of syrup?",
    "options": {
      "A": "Simple syrup",
      "B": "Medicated syrup",
      "C": "Honey-Based Syrup",
      "D": "Artificial Syrup"
    },
    "answer": "C"
  },
  "2_page_7_3": {
    "question": "What is another name for 'Artificial Syrup'?",
    "options": {
      "A": "Non-Nutritive Syrup",
      "B": "Sorbitol-Based Syrup",
      "C": "Inverted Sugar Syrup",
      "D": "Simple Syrup"
    },
    "answer": "A"
  },
  "2_page_7_4": {
    "question": "'Inverted sugar syrup' and 'Sorbitol-Based Syrups' are listed as types of:",
    "options": {
      "A": "Syrups",
      "B": "Honeys",
      "C": "Mucilages",
      "D": "Jellies"
    },
    "answer": "A"
  },
  "2_page_8": {
    "question": "What are the only two components of 'Simple syrup'?",
    "options": {
      "A": "Purified water + sucrose",
      "B": "Purified water + sorbitol",
      "C": "Sucrose + medicinal substance",
      "D": "Water + flavoring"
    },
    "answer": "A"
  },
  "2_page_8_2": {
    "question": "What is the key component of a 'Medicated syrup'?",
    "options": {
      "A": "It contains a medicinal substance",
      "B": "It contains only sucrose",
      "C": "It contains artificial sweeteners",
      "D": "It contains flavorings"
    },
    "answer": "A"
  },
  "2_page_8_3": {
    "question": "What example is given for a 'Medicated syrup'?",
    "options": {
      "A": "Ephedrine sulphate syrup",
      "B": "Cocoa syrup",
      "C": "Orange syrup",
      "D": "Dlabstic Simple Syrup"
    },
    "answer": "A"
  },
  "2_page_8_4": {
    "question": "What is the purpose of Ephedrine sulphate syrup?",
    "options": {
      "A": "Treatment of cough",
      "B": "Sweetening agent",
      "C": "Flavoring",
      "D": "For diabetic patients"
    },
    "answer": "A"
  },
  "2_page_8_5": {
    "question": "'Flavored syrup' is also known as:",
    "options": {
      "A": "non-medicated",
      "B": "medicated",
      "C": "artificial",
      "D": "simple"
    },
    "answer": "A"
  },
  "2_page_8_6": {
    "question": "Which of the following is given as an example of a 'Flavored syrup'?",
    "options": {
      "A": "Ephedrine sulphate syrup",
      "B": "Raspberry syrup",
      "C": "Sorbitol-based syrup",
      "D": "Inverted sugar syrup"
    },
    "answer": "B"
  },
  "2_page_8_7": {
    "question": "Cocoa syrup and Orange syrup are examples of what type of syrup?",
    "options": {
      "A": "Simple syrup",
      "B": "Medicated syrup",
      "C": "Flavored syrup",
      "D": "Artificial syrup"
    },
    "answer": "C"
  },
  "2_page_9": {
    "question": "What two components make up 'Inverted sugar syrup'?",
    "options": {
      "A": "Sucrose and water",
      "B": "Glucose and fructose",
      "C": "Sorbitol and glycerol",
      "D": "Sucrose and saccharin"
    },
    "answer": "B"
  },
  "2_page_9_2": {
    "question": "How is inverted sugar syrup obtained from sucrose?",
    "options": {
      "A": "By hydrolysis",
      "B": "By agitation",
      "C": "By percolation",
      "D": "By adding preservatives"
    },
    "answer": "A"
  },
  "2_page_9_3": {
    "question": "What is 'hydrolysis'?",
    "options": {
      "A": "A reaction where a molecule breaks down by the addition of water",
      "B": "A reaction where sugar crystallizes",
      "C": "The process of dissolving sucrose with heat",
      "D": "The process of adding preservatives"
    },
    "answer": "A"
  },
  "2_page_9_4": {
    "question": "What is the correct chemical formula for the hydrolysis of sucrose?",
    "options": {
      "A": "$C_{6}H_{12}O_{6} \\rightarrow C_{12}H_{22}O_{11}$",
      "B": "$C_{12}H_{22}O_{11} + H_{2}O \\rightarrow C_{6}H_{12}O_{6} + C_{6}H_{12}O_{6}$",
      "C": "$C_{12}H_{22}O_{11} \\rightarrow 2x C_{6}H_{12}O_{6}$",
      "D": "$H_{2}O + C_{6}H_{12}O_{6} \\rightarrow C_{12}H_{22}O_{11}$"
    },
    "answer": "B"
  },
  "2_page_9_5": {
    "question": "At what temperature is the hydrolysis of sucrose typically maintained?",
    "options": {
      "A": "$0-10^{\\circ}C$",
      "B": "$20-30^{\\circ}C$",
      "C": "$50-60^{\\circ}C$",
      "D": "$90-100^{\\circ}C$"
    },
    "answer": "C"
  },
  "2_page_9_6": {
    "question": "The temperature range of $50-60^{\\circ}C$ is equivalent to:",
    "options": {
      "A": "$100-110^{\\circ}F$",
      "B": "$122-140^{\\circ}F$",
      "C": "$150-160^{\\circ}F$",
      "D": "$200-212^{\\circ}F$"
    },
    "answer": "B"
  },
  "2_page_10": {
    "question": "How is sorbitol described chemically?",
    "options": {
      "A": "A hexa-hydric alcohol",
      "B": "A monosaccharide",
      "C": "A disaccharide",
      "D": "A polymer"
    },
    "answer": "A"
  },
  "2_page_10_2": {
    "question": "How is sorbitol made?",
    "options": {
      "A": "By hydrolysis of sucrose",
      "B": "By hydrogenation of glucose",
      "C": "By extracting from acacia",
      "D": "By mixing cyclamate and saccharin"
    },
    "answer": "B"
  },
  "2_page_10_3": {
    "question": "In what form is sorbitol typically used?",
    "options": {
      "A": "A 70% w/w aqueous solution",
      "B": "A 85% w/v solution",
      "C": "A 60% w/w solution",
      "D": "A pure crystalline powder"
    },
    "answer": "A"
  },
  "2_page_10_4": {
    "question": "When is a preservative required in a sorbitol solution?",
    "options": {
      "A": "Always",
      "B": "When concentration is > 70%",
      "C": "When concentration is < 60% w/w",
      "D": "Never, it is self-preserving"
    },
    "answer": "C"
  },
  "2_page_10_5": {
    "question": "What is a key dental advantage of sorbitol?",
    "options": {
      "A": "It whitens teeth",
      "B": "It does not contribute to the formation of dental carries",
      "C": "It strengthens enamel",
      "D": "It replaces glucose"
    },
    "answer": "B"
  },
  "2_page_10_6": {
    "question": "How is sorbitol metabolized in the body?",
    "options": {
      "A": "It is converted to glucose",
      "B": "It is not metabolized",
      "C": "It is converted to fructose",
      "D": "It is converted to saccharin"
    },
    "answer": "A"
  },
  "2_page_10_7": {
    "question": "Why can sorbitol be used in non-nutritive vehicles despite being converted to glucose?",
    "options": {
      "A": "It is not rapidly absorbed and causes no significant hyperglycemia",
      "B": "It has zero calories",
      "C": "It is 200 times sweeter than sucrose",
      "D": "It is not irritating to the mouth"
    },
    "answer": "A"
  },
  "2_page_10_8": {
    "question": "Which of these is a property of sorbitol?",
    "options": {
      "A": "Chemically unstable",
      "B": "Chemically stable and inert",
      "C": "Irritating to the mouth",
      "D": "Supports mold growth at 70% w/w"
    },
    "answer": "B"
  },
  "2_page_11": {
    "question": "Artificial syrups are intended for which group of patients?",
    "options": {
      "A": "Patients with coughs",
      "B": "Patients with diabetes mellitus",
      "C": "Patients with gastrointestinal disorders",
      "D": "Unconscious patients"
    },
    "answer": "B"
  },
  "2_page_11_2": {
    "question": "Why are glycerin and propylene glycol not ideal substitutes in non-nutritive syrups?",
    "options": {
      "A": "They are glycogenetic substances",
      "B": "They cause cancer",
      "C": "They are not sweet",
      "D": "They support mold growth"
    },
    "answer": "A"
  },
  "2_page_11_3": {
    "question": "What does 'glycogenetic' mean?",
    "options": {
      "A": "They are converted into glucose in the body",
      "B": "They are non-nutritive",
      "C": "They are 200 times sweeter than sucrose",
      "D": "They are artificial"
    },
    "answer": "A"
  },
  "2_page_11_4": {
    "question": "'Dlabstic Simple Syrup' contained 6% cyclamate sodium and 0.6% of what?",
    "options": {
      "A": "Saccharin sodium",
      "B": "Aspartame",
      "C": "Sorbitol",
      "D": "Sucrose"
    },
    "answer": "A"
  },
  "2_page_11_5": {
    "question": "Why was cyclamate and saccharin use discontinued or limited?",
    "options": {
      "A": "Studies showed cyclamate could produce cancer",
      "B": "They were not sweet enough",
      "C": "They were too expensive",
      "D": "They were glycogenetic"
    },
    "answer": "A"
  },
  "2_page_11_6": {
    "question": "What sweetener is mentioned as being used now, which is about 200 times sweeter than sucrose?",
    "options": {
      "A": "Sorbitol",
      "B": "Saccharin",
      "C": "Cyclamate",
      "D": "Aspartame (implied)"
    },
    "answer": "D"
  },
  "2_page_11_7": {
    "question": "Artificial syrups are also known as:",
    "options": {
      "A": "Non-Nutritive Syrup",
      "B": "Medicated Syrup",
      "C": "Simple Syrup",
      "D": "Inverted Sugar Syrup"
    },
    "answer": "A"
  },
  "2_page_12": {
    "question": "Which of the following is NOT listed as a method for preparing syrup?",
    "options": {
      "A": "Solution with heat",
      "B": "Agitation without heat",
      "C": "Percolation",
      "D": "Hydrolysis"
    },
    "answer": "D"
  },
  "2_page_12_2": {
    "question": "What does the choice of the proper preparation method for syrup depend on?",
    "options": {
      "A": "The physical and chemical characteristics of the substances",
      "B": "The cost of the equipment",
      "C": "The desired color",
      "D": "The type of preservative used"
    },
    "answer": "A"
  },
  "2_page_12_3": {
    "question": "How many methods of syrup preparation are listed on page 12?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "C"
  },
  "2_page_13": {
    "question": "When is the 'Solution with heat' method used?",
    "options": {
      "A": "When the constituent is volatile or injured by heat",
      "B": "When the constituent is NOT volatile or injured by heat",
      "C": "When a slow process is desired",
      "D": "When using artificial sweeteners"
    },
    "answer": "B"
  },
  "2_page_13_2": {
    "question": "What is the main advantage of the 'Solution with heat' method?",
    "options": {
      "A": "It prevents inversion",
      "B": "It is rapid",
      "C": "It works for volatile components",
      "D": "It produces a lighter-colored syrup"
    },
    "answer": "B"
  },
  "2_page_13_3": {
    "question": "Why is 'excessive heating' of syrups at boiling temperature undesirable?",
    "options": {
      "A": "It causes crystallization",
      "B": "It causes more or less inversion of sucrose",
      "C": "It destroys the flavorings",
      "D": "It makes the syrup less sweet"
    },
    "answer": "B"
  },
  "2_page_13_4": {
    "question": "What is an increased tendency associated with the inversion of sucrose from excessive heat?",
    "options": {
      "A": "To ferment",
      "B": "To crystallize",
      "C": "To lose color",
      "D": "To become more stable"
    },
    "answer": "A"
  },
  "2_page_13_5": {
    "question": "In the 'Solution with heat' method, what is done after the sucrose is dissolved and heated?",
    "options": {
      "A": "It is strained, and sufficient water is added",
      "B": "It is immediately bottled",
      "C": "It is agitated for 12 hours",
      "D": "It is passed through a percolator"
    },
    "answer": "A"
  },
  "2_page_14": {
    "question": "Why does heating a syrup make it sweeter and darker?",
    "options": {
      "A": "Because levulose is sweeter than sucrose and causes darkening",
      "B": "Because dextrose is sweeter than sucrose and causes darkening",
      "C": "Because the heat caramelizes the sugar",
      "D": "Because water evaporates, concentrating the sugar"
    },
    "answer": "A"
  },
  "2_page_14_2": {
    "question": "According to page 14, inversion of sucrose produces what two substances?",
    "options": {
      "A": "Dextrose + Levulose",
      "B": "Sorbitol + Glycerol",
      "C": "Saccharin + Cyclamate",
      "D": "Propylene Glycol + Water"
    },
    "answer": "A"
  },
  "2_page_14_3": {
    "question": "Which component of invert sugar is sweeter than sucrose and causes darkening?",
    "options": {
      "A": "Dextrose",
      "B": "Levulose",
      "C": "Sucrose",
      "D": "The heat itself"
    },
    "answer": "B"
  },
  "2_page_14_4": {
    "question": "What is the term for the reaction where sucrose is broken down into dextrose and levulose?",
    "options": {
      "A": "Inversion",
      "B": "Percolation",
      "C": "Glycogenesis",
      "D": "Agitation"
    },
    "answer": "A"
  },
  "2_page_15": {
    "question": "When is the 'Agitation without heat' method used?",
    "options": {
      "A": "When the component is NOT volatile",
      "B": "When heat would cause the loss of a volatile constituent",
      "C": "When inversion of sucrose is desired",
      "D": "When a rapid process is needed"
    },
    "answer": "B"
  },
  "2_page_15_2": {
    "question": "Besides protecting volatile components, what is the other reason to use 'Agitation without heat'?",
    "options": {
      "A": "To avoid the heat-induced conversion of sucrose",
      "B": "To encourage heat-induced conversion",
      "C": "To make the syrup darker",
      "D": "To dissolve the sugar faster"
    },
    "answer": "A"
  },
  "2_page_15_3": {
    "question": "What size bottle is recommended for the 'Agitation without heat' method?",
    "options": {
      "A": "Exactly the size required",
      "B": "About twice the size required",
      "C": "Half the size required",
      "D": "A glass percolator"
    },
    "answer": "B"
  },
  "2_page_15_4": {
    "question": "Why is a bottle twice the size required used?",
    "options": {
      "A": "To permit active agitation and rapid solution",
      "B": "To prevent contamination",
      "C": "To allow for heating",
      "D": "To prevent crystallization"
    },
    "answer": "A"
  },
  "2_page_15_5": {
    "question": "What is important about the bottle during the 'Agitation without heat' process?",
    "options": {
      "A": "Stoppering the bottle",
      "B": "Leaving the bottle open",
      "C": "Heating the bottle",
      "D": "Cooling the bottle"
    },
    "answer": "A"
  },
  "2_page_16": {
    "question": "What is the 'Percolation' method of preparing syrup?",
    "options": {
      "A": "Vigorously shaking sucrose in a bottle",
      "B": "Heating sucrose and water",
      "C": "Passing an aqueous solution slowly through a bed of sucrose",
      "D": "Using hydrolysis to create invert sugar"
    },
    "answer": "C"
  },
  "2_page_16_2": {
    "question": "What kind of sugar MUST be used for percolation?",
    "options": {
      "A": "A coarse granular sugar",
      "B": "A fine powder sugar",
      "C": "Levulose",
      "D": "Sorbitol"
    },
    "answer": "A"
  },
  "2_page_16_3": {
    "question": "What happens if fine sugar is used in percolation?",
    "options": {
      "A": "It will dissolve too quickly",
      "B": "It will not dissolve",
      "C": "It will coalesce into a compact mass",
      "D": "It will cause inversion"
    },
    "answer": "C"
  },
  "2_page_16_4": {
    "question": "In the percolation method, what is the 'bed' in the percolator made of?",
    "options": {
      "A": "Crystalline sucrose",
      "B": "Gums",
      "C": "Acacia",
      "D": "Glass beads"
    },
    "answer": "A"
  },
  "2_page_17": {
    "question": "How is Syrup USP (85%w/v) described in terms of preservation?",
    "options": {
      "A": "It is self-preserved",
      "B": "It always requires a preservative",
      "C": "It is an excellent medium for microorganisms",
      "D": "It must be stored above 25°C"
    },
    "answer": "A"
  },
  "2_page_17_2": {
    "question": "What kind of sucrose solution is an excellent medium for microorganisms?",
    "options": {
      "A": "Dilute sucrose solutions",
      "B": "85% w/v solutions",
      "C": "Concentrated (>85%) solutions",
      "D": "Invert sugar solutions"
    },
    "answer": "A"
  },
  "2_page_17_3": {
    "question": "What is the maximum recommended storage temperature for syrups?",
    "options": {
      "A": "$25^{\\circ}$ C",
      "B": "$30^{\\circ}$ C",
      "C": "$50^{\\circ}$ C",
      "D": "$0^{\\circ}$ C"
    },
    "answer": "A"
  },
  "2_page_17_4": {
    "question": "Which of the following is listed as a preservative that can be added to syrups?",
    "options": {
      "A": "Methyl paraben (0.1%)",
      "B": "Aspartame (0.1%)",
      "C": "Sucrose (0.1-0.2%)",
      "D": "Levulose (0.1-0.2%)"
    },
    "answer": "A"
  },
  "2_page_17_5": {
    "question": "What is the recommended concentration for Benzoic acid or Sodium benzoate when used as a preservative?",
    "options": {
      "A": "0.1-0.2%",
      "B": "0.1%",
      "C": "0.5%",
      "D": "1.0%"
    },
    "answer": "A"
  },
  "2_page_17_6": {
    "question": "Why is the concentration of sucrose in syrup 'critical'?",
    "options": {
      "A": "In the control of microorganism's growth",
      "B": "For the taste",
      "C": "For the color",
      "D": "For the inversion process"
    },
    "answer": "A"
  },
  "2_page_18": {
    "question": "What is the first step (step 1) listed in the text for packaging of syrups?",
    "options": {
      "A": "Bottles are rinsed though Air-jet cleaning",
      "B": "Filling machines fill the bottles",
      "C": "Capping is done on bottle",
      "D": "Details are printed on bottles"
    },
    "answer": "A"
  },
  "2_page_18_2": {
    "question": "According to the diagram, what step comes immediately after 'Sealing'?",
    "options": {
      "A": "Capping",
      "B": "Coding",
      "C": "Labeling",
      "D": "Filling"
    },
    "answer": "A"
  },
  "2_page_18_3": {
    "question": "According to the diagram, what step comes immediately before 'Wrapping'?",
    "options": {
      "A": "Coding",
      "B": "Capping",
      "C": "Sealing",
      "D": "Labeling"
    },
    "answer": "D"
  },
  "2_page_18_4": {
    "question": "What is step 3 in the packaging description?",
    "options": {
      "A": "Filling machines with their automatic piston fill the bottles",
      "B": "Bottles are rinsed with Air-jet cleaning",
      "C": "Capping is done",
      "D": "Details are printed on bottles"
    },
    "answer": "A"
  },
  "2_page_18_5": {
    "question": "What is bound over the neck of the bottle for secure sealing (step 5)?",
    "options": {
      "A": "Plastic or aluminum capsules",
      "B": "A paper label",
      "C": "A barcode",
      "D": "A rubber stopper"
    },
    "answer": "A"
  },
  "2_page_18_6": {
    "question": "What information is printed on the bottles in step 6?",
    "options": {
      "A": "Packaging date & expiry date",
      "B": "The formula of the syrup",
      "C": "The name of the capper",
      "D": "The storage temperature"
    },
    "answer": "A"
  },
  "2_page_18_7": {
    "question": "In the diagram, what is the step between 'Capping' and 'Labeling'?",
    "options": {
      "A": "Coding",
      "B": "Filling",
      "C": "Sealing",
      "D": "Wrapping"
    },
    "answer": "A"
  },
  "2_page_19": {
    "question": "What is the definition of 'Shelf life'?",
    "options": {
      "A": "The length of time a product may be stored without becoming unsuitable for use",
      "B": "The time it takes to package a product",
      "C": "The time it takes for sugar to invert",
      "D": "The time a product can be heated"
    },
    "answer": "A"
  },
  "2_page_19_2": {
    "question": "What substance provides 'more powerful preserving qualities' and a 'longer shelf life'?",
    "options": {
      "A": "Invert sugar",
      "B": "Sucrose",
      "C": "Sorbitol",
      "D": "Preservatives like methyl paraben"
    },
    "answer": "A"
  },
  "2_page_19_3": {
    "question": "What is the approximate shelf life of partial inverts?",
    "options": {
      "A": "One week",
      "B": "One month",
      "C": "Six months",
      "D": "Six years"
    },
    "answer": "C"
  },
  "2_page_19_4": {
    "question": "How can crystallized invert sugar solutions be restored to their liquid state?",
    "options": {
      "A": "By gently heating",
      "B": "By vigorous agitation",
      "C": "By adding more water",
      "D": "By adding a preservative"
    },
    "answer": "A"
  },
  "2_page_20": {
    "question": "How is 'Honey' defined?",
    "options": {
      "A": "A secretion deposited in the honeycomb of the bee",
      "B": "A solution of sucrose and water",
      "C": "An extract from the acacia plant",
      "D": "A type of non-nutritive sweetener"
    },
    "answer": "A"
  },
  "2_page_20_2": {
    "question": "Honey is described as a thick liquid preparation similar to:",
    "options": {
      "A": "Syrups",
      "B": "Mucilage",
      "C": "Jellies",
      "D": "Elixirs"
    },
    "answer": "A"
  },
  "2_page_20_3": {
    "question": "When was honey most widely used as a sweetening agent?",
    "options": {
      "A": "Before sugar was available",
      "B": "After 2000",
      "C": "In diabetic patients",
      "D": "In medicated preparations"
    },
    "answer": "A"
  },
  "2_page_21": {
    "question": "How is 'Mucilage' described?",
    "options": {
      "A": "Thick, viscid, adhesive liquids",
      "B": "Sweet, saturated solutions",
      "C": "Non-aqueous solutions",
      "D": "Jelly-like preparations"
    },
    "answer": "A"
  },
  "2_page_21_2": {
    "question": "How is mucilage produced?",
    "options": {
      "A": "By extracting from vegetable substances like acacia or tragacanth",
      "B": "From the honeycomb of the bee",
      "C": "By inverting sucrose",
      "D": "By hydrogenating glucose"
    },
    "answer": "A"
  },
  "2_page_21_3": {
    "question": "What is the primary use of mucilage listed?",
    "options": {
      "A": "As a suspending agent for insoluble substances",
      "B": "As a sweetening agent",
      "C": "As a topical anesthetic",
      "D": "As a lubricant"
    },
    "answer": "A"
  },
  "2_page_21_4": {
    "question": "Why is mucilage a good suspending agent?",
    "options": {
      "A": "Its viscosity prevent immediate sedimentation",
      "B": "It is adhesive",
      "C": "It is extracted from vegetables",
      "D": "It decomposes quickly"
    },
    "answer": "A"
  },
  "2_page_21_5": {
    "question": "What is a major disadvantage of mucilage?",
    "options": {
      "A": "It is liable to decomposition and should be immediately used",
      "B": "It is not viscid",
      "C": "It causes sedimentation",
      "D": "It cannot be extracted"
    },
    "answer": "A"
  },
  "2_page_21_6": {
    "question": "What are acacia and tragacanth examples of?",
    "options": {
      "A": "Vegetable substances containing mucilaginous principle",
      "B": "Artificial sweeteners",
      "C": "Preservatives",
      "D": "Non-aqueous solvents"
    },
    "answer": "A"
  },
  "2_page_22": {
    "question": "How are 'Jellys' defined?",
    "options": {
      "A": "Preparations having a jelly-like consistency",
      "B": "Thick, viscid, adhesive liquids",
      "C": "Sweet, saturated aqueous solutions",
      "D": "Non-aqueous solutions"
    },
    "answer": "A"
  },
  "2_page_22_2": {
    "question": "Like mucilage, jellies are also prepared from:",
    "options": {
      "A": "Gums",
      "B": "Honey",
      "C": "Sucrose",
      "D": "Sorbitol"
    },
    "answer": "A"
  },
  "2_page_22_3": {
    "question": "What is a primary use for jellies?",
    "options": {
      "A": "As lubricants for surgical gloves and catheters",
      "B": "As a sweetening agent",
      "C": "As a suspending agent",
      "D": "As a vehicle for cough syrup"
    },
    "answer": "A"
  },
  "2_page_22_4": {
    "question": "What is Lidocaine HCl Jelly USP used for?",
    "options": {
      "A": "As a topical anesthetic",
      "B": "As a lubricant for surgical gloves",
      "C": "As a sweetening agent",
      "D": "As a suspending agent"
    },
    "answer": "A"
  },
  "2_page_23": {
    "question": "What is the title shown on page 23?",
    "options": {
      "A": "Pharmaceutical Solution, Lecture 3",
      "B": "Pharmaceutical Solution, Lecture 2",
      "C": "Non-Aqueous Solutions",
      "D": "Viscid Aqueous Solutions"
    },
    "answer": "A"
  },
  "2_page_24": {
    "question": "What is a 'Non-aqueous solution'?",
    "options": {
      "A": "A solution using any solvent other than water",
      "B": "A solution using only water",
      "C": "A viscid solution",
      "D": "A solid preparation"
    },
    "answer": "A"
  },
  "2_page_24_2": {
    "question": "What is a key requirement for a non-aqueous solvent?",
    "options": {
      "A": "It must not exert pharmacological activity by its own",
      "B": "It must be viscid",
      "C": "It must be sweet",
      "D": "It must be volatile"
    },
    "answer": "A"
  },
  "2_page_24_3": {
    "question": "When is a non-aqueous solution used?",
    "options": {
      "A": "When the drug is unstable in an aqueous system",
      "B": "When the drug is highly soluble in water",
      "C": "When a rapid onset of action is needed",
      "D": "When the patient is unconscious"
    },
    "answer": "A"
  },
  "2_page_24_4": {
    "question": "Non-aqueous solutions are also used when what type of therapy is needed?",
    "options": {
      "A": "(I.M) depot therapy",
      "B": "Oral therapy",
      "C": "Topical anesthesia",
      "D": "Nasal irrigation"
    },
    "answer": "A"
  },
  "2_page_25": {
    "question": "Which of the following is NOT listed as a desired property of non-aqueous solvents?",
    "options": {
      "A": "Non-irritant",
      "B": "Non-toxic",
      "C": "Inert",
      "D": "Pharmacologically active"
    },
    "answer": "D"
  },
  "2_page_25_2": {
    "question": "What is a disadvantage of some non-aqueous solvents like acetone and benzene?",
    "options": {
      "A": "They are not used for internal products",
      "B": "They are not inert",
      "C": "They are too viscous",
      "D": "They are unstable"
    },
    "answer": "A"
  },
  "2_page_25_3": {
    "question": "Which of the following is listed as an example of a non-aqueous solvent?",
    "options": {
      "A": "Fixed oils of vegetable origin",
      "B": "Aromatic water",
      "C": "Purified water",
      "D": "Tap water"
    },
    "answer": "A"
  },
  "2_page_25_4": {
    "question": "Glycols and glycerol are examples of what type of non-aqueous solvent?",
    "options": {
      "A": "Fixed oils",
      "B": "Alcohols",
      "C": "Polyhydric Alcohols",
      "D": "Ethers"
    },
    "answer": "C"
  },
  "2_page_25_5": {
    "question": "Which of these is NOT listed as an example of a non-aqueous solvent?",
    "options": {
      "A": "Liquid paraffin",
      "B": "Dimethyl sulphoxide (DMSO)",
      "C": "Xylene",
      "D": "Sodium benzoate"
    },
    "answer": "D"
  },
  "2_page_25_6": {
    "question": "A disadvantage of non-aqueous solvents is that they have 'Limited' use for:",
    "options": {
      "A": "Parental products",
      "B": "Topical products",
      "C": "Internal products",
      "D": "Oral products"
    },
    "answer": "A"
  },
  "2_page_26": {
    "question": "Which of the following is given as an example of a 'Fixed oil of vegetable origin'?",
    "options": {
      "A": "Sesame oil",
      "B": "Liquid paraffin",
      "C": "Acetone",
      "D": "Glycerol"
    },
    "answer": "A"
  },
  "2_page_26_2": {
    "question": "What is another name for 'Fixed oil'?",
    "options": {
      "A": "Non-volatile oil",
      "B": "Volatile oil",
      "C": "Mineral oil",
      "D": "Alcohol"
    },
    "answer": "A"
  },
  "2_page_26_3": {
    "question": "What is the main disadvantage of fixed oils?",
    "options": {
      "A": "Unpleasant to be used internally",
      "B": "They are volatile",
      "C": "They are not inert",
      "D": "They are unstable"
    },
    "answer": "A"
  },
  "2_page_26_4": {
    "question": "How can the unpleasantness of fixed oils for internal use be overcome?",
    "options": {
      "A": "By using them as an emulsion",
      "B": "By heating them",
      "C": "By adding sugar",
      "D": "They cannot be used internally"
    },
    "answer": "A"
  },
  "2_page_26_5": {
    "question": "Olive oil, Soya oil, and Castor oil are all examples of:",
    "options": {
      "A": "Fixed oil of vegetable origin",
      "B": "Mineral oils",
      "C": "Polyhydric alcohols",
      "D": "Solvents used for internal products"
    },
    "answer": "A"
  },
  "2_page_27": {
    "question": "What is another name for 'Liquid Paraffin'?",
    "options": {
      "A": "Mineral oil",
      "B": "Fixed oil",
      "C": "Vegetable oil",
      "D": "Olive oil"
    },
    "answer": "A"
  },
  "2_page_27_2": {
    "question": "How is liquid paraffin typically used?",
    "options": {
      "A": "In topical applications in emulsion form",
      "B": "Internally as a solvent",
      "C": "As a preservative",
      "D": "As a sweetening agent"
    },
    "answer": "A"
  },
  "2_page_27_3": {
    "question": "What is the precaution listed for liquid paraffin?",
    "options": {
      "A": "It has an emollient cathartic effect when given internally",
      "B": "It is unstable in aqueous systems",
      "C": "It is volatile",
      "D": "It is toxic"
    },
    "answer": "A"
  },
  "2_page_27_4": {
    "question": "Why is liquid paraffin (mineral oil) used in topical applications?",
    "options": {
      "A": "It is oily in nature",
      "B": "It is pleasant to be used internally",
      "C": "It has a cathartic effect",
      "D": "It is a vegetable oil"
    },
    "answer": "A"
  },
  "2_page_28": {
    "question": "What is the 'second most commonly used solvent in pharmacy'?",
    "options": {
      "A": "Alcohol",
      "B": "Water",
      "C": "Glycerol",
      "D": "Fixed oils"
    },
    "answer": "A"
  },
  "2_page_28_2": {
    "question": "What is the advantage of a 'hydro-alcoholic mixture'?",
    "options": {
      "A": "It can dissolve both alcohol-soluble and water-soluble substances",
      "B": "It has no alcohol content",
      "C": "It is non-toxic for children",
      "D": "It is a type of fixed oil"
    },
    "answer": "A"
  },
  "2_page_28_3": {
    "question": "Besides being a solvent, what is another use for alcohol in preparations?",
    "options": {
      "A": "As an anti-microbial preservative",
      "B": "As a sweetening agent",
      "C": "As a viscosity modifier",
      "D": "As a non-nutritive sweetener"
    },
    "answer": "A"
  },
  "2_page_28_4": {
    "question": "What is the FDA recommended alcohol content limit for OTC oral products for children 6-12 years?",
    "options": {
      "A": "0.5%",
      "B": "5%",
      "C": "10%",
      "D": "15%"
    },
    "answer": "B"
  },
  "2_page_28_5": {
    "question": "What is the FDA recommended alcohol content limit for OTC oral products for children above 12 years?",
    "options": {
      "A": "0.5%",
      "B": "5%",
      "C": "10%",
      "D": "15%"
    },
    "answer": "C"
  },
  "2_page_28_6": {
    "question": "What is the FDA recommended alcohol content limit for OTC oral products for children (under 6)?",
    "options": {
      "A": "0.5%",
      "B": "5%",
      "C": "10%",
      "D": "Not mentioned"
    },
    "answer": "A"
  },
  "2_page_29": {
    "question": "What is listed as the main advantage of alcohol as a solvent?",
    "options": {
      "A": "Its miscibility with water and ability to dissolve water-insoluble ingredients",
      "B": "Its non-toxic effects",
      "C": "Its sweet taste",
      "D": "Its low cost"
    },
    "answer": "A"
  },
  "2_page_29_2": {
    "question": "What is the main disadvantage of alcohol in pharmaceutical products?",
    "options": {
      "A": "Undesired pharmacological and toxic effects",
      "B": "Poor miscibility with water",
      "C": "Inability to dissolve flavors",
      "D": "It is not a preservative"
    },
    "answer": "A"
  },
  "2_page_29_3": {
    "question": "In which patient group is the disadvantage of alcohol particularly noted?",
    "options": {
      "A": "Children",
      "B": "Elderly",
      "C": "Diabetics",
      "D": "Unconscious patients"
    },
    "answer": "A"
  },
  "2_page_29_4": {
    "question": "What water-insoluble ingredients can alcohol dissolve?",
    "options": {
      "A": "Insoluble drugs, flavors and preservatives",
      "B": "Only insoluble drugs",
      "C": "Only flavors",
      "D": "Only preservatives"
    },
    "answer": "A"
  },
  "2_page_30": {
    "question": "What is 'Diluted alcohol'?",
    "options": {
      "A": "A mixture of equal volumes of purified water and alcohol",
      "B": "Alcohol with < 0.5% concentration",
      "C": "Isopropyl alcohol",
      "D": "Glycerol"
    },
    "answer": "A"
  },
  "2_page_30_2": {
    "question": "Which type of alcohol is used EXTERNALLY as a rubefacient and germicide?",
    "options": {
      "A": "Isopropyl alcohol",
      "B": "Diluted alcohol",
      "C": "Glycerol",
      "D": "Propylene Glycol"
    },
    "answer": "A"
  },
  "2_page_30_3": {
    "question": "What defines a 'Polyhydric Alcohol'?",
    "options": {
      "A": "It contains more than one -OH group",
      "B": "It contains two -OH groups",
      "C": "It contains three -OH groups",
      "D": "It is a polymer"
    },
    "answer": "A"
  },
  "2_page_30_4": {
    "question": "How many hydroxyl groups do 'Glycols' have?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "1",
      "D": "Many"
    },
    "answer": "A"
  },
  "2_page_30_5": {
    "question": "How many hydroxyl groups does 'Glycerol' have?",
    "options": {
      "A": "3",
      "B": "2",
      "C": "1",
      "D": "Many"
    },
    "answer": "A"
  },
  "2_page_30_6": {
    "question": "Which of these is a polymer composed of repeating units of the monomer ethylene oxide?",
    "options": {
      "A": "Propylene Glycol (PG)",
      "B": "Polyethylene Glycol (PEG)",
      "C": "Glycerol",
      "D": "Isopropyl alcohol"
    },
    "answer": "B"
  },
  "2_page_30_7": {
    "question": "When glycerol is used in topical formulations, what is its role?",
    "options": {
      "A": "Emollient",
      "B": "Solvent",
      "C": "Sweetening agent",
      "D": "Preservative"
    },
    "answer": "A"
  },
  "2_page_30_8": {
    "question": "Which of these is NOT listed as a use for glycerol in ORAL solutions?",
    "options": {
      "A": "Solvent",
      "B": "Sweetening agent",
      "C": "Preservative",
      "D": "Emollient"
    },
    "answer": "D"
  },
  "2_page_30_9": {
    "question": "When used in parenteral formulations, what is the role of glycerol?",
    "options": {
      "A": "Solvent",
      "B": "Emollient",
      "C": "Sweetening agent",
      "D": "Viscosity-increasing agent"
    },
    "answer": "A"
  },
  "2_page_30_10": {
    "question": "Propylene Glycol (PG) and Polyethylene Glycol (PEG) are both examples of:",
    "options": {
      "A": "Glycols",
      "B": "Glycerols",
      "C": "Diluted alcohols",
      "D": "Fixed oils"
    },
    "answer": "A"
  },
  "2_page_30_11": {
    "question": "What is the formula given for Polyethylene Glycol (PEG)?",
    "options": {
      "A": "$HO-CH_{2}-OH$",
      "B": "$H-[O-CH_{2}-CH_{2}]_{n}-OH$",
      "C": "$C_{12}H_{22}O_{11}$",
      "D": "It is not listed"
    },
    "answer": "B"
  },
  "q1": {
    "question": "According to the classification chart on page 8, 'Elixirs' and 'Tinctures' are examples of what?",
    "options": {
      "A": "Aqueous Solutions",
      "B": "Viscid Aqueous Solutions",
      "C": "Non-Aqueous Solutions",
      "D": "Syrups"
    },
    "answer": "C"
  },
  "q2": {
    "question": "Which of these is classified as a 'Non-Aqueous' solution on the page 8 chart?",
    "options": {
      "A": "Mucilage",
      "B": "Syrups",
      "C": "Linctus",
      "D": "Enemas"
    },
    "answer": "C"
  },
  "q3": {
    "question": "Which of these is classified as a 'Viscid Aqueous' solution on the page 8 chart?",
    "options": {
      "A": "Jellies",
      "B": "Glycerins",
      "C": "Collodions",
      "D": "Spirits"
    },
    "answer": "A"
  },
  "q4": {
    "question": "How are 'Elixirs' defined?",
    "options": {
      "A": "Thick, viscid, adhesive liquids for external use.",
      "B": "Clear, pleasantly flavored, sweetened hydro-alcoholic liquids for oral administration.",
      "C": "Sweet concentrated aqueous solutions of sucrose.",
      "D": "Alcoholic extracts of plant material."
    },
    "answer": "B"
  },
  "q5": {
    "question": "What are the main ingredients in elixirs?",
    "options": {
      "A": "Ethanol and water",
      "B": "Sucrose and water",
      "C": "Pyroxylin and ether",
      "D": "Gums and water"
    },
    "answer": "A"
  },
  "q6": {
    "question": "Which substance is NOT listed as an additional ingredient often used in elixirs?",
    "options": {
      "A": "Glycerin",
      "B": "Propylene glycol",
      "C": "Acacia",
      "D": "Syrups"
    },
    "answer": "C"
  },
  "q7": {
    "question": "At what alcohol concentration are elixirs usually self-preserving?",
    "options": {
      "A": "More than 1% to 2%",
      "B": "More than 5%",
      "C": "More than 10 to 12%",
      "D": "More than 25%"
    },
    "answer": "C"
  },
  "q8": {
    "question": "How are elixirs typically prepared?",
    "options": {
      "A": "By simple solution with agitation",
      "B": "By percolation",
      "C": "By maceration",
      "D": "By hydrolysis"
    },
    "answer": "A"
  },
  "q9": {
    "question": "Phenobarbital elixir and Theophylline Elixir are given as examples of what?",
    "options": {
      "A": "Elixirs prepared by simple solution",
      "B": "Elixirs that are not self-preserving",
      "C": "Tinctures",
      "D": "Spirits"
    },
    "answer": "A"
  },
  "q10": {
    "question": "According to the table, what is a key difference between syrups and elixirs regarding alcohol?",
    "options": {
      "A": "Alcohol is necessary in syrups, but not elixirs.",
      "B": "Alcohol is not necessary in syrups, but is necessary in elixirs.",
      "C": "Both require alcohol.",
      "D": "Neither requires alcohol."
    },
    "answer": "B"
  },
  "q11": {
    "question": "How does the sweetness and viscosity of elixirs compare to syrups?",
    "options": {
      "A": "Elixirs are sweeter and more viscous.",
      "B": "Elixirs are less sweet and less viscous.",
      "C": "Elixirs are sweeter and less viscous.",
      "D": "Elixirs are less sweet and more viscous."
    },
    "answer": "B"
  },
  "q12": {
    "question": "Which statement about the stability and formulation of syrups vs. elixirs is correct?",
    "options": {
      "A": "Syrups are more stable and easier to formulate.",
      "B": "Elixirs are more stable and easier to formulate.",
      "C": "Syrups are more stable but harder to formulate.",
      "D": "Elixirs are less stable but easier to formulate."
    },
    "answer": "B"
  },
  "q13": {
    "question": "How do syrups and elixirs compare in masking the taste of medicinal agents?",
    "options": {
      "A": "Syrups are less effective than elixirs.",
      "B": "Elixirs are more effective than syrups.",
      "C": "Syrups are more effective than elixirs.",
      "D": "They are equally effective."
    },
    "answer": "C"
  },
  "q14": {
    "question": "Which preparation is noted as always being a 'clear formulation'?",
    "options": {
      "A": "Syrups",
      "B": "Elixirs",
      "C": "Both",
      "D": "Neither"
    },
    "answer": "B"
  },
  "q15": {
    "question": "Which preparation can be used for Diabetic patients easily?",
    "options": {
      "A": "Sucrose Syrup",
      "B": "Elixirs",
      "C": "Both",
      "D": "Neither"
    },
    "answer": "B"
  },
  "q16": {
    "question": "What happens when an aqueous solution is added to an elixir?",
    "options": {
      "A": "A partial precipitation of ingredients may occur.",
      "B": "The elixir becomes sweeter.",
      "C": "The solution becomes more stable.",
      "D": "The alcoholic content increases."
    },
    "answer": "A"
  },
  "q17": {
    "question": "Why does precipitation occur when water is added to an elixir?",
    "options": {
      "A": "Due to the reduced alcoholic content of the final preparation.",
      "B": "Due to the increased sugar content.",
      "C": "Because alcohol precipitates water.",
      "D": "Because the elixir is self-preserving."
    },
    "answer": "A"
  },
  "q18": {
    "question": "Alcohol in elixirs precipitates what kind of substances from aqueous solutions?",
    "options": {
      "A": "Water-soluble substances like tragacanth and acacia.",
      "B": "Alcohol-soluble substances like flavors.",
      "C": "Oily substances.",
      "D": "Pyroxylin."
    },
    "answer": "A"
  },
  "q19": {
    "question": "What is a 'Tincture'?",
    "options": {
      "A": "An alcoholic extract of plant or animal material.",
      "B": "A clear, sweetened hydro-alcoholic liquid.",
      "C": "A liquid preparation containing pyroxylin.",
      "D": "A solution of medicinal substances in glycerin."
    },
    "answer": "A"
  },
  "q20": {
    "question": "What is the typical ethanol percentage for an alcoholic tincture?",
    "options": {
      "A": "At least 10-12%",
      "B": "At least 25-60%",
      "C": "Less than 5%",
      "D": "Exactly 99%"
    },
    "answer": "B"
  },
  "q21": {
    "question": "In herbal medicine, what is the 'most common' ethanol percentage for tinctures?",
    "options": {
      "A": "25%",
      "B": "50%",
      "C": "75%",
      "D": "90%"
    },
    "answer": "A"
  },
  "q22": {
    "question": "What are the three basic solvents used to make tinctures?",
    "options": {
      "A": "Alcohol, Glycerin, and Vinegar",
      "B": "Ethanol, Ether, and Water",
      "C": "Water, Sorbitol, and Propylene Glycol",
      "D": "Acetone, Benzene, and Petroleum Ether"
    },
    "answer": "A"
  },
  "q23": {
    "question": "Which of the following is NOT a method for preparing tinctures?",
    "options": {
      "A": "Maceration",
      "B": "Percolation",
      "C": "Simple solution",
      "D": "Hydrolysis"
    },
    "answer": "D"
  },
  "q24": {
    "question": "What is 'Maceration'?",
    "options": {
      "A": "Soaking the comminuted drug in a menstruum.",
      "B": "Slowly passing a solvent through a column of drug.",
      "C": "Dissolving a chemical by agitation.",
      "D": "Adding an aqueous solution to an elixir."
    },
    "answer": "A"
  },
  "q25": {
    "question": "What is 'Percolation'?",
    "options": {
      "A": "Soaking the drug.",
      "B": "The slow passage of a suitable solvent through a column of drug.",
      "C": "A chemical reaction or dilution.",
      "D": "Evaporation of ether and ethanol."
    },
    "answer": "B"
  },
  "q26": {
    "question": "In percolation, what is the collected extractive called?",
    "options": {
      "A": "The percolate",
      "B": "The menstruum",
      "C": "The collodion",
      "D": "The tincture"
    },
    "answer": "A"
  },
  "q27": {
    "question": "Tincture of Iodine is prepared by which method?",
    "options": {
      "A": "Maceration",
      "B": "Percolation",
      "C": "Simple solution",
      "D": "Extraction"
    },
    "answer": "C"
  },
  "q28": {
    "question": "Tincture of Belladona and Tincture of Digitalis are prepared by which method?",
    "options": {
      "A": "Maceration",
      "B": "Percolation",
      "C": "Simple solution",
      "D": "Maceration and Percolation"
    },
    "answer": "B"
  },
  "q29": {
    "question": "Tincture of Benzoin is prepared by which method?",
    "options": {
      "A": "Maceration",
      "B": "Percolation",
      "C": "Simple solution",
      "D": "Maceration and Simple Solution"
    },
    "answer": "A"
  },
  "q30": {
    "question": "How are 'Spirits' defined?",
    "options": {
      "A": "A preparation of high alcoholic strength of volatile substances.",
      "B": "An alcoholic extract of non-volatile plant material.",
      "C": "A liquid preparation containing pyroxylin in ether.",
      "D": "A sweetened hydro-alcoholic liquid."
    },
    "answer": "A"
  },
  "q31": {
    "question": "What happens when spirits are diluted with aqueous solutions?",
    "options": {
      "A": "Turbidity may occur.",
      "B": "The solution becomes clearer.",
      "C": "The alcoholic strength increases.",
      "D": "It becomes self-preserving."
    },
    "answer": "A"
  },
  "q32": {
    "question": "The active ingredient in a spirit can be a gas, liquid, or:",
    "options": {
      "A": "Solid",
      "B": "Plasma",
      "C": "Volatile substance only",
      "D": "Non-volatile substance only"
    },
    "answer": "A"
  },
  "q33": {
    "question": "What is the most common use for spirits?",
    "options": {
      "A": "Internally for medicinal value",
      "B": "By inhalation",
      "C": "As flavoring agents",
      "D": "As a solvent"
    },
    "answer": "C"
  },
  "q34": {
    "question": "How should spirits be stored?",
    "options": {
      "A": "In tight, light-resistant containers and in a cool place.",
      "B": "In open containers in a warm place.",
      "C": "In any container, as they are very stable.",
      "D": "In a refrigerator."
    },
    "answer": "A"
  },
  "q35": {
    "question": "What is 'Collodion'?",
    "options": {
      "A": "Liquid preparations containing pyroxylin in a mixture of ethyl ether and ethanol.",
      "B": "A solution of medicinal substances in glycerin.",
      "C": "An alcoholic extract of plant material.",
      "D": "A high-alcohol-strength solution of volatile oils."
    },
    "answer": "A"
  },
  "q36": {
    "question": "What is 'pyroxylin'?",
    "options": {
      "A": "A nitrocellulose",
      "B": "A volatile oil",
      "C": "A type of alcohol",
      "D": "A sugar"
    },
    "answer": "A"
  },
  "q37": {
    "question": "What happens when collodion is applied to the skin?",
    "options": {
      "A": "The ether and ethanol evaporate, leaving a film of pyroxylin.",
      "B": "It is absorbed immediately.",
      "C": "It acts as a counterirritant.",
      "D": "It dissolves the skin."
    },
    "answer": "A"
  },
  "q38": {
    "question": "What is Salicylic Acid Collodion USP used for?",
    "options": {
      "A": "As a keratolytic agent for corns and warts.",
      "B": "As a flavoring agent.",
      "C": "As a skin protectant.",
      "D": "As a topical anesthetic."
    },
    "answer": "A"
  },
  "q39": {
    "question": "How is collodion made 'flexible'?",
    "options": {
      "A": "By the addition of castor oil and camphor.",
      "B": "By adding more salicylic acid.",
      "C": "By increasing the ethanol content.",
      "D": "By adding water."
    },
    "answer": "A"
  },
  "q40": {
    "question": "What are 'Liniments'?",
    "options": {
      "A": "Solutions or mixtures of various substances in oil, alcoholic solutions of soaps, or emulsions.",
      "B": "Liquid preparations containing pyroxylin in ether.",
      "C": "High-alcohol-strength solutions of volatile substances.",
      "D": "Solutions of medicinal substances in glycerin."
    },
    "answer": "A"
  },
  "q41": {
    "question": "How are liniments intended to be used?",
    "options": {
      "A": "For external application only, applied with rubbing.",
      "B": "For oral administration as a flavoring agent.",
      "C": "Internally for depot therapy.",
      "D": "As a vehicle for elixirs."
    },
    "answer": "A"
  },
  "q42": {
    "question": "What is the effect of 'alcoholic liniments'?",
    "options": {
      "A": "Rubefaciant and counterirritant effects.",
      "B": "Protective coating.",
      "C": "Keratolytic effect.",
      "D": "Anesthetic effect."
    },
    "answer": "A"
  },
  "q43": {
    "question": "How does the action of 'oily liniments' compare to alcoholic ones?",
    "options": {
      "A": "They are milder in action and may be protective.",
      "B": "They are stronger and have counterirritant effects.",
      "C": "They are keratolytic.",
      "D": "They evaporate to leave a film."
    },
    "answer": "A"
  },
  "q44": {
    "question": "What is the main precaution for using liniments?",
    "options": {
      "A": "Should not be applied to skin that is bruised or broken.",
      "B": "Should only be used on broken skin.",
      "C": "Should be diluted with water before use.",
      "D": "Should be stored in a warm place."
    },
    "answer": "A"
  },
  "q45": {
    "question": "What are 'Glycerins' (glycerites)?",
    "options": {
      "A": "Solutions of medicinal substances in not less than 50% by weight of glycerin.",
      "B": "Solutions containing pyroxylin.",
      "C": "Alcoholic extracts of plant material.",
      "D": "Solutions in oil or alcoholic solutions of soaps."
    },
    "answer": "A"
  },
  "q46": {
    "question": "What is a key physical property of most glycerins?",
    "options": {
      "A": "They are extremely viscous.",
      "B": "They are non-viscous.",
      "C": "They evaporate quickly.",
      "D": "They are powders."
    },
    "answer": "A"
  },
  "q47": {
    "question": "What is a major advantage of glycerin as a solvent?",
    "options": {
      "A": "It forms permanent and concentrated solutions not otherwise obtainable.",
      "B": "It is non-viscous.",
      "C": "It has a rubefaciant effect.",
      "D": "It leaves a film on the skin."
    },
    "answer": "A"
  },
  "q48": {
    "question": "What is Antipyrine and Benzocaine Otic Solution USP an example of?",
    "options": {
      "A": "A glycerin (glycerite)",
      "B": "A liniment",
      "C": "A collodion",
      "D": "A spirit"
    },
    "answer": "A"
  },
  "q49": {
    "question": "What is glycerin alone used for in otic preparations?",
    "options": {
      "A": "To aid in the removal of cerumen.",
      "B": "As a counterirritant.",
      "C": "As an anesthetic.",
      "D": "To form a protective film."
    },
    "answer": "A"
  },
  "q50": {
    "question": "What property of glycerin allows it to be used as a 'humectant'?",
    "options": {
      "A": "Its hygroscopicity",
      "B": "Its high viscosity",
      "C": "Its agreeable taste",
      "D": "Its miscibility with water"
    },
    "answer": "A"
  },
  "q51": {
    "question": "Which of these is NOT listed as an advantage of glycerins?",
    "options": {
      "A": "Agreeable taste and high viscosity",
      "B": "Miscible with water and alcohol",
      "C": "Useful as humectants",
      "D": "Explodes when triturated with oxidizing agents"
    },
    "answer": "D"
  },
  "q52": {
    "question": "What is a major disadvantage (safety hazard) of glycerin?",
    "options": {
      "A": "An explosion may occur if triturated with strong oxidizing agents.",
      "B": "It is contaminated with iron.",
      "C": "It is not miscible with water.",
      "D": "It has an unpleasant taste."
    },
    "answer": "A"
  },
  "q53": {
    "question": "Which substance is NOT listed as a strong oxidizing agent that can cause an explosion with glycerin?",
    "options": {
      "A": "Chromium trioxide",
      "B": "Potassium chlorate",
      "C": "Potassium permanganate",
      "D": "Iron"
    },
    "answer": "D"
  },
  "q54": {
    "question": "What occasional contaminant in glycerin can cause a 'darkening in color'?",
    "options": {
      "A": "Iron",
      "B": "Chromium",
      "C": "Potassium",
      "D": "Benzene"
    },
    "answer": "A"
  },
  "q55": {
    "question": "What are 'Excipients'?",
    "options": {
      "A": "Physiologically inert compounds included in the formulation.",
      "B": "The main active drug.",
      "C": "Only non-aqueous solvents.",
      "D": "Substances that cause pharmacological effects."
    },
    "answer": "A"
  },
  "q56": {
    "question": "Which of these is NOT listed as a primary purpose of excipients?",
    "options": {
      "A": "Facilitate administration (e.g., palatability).",
      "B": "Protect the formulation from instability.",
      "C": "Enhance the solubility of the therapeutic agent.",
      "D": "Act as the main therapeutic agent."
    },
    "answer": "D"
  },
  "q57": {
    "question": "What two examples are given for 'facilitating administration'?",
    "options": {
      "A": "Pourability and palatability",
      "B": "Physical and chemical stability",
      "C": "Solubility and stability",
      "D": "Clarity and color"
    },
    "answer": "A"
  },
  "q58": {
    "question": "Which of the following is NOT listed as a type of excipient in pharmaceutical solutions?",
    "options": {
      "A": "Buffers",
      "B": "Antioxidants",
      "C": "Coloring agents",
      "D": "Keratolytic agents"
    },
    "answer": "D"
  },
  "q59": {
    "question": "Sweetening agents, Flavoring Agents, and Viscosity-Enhancing Agents are all examples of what?",
    "options": {
      "A": "Excipients",
      "B": "Non-aqueous solvents",
      "C": "Active drugs",
      "D": "Strong oxidizing agents"
    },
    "answer": "A"
  },
  "q60": {
    "question": "What is the definition of a 'Buffer'?",
    "options": {
      "A": "An aqueous solution of a weak acid & its conjugate base OR a weak base & its conjugate acid.",
      "B": "A numeric scale used to specify acidity.",
      "C": "A molecule that inhibits oxidation.",
      "D": "A physiologically inert compound."
    },
    "answer": "A"
  },
  "q61": {
    "question": "What is 'pH'?",
    "options": {
      "A": "A numeric scale for acidity or alkalinity.",
      "B": "An excipient.",
      "C": "A type of buffer.",
      "D": "A free radical."
    },
    "answer": "A"
  },
  "q62": {
    "question": "What pH is considered 'neutral'?",
    "options": {
      "A": "pH 7",
      "B": "pH less than 7",
      "C": "pH greater than 7",
      "D": "pH 0"
    },
    "answer": "A"
  },
  "q63": {
    "question": "Solutions with a pH less than 7 are:",
    "options": {
      "A": "Acidic",
      "B": "Alkaline",
      "C": "Neutral",
      "D": "Buffers"
    },
    "answer": "A"
  },
  "q64": {
    "question": "Which of the following is an example of a buffer?",
    "options": {
      "A": "Citrates buffer (citric acid + sodium citrate)",
      "B": "Sucrose",
      "C": "Methylcellulose",
      "D": "Sodium sulphite"
    },
    "answer": "A"
  },
  "q65": {
    "question": "What two components make up an 'Ammonium buffer'?",
    "options": {
      "A": "Ammonium hydroxide + ammonium chloride",
      "B": "Acetic acid + sodium acetate",
      "C": "Citric acid + sodium citrate",
      "D": "Ammonium + water"
    },
    "answer": "A"
  },
  "q66": {
    "question": "What is the primary use of a buffer?",
    "options": {
      "A": "To resist changes in pH.",
      "B": "To increase viscosity.",
      "C": "To mask the taste of a drug.",
      "D": "To prevent microbial growth."
    },
    "answer": "A"
  },
  "q67": {
    "question": "Buffers control the pH of a product to maintain solubility and:",
    "options": {
      "A": "Ensure stability",
      "B": "Improve color",
      "C": "Increase sweetness",
      "D": "Prevent oxidation"
    },
    "answer": "A"
  },
  "q68": {
    "question": "What is the primary purpose of 'Sweeting agents'?",
    "options": {
      "A": "To increase the palatability.",
      "B": "To increase viscosity.",
      "C": "To control the pH.",
      "D": "To prevent oxidation."
    },
    "answer": "A"
  },
  "q69": {
    "question": "Which of the following is an example of a 'Sugar alcohol'?",
    "options": {
      "A": "Sorbitol",
      "B": "Sucrose",
      "C": "Aspartame",
      "D": "Liquid glucose"
    },
    "answer": "A"
  },
  "q70": {
    "question": "Aspartame and Saccharin sodium are examples of:",
    "options": {
      "A": "Artificial sweeteners",
      "B": "Sugars",
      "C": "Sugar alcohols",
      "D": "Buffers"
    },
    "answer": "A"
  },
  "q71": {
    "question": "Why might Saccharin sodium be used with sugars?",
    "options": {
      "A": "To reduce the sugar concentration.",
      "B": "To increase the viscosity.",
      "C": "To act as a preservative.",
      "D": "To improve the color."
    },
    "answer": "A"
  },
  "q72": {
    "question": "The use of sugars in oral formulations should be avoided for children and:",
    "options": {
      "A": "Patients with diabetes mellitus",
      "B": "Patients with high blood pressure",
      "C": "Patients with skin abrasions",
      "D": "All patients"
    },
    "answer": "A"
  },
  "q73": {
    "question": "What is a primary use of 'Viscosity-enhancing agents'?",
    "options": {
      "A": "To ensure the accurate measurement of the volume.",
      "B": "To mask the taste of the drug.",
      "C": "To inhibit free radical decomposition.",
      "D": "To control the pH."
    },
    "answer": "A"
  },
  "q74": {
    "question": "Viscosity-enhancing agents can also increase:",
    "options": {
      "A": "Palatability",
      "B": "Stability",
      "C": "Solubility",
      "D": "Acidity"
    },
    "answer": "A"
  },
  "q75": {
    "question": "Methylcellulose (MC) and Polyvinyl pyrrolidone (PVP) are examples of:",
    "options": {
      "A": "Non-ionic polymers",
      "B": "Ionic polymers",
      "C": "Antioxidants",
      "D": "Artificial sweeteners"
    },
    "answer": "A"
  },
  "q76": {
    "question": "Sodium carboxymethyl cellulose (NaCMC) and Sodium alginate are examples of:",
    "options": {
      "A": "Non-ionic polymers",
      "B": "Ionic polymers",
      "C": "Preservatives",
      "D": "Natural colorants"
    },
    "answer": "B"
  },
  "q77": {
    "question": "Why might a formulation like syrup NOT require a viscosity-enhancing agent?",
    "options": {
      "A": "Due to its inherent viscosity.",
      "B": "Because it contains sugar.",
      "C": "Because it is self-preserving.",
      "D": "Because it is non-aqueous."
    },
    "answer": "A"
  },
  "q78": {
    "question": "What is the primary use of 'Antioxidants'?",
    "options": {
      "A": "To enhance the stability of drugs susceptible to oxidation.",
      "B": "To control microbial growth.",
      "C": "To increase viscosity.",
      "D": "To mask unpleasant tastes."
    },
    "answer": "A"
  },
  "q79": {
    "question": "How do antioxidants work?",
    "options": {
      "A": "They inhibit free radical-induced drug decomposition.",
      "B": "They exhibit a lower oxidative potential than the drug.",
      "C": "They bind to microorganisms.",
      "D": "They desensitize taste receptors."
    },
    "answer": "A"
  },
  "q80": {
    "question": "In an aqueous solution, what happens to the antioxidant?",
    "options": {
      "A": "It is oxidized in preference to the therapeutic agent.",
      "B": "It oxidizes the therapeutic agent.",
      "C": "It remains inert and stable.",
      "D": "It increases the solution's viscosity."
    },
    "answer": "A"
  },
  "q81": {
    "question": "Which of the following is an antioxidant used in 'aqueous formulations'?",
    "options": {
      "A": "Sodium sulphite",
      "B": "Butylated Hydroxy Toluene (BHT)",
      "C": "Butylated Hydroxy Anisole (BHA)",
      "D": "Glycerin"
    },
    "answer": "A"
  },
  "q82": {
    "question": "Butylated Hydroxy Toluene (BHT) and Butylated Hydroxy Anisole (BHA) are used as antioxidants in:",
    "options": {
      "A": "Oil-based solutions",
      "B": "Aqueous formulations",
      "C": "All formulations",
      "D": "Syrups only"
    },
    "answer": "A"
  },
  "q83": {
    "question": "Sodium metabisulphite and Ascorbic acid are examples of antioxidants for:",
    "options": {
      "A": "Oil-based solutions",
      "B": "Aqueous formulations",
      "C": "Topical use only",
      "D": "Non-aqueous solvents"
    },
    "answer": "B"
  },
  "q84": {
    "question": "What is the primary use of 'Preservatives'?",
    "options": {
      "A": "To control the microbial liability of the formulation.",
      "B": "To prevent oxidation of the drug.",
      "C": "To increase the palatability.",
      "D": "To maintain the pH."
    },
    "answer": "A"
  },
  "q85": {
    "question": "Which of these is NOT listed as a desired property of a preservative?",
    "options": {
      "A": "Effective against a wide spectrum of microorganisms",
      "B": "Stable over the shelf life",
      "C": "Strong, distinct taste and odor",
      "D": "Non-toxic and non-sensitizing"
    },
    "answer": "C"
  },
  "q86": {
    "question": "Benzoic acid and its salts are listed as preservatives for:",
    "options": {
      "A": "Oral use",
      "B": "External use",
      "C": "Both oral and external use",
      "D": "Oil-based solutions"
    },
    "answer": "A"
  },
  "q87": {
    "question": "Which preservative is listed for both oral and external use?",
    "options": {
      "A": "Parabens",
      "B": "Benzoic acid",
      "C": "Chlorocresol",
      "D": "Chlorbutanol"
    },
    "answer": "A"
  },
  "q88": {
    "question": "Chlorocresol and Chlorbutanol are listed as preservatives for:",
    "options": {
      "A": "Oral use",
      "B": "External use",
      "C": "Both oral and external use",
      "D": "Aqueous formulations"
    },
    "answer": "B"
  },
  "q89": {
    "question": "What is the primary use of 'Flavoring agents'?",
    "options": {
      "A": "To mask the taste of the drug substance.",
      "B": "To desensitize taste receptors.",
      "C": "To control microbial growth.",
      "D": "To enhance appearance."
    },
    "answer": "A"
  },
  "q90": {
    "question": "Which flavor is suggested to mask a 'bitter' taste?",
    "options": {
      "A": "Cherry, Mint, or Anise",
      "B": "Citrus or Raspberry",
      "C": "Butterscotch or Peach",
      "D": "Vanilla or Berry"
    },
    "answer": "A"
  },
  "q91": {
    "question": "Which flavor is suggested to mask a 'sour' taste?",
    "options": {
      "A": "Cherry or Mint",
      "B": "Citrus or Raspberry",
      "C": "Butterscotch or Apricot",
      "D": "Vanilla or Berry"
    },
    "answer": "B"
  },
  "q92": {
    "question": "Which flavor is suggested to mask a 'salty' taste?",
    "options": {
      "A": "Mint or Anise",
      "B": "Citrus",
      "C": "Butterscotch, Apricot, or Peach",
      "D": "Vanilla or Berry"
    },
    "answer": "C"
  },
  "q93": {
    "question": "Which flavor is suggested for a 'sweet' taste?",
    "options": {
      "A": "Cherry or Mint",
      "B": "Citrus",
      "C": "Apricot or Peach",
      "D": "Vanilla or Berry"
    },
    "answer": "D"
  },
  "q94": {
    "question": "What factor should be taken into account when selecting a flavor?",
    "options": {
      "A": "The age of the patient",
      "B": "The color of the solution",
      "C": "The type of preservative used",
      "D": "The viscosity"
    },
    "answer": "A"
  },
  "q95": {
    "question": "What are 'Flavor adjuncts' like menthol and chloroform added to a solution for?",
    "options": {
      "A": "To add flavor and desensitize taste receptors.",
      "B": "To act as a preservative and antioxidant.",
      "C": "To increase viscosity and stability.",
      "D": "To act as a buffer and colorant."
    },
    "answer": "A"
  },
  "q96": {
    "question": "Menthol and chloroform are given as examples of:",
    "options": {
      "A": "Flavor adjuncts",
      "B": "Coloring agents",
      "C": "Preservatives",
      "D": "Antioxidants"
    },
    "answer": "A"
  },
  "q97": {
    "question": "Which of these is NOT listed as a use for 'Coloring agents'?",
    "options": {
      "A": "Enhance the appearance",
      "B": "Increase acceptability",
      "C": "Give a distinctive appearance",
      "D": "Mask the taste of the drug"
    },
    "answer": "D"
  },
  "q98": {
    "question": "What is the important note (N.B.) regarding coloring agents?",
    "options": {
      "A": "The selected color should match the flavor.",
      "B": "The color should be as dark as possible.",
      "C": "Only natural colors should be used.",
      "D": "Colors are not needed if a flavor is used."
    },
    "answer": "A"
  },
  "q99": {
    "question": "Which of the following is an example of a 'Natural colorant'?",
    "options": {
      "A": "Caramel",
      "B": "Iron oxide",
      "C": "Azo compounds",
      "D": "Sodium metabisulphite"
    },
    "answer": "A"
  },
  "q100": {
    "question": "Why are 'Mineral pigments' like iron oxide not often used in solutions?",
    "options": {
      "A": "Due to their low water solubility",
      "B": "Because they are toxic",
      "C": "Because they are synthetic",
      "D": "Because they are unstable"
    },
    "answer": "A"
  },
  "q101": {
    "question": "What are 'Azo compounds'?",
    "options": {
      "A": "Synthetic dyes",
      "B": "Natural colorants",
      "C": "Mineral pigments",
      "D": "Flavor adjuncts"
    },
    "answer": "A"
  },
  "q102": {
    "question": "Carotenoids, Chlorophylls, and Saffron are all examples of:",
    "options": {
      "A": "Natural colorants",
      "B": "Mineral pigments",
      "C": "Synthetic dyes",
      "D": "Preservatives"
    },
    "answer": "A"
  },
  "q103": {
    "question": "What functional group is part of the molecular structure of Azo compounds?",
    "options": {
      "A": "$[-N=N-]$",
      "B": "$[-OH]$",
      "C": "$[-COOH]$",
      "D": "$[HO-CH2-OH]$"
    },
    "answer": "A"
  },
  "q104": {
    "question": "What two types of stability are very important for solutions?",
    "options": {
      "A": "Physical and chemical stability",
      "B": "Microbial and oxidative stability",
      "C": "Flavor and color stability",
      "D": "Viscosity and pH stability"
    },
    "answer": "A"
  },
  "q105": {
    "question": "Which of the following is NOT a property a solution must retain during its shelf life?",
    "options": {
      "A": "Clarity",
      "B": "Color",
      "C": "Viscosity",
      "D": "Price"
    },
    "answer": "D"
  },
  "q106": {
    "question": "A solution must retain its clarity, color, odor, taste, and...",
    "options": {
      "A": "Viscosity",
      "B": "Alcohol content",
      "C": "Sugar content",
      "D": "Solvent type"
    },
    "answer": "A"
  },
  "q107": {
    "question": "What is a 'Non-aqueous solution'?",
    "options": {
      "A": "A solution using any solvent other than water",
      "B": "A solution using only water",
      "C": "A viscid solution",
      "D": "A solid preparation"
    },
    "answer": "A"
  },
  "q108": {
    "question": "A non-aqueous solvent must not exert its own pharmacological activity or...",
    "options": {
      "A": "Adversely affect the activity of the medicinal agent",
      "B": "Be soluble in water",
      "C": "Be inert",
      "D": "Be non-toxic"
    },
    "answer": "A"
  },
  "q109": {
    "question": "When is a non-aqueous solution used?",
    "options": {
      "A": "When the drug is unstable in an aqueous system",
      "B": "When the drug is highly soluble in water",
      "C": "When a rapid onset of action is needed",
      "D": "When the patient is unconscious"
    },
    "answer": "A"
  },
  "q110": {
    "question": "Non-aqueous solutions are also used when what type of therapy is needed?",
    "options": {
      "A": "(I.M) depot therapy",
      "B": "Oral therapy",
      "C": "Topical anesthesia",
      "D": "Nasal irrigation"
    },
    "answer": "A"
  },
  "q111": {
    "question": "Which of the following is NOT a desired property of non-aqueous solvents?",
    "options": {
      "A": "Non-irritant",
      "B": "Non-sensitizing",
      "C": "Pharmacologically active",
      "D": "Non-toxic"
    },
    "answer": "C"
  },
  "q112": {
    "question": "What does 'Inert' mean in the context of non-aqueous solvents?",
    "options": {
      "A": "Without pharmacological effect and not adverse the effect of drug",
      "B": "Non-irritant and non-sensitizing",
      "C": "Used for internal products",
      "D": "Limited for parental products"
    },
    "answer": "A"
  },
  "q113": {
    "question": "What is a disadvantage of solvents like acetone, benzene, and petroleum ether?",
    "options": {
      "A": "They are not used for internal products",
      "B": "They are not inert",
      "C": "They are too viscous",
      "D": "They are unstable"
    },
    "answer": "A"
  },
  "q114": {
    "question": "A general disadvantage of non-aqueous solvents is their 'Limited' use for:",
    "options": {
      "A": "Parental products",
      "B": "Topical products",
      "C": "Internal products",
      "D": "Oral products"
    },
    "answer": "A"
  },
  "q115": {
    "question": "Which of the following is an example of a non-aqueous solvent?",
    "options": {
      "A": "Fixed oils of vegetable origin",
      "B": "Aromatic water",
      "C": "Purified water",
      "D": "Tap water"
    },
    "answer": "A"
  },
  "q116": {
    "question": "Glycols and glycerol are examples of what type of non-aqueous solvent?",
    "options": {
      "A": "Fixed oils",
      "B": "Alcohols",
      "C": "Polyhydric Alcohols",
      "D": "Ethers"
    },
    "answer": "C"
  },
  "q117": {
    "question": "Which of these is NOT listed as an example of a non-aqueous solvent?",
    "options": {
      "A": "Liquid paraffin",
      "B": "Dimethyl sulphoxide (DMSO)",
      "C": "Xylene",
      "D": "Sodium benzoate"
    },
    "answer": "D"
  },
  "q118": {
    "question": "Which of the following is given as an example of a 'Fixed oil of vegetable origin'?",
    "options": {
      "A": "Sesame oil",
      "B": "Liquid paraffin",
      "C": "Acetone",
      "D": "Glycerol"
    },
    "answer": "A"
  },
  "q119": {
    "question": "What is another name for 'Fixed oil'?",
    "options": {
      "A": "Non-volatile oil",
      "B": "Volatile oil",
      "C": "Mineral oil",
      "D": "Alcohol"
    },
    "answer": "A"
  },
  "q120": {
    "question": "What is the main disadvantage of fixed oils?",
    "options": {
      "A": "Unpleasant to be used internally",
      "B": "They are volatile",
      "C": "They are not inert",
      "D": "They are unstable"
    },
    "answer": "A"
  },
  "q121": {
    "question": "How can the unpleasantness of fixed oils for internal use be overcome?",
    "options": {
      "A": "By using them as an emulsion",
      "B": "By heating them",
      "C": "By adding sugar",
      "D": "They cannot be used internally"
    },
    "answer": "A"
  },
  "q122": {
    "question": "Olive oil, Soya oil, and Castor oil are all examples of:",
    "options": {
      "A": "Fixed oil of vegetable origin",
      "B": "Mineral oils",
      "C": "Polyhydric alcohols",
      "D": "Solvents used for internal products"
    },
    "answer": "A"
  },
  "q123": {
    "question": "What is another name for 'Liquid Paraffin'?",
    "options": {
      "A": "Mineral oil",
      "B": "Fixed oil",
      "C": "Vegetable oil",
      "D": "Olive oil"
    },
    "answer": "A"
  },
  "q124": {
    "question": "How is liquid paraffin typically used?",
    "options": {
      "A": "In topical applications in emulsion form",
      "B": "Internally as a solvent",
      "C": "As a preservative",
      "D": "As a sweetening agent"
    },
    "answer": "A"
  },
  "q125": {
    "question": "What is the precaution listed for liquid paraffin?",
    "options": {
      "A": "It has an emollient cathartic effect when given internally",
      "B": "It is unstable in aqueous systems",
      "C": "It is volatile",
      "D": "It is toxic"
    },
    "answer": "A"
  },
  "q126": {
    "question": "What is the 'second most commonly used solvent in pharmacy'?",
    "options": {
      "A": "Alcohol",
      "B": "Water",
      "C": "Glycerol",
      "D": "Fixed oils"
    },
    "answer": "A"
  },
  "q127": {
    "question": "What is the advantage of a 'hydro-alcoholic mixture'?",
    "options": {
      "A": "It can dissolve both alcohol-soluble and water-soluble substances",
      "B": "It has no alcohol content",
      "C": "It is non-toxic for children",
      "D": "It is a type of fixed oil"
    },
    "answer": "A"
  },
  "q128": {
    "question": "Besides being a solvent, what is another use for alcohol in preparations?",
    "options": {
      "A": "As an anti-microbial preservative",
      "B": "As a sweetening agent",
      "C": "As a viscosity modifier",
      "D": "As a non-nutritive sweetener"
    },
    "answer": "A"
  },
  "q129": {
    "question": "What is the FDA recommended alcohol content limit for OTC oral products for children 6-12 years?",
    "options": {
      "A": "0.5%",
      "B": "5%",
      "C": "10%",
      "D": "15%"
    },
    "answer": "B"
  },
  "q130": {
    "question": "What is the FDA recommended alcohol content limit for OTC oral products for children above 12 years?",
    "options": {
      "A": "0.5%",
      "B": "5%",
      "C": "10%",
      "D": "15%"
    },
    "answer": "C"
  },
  "q131": {
    "question": "What is the FDA recommended alcohol content limit for OTC oral products for children (under 6)?",
    "options": {
      "A": "0.5%",
      "B": "5%",
      "C": "10%",
      "D": "Not mentioned"
    },
    "answer": "A"
  },
  "q132": {
    "question": "What is listed as the main advantage of alcohol as a solvent?",
    "options": {
      "A": "Its miscibility with water and ability to dissolve water-insoluble ingredients",
      "B": "Its non-toxic effects",
      "C": "Its sweet taste",
      "D": "Its low cost"
    },
    "answer": "A"
  },
  "q133": {
    "question": "What is the main disadvantage of alcohol in pharmaceutical products?",
    "options": {
      "A": "Undesired pharmacological and toxic effects",
      "B": "Poor miscibility with water",
      "C": "Inability to dissolve flavors",
      "D": "It is not a preservative"
    },
    "answer": "A"
  },
  "q134": {
    "question": "In which patient group is the disadvantage of alcohol particularly noted?",
    "options": {
      "A": "Children",
      "B": "Elderly",
      "C": "Diabetics",
      "D": "Unconscious patients"
    },
    "answer": "A"
  },
  "q135": {
    "question": "What is 'Diluted alcohol'?",
    "options": {
      "A": "A mixture of equal volumes of purified water and alcohol",
      "B": "Alcohol with < 0.5% concentration",
      "C": "Isopropyl alcohol",
      "D": "Glycerol"
    },
    "answer": "A"
  },
  "q1_2": {
    "question": "What is the topic of Lecture 7?",
    "options": {
      "A": "Suspension",
      "B": "Solution",
      "C": "Elixirs",
      "D": "Excipients"
    },
    "answer": "A"
  },
  "q2_2": {
    "question": "What is the definition of a suspension?",
    "options": {
      "A": "A homogenous one-phase system.",
      "B": "A dispersion of finely divided insoluble solid particles in a fluid.",
      "C": "A solution of a solid in an oily liquid.",
      "D": "A clear, sweetened hydro-alcoholic liquid."
    },
    "answer": "B"
  },
  "q3_2": {
    "question": "In a suspension, what are the insoluble solid particles called?",
    "options": {
      "A": "Dispersed Phase",
      "B": "Dispersion Medium",
      "C": "Solvent",
      "D": "Vehicle"
    },
    "answer": "A"
  },
  "q4_2": {
    "question": "In a suspension, what is the fluid in which the particles are dispersed called?",
    "options": {
      "A": "Dispersed Phase",
      "B": "Dispersion Medium",
      "C": "Solute",
      "D": "Floccule"
    },
    "answer": "B"
  },
  "q5_2": {
    "question": "Which of the following can be a dispersion medium?",
    "options": {
      "A": "Aqueous liquid only",
      "B": "Oily liquid only",
      "C": "Aqueous, oily liquid, and solvent",
      "D": "Insoluble solid"
    },
    "answer": "C"
  },
  "q6_2": {
    "question": "What is a 'Colloidal dispersion'?",
    "options": {
      "A": "A disperse phase with a mean particle diameter of up to 1 µm.",
      "B": "A disperse phase with particles above colloidal size.",
      "C": "A suspension for oral use.",
      "D": "A sterile suspension."
    },
    "answer": "A"
  },
  "q7_2": {
    "question": "What is a 'Coarse suspension'?",
    "options": {
      "A": "A disperse phase with a mean particle diameter of up to 1 µm.",
      "B": "A solid in liquid dispersion with particles above colloidal size.",
      "C": "A suspension that is free from gritty particles.",
      "D": "A suspension with a high viscosity."
    },
    "answer": "B"
  },
  "q8_2": {
    "question": "Which type of suspension must contain suitable flavoring and sweetening agents?",
    "options": {
      "A": "Oral suspensions",
      "B": "Topical suspensions",
      "C": "Parenteral suspensions",
      "D": "Ophthalmic suspensions"
    },
    "answer": "A"
  },
  "q9_2": {
    "question": "Which type of suspension should be free from gritty particles?",
    "options": {
      "A": "Oral suspensions",
      "B": "Topical suspensions",
      "C": "Parenteral suspensions",
      "D": "All of the above"
    },
    "answer": "B"
  },
  "q10_2": {
    "question": "Which two types of suspensions must be sterile?",
    "options": {
      "A": "Oral and Topical",
      "B": "Topical and Parenteral",
      "C": "Parenteral and Ophthalmic",
      "D": "Oral and Ophthalmic"
    },
    "answer": "C"
  },
  "q11_2": {
    "question": "What special property should parenteral suspensions possess?",
    "options": {
      "A": "Syringability",
      "B": "Good taste",
      "C": "High viscosity",
      "D": "Adsorptive action"
    },
    "answer": "A"
  },
  "q12_2": {
    "question": "What is a key requirement for the particles in ophthalmic suspensions?",
    "options": {
      "A": "They should be very fine particles.",
      "B": "They should be large particles.",
      "C": "They should be gritty.",
      "D": "They should be highly soluble."
    },
    "answer": "A"
  },
  "q13_2": {
    "question": "Oral suspensions are useful for which patients?",
    "options": {
      "A": "Patients who prefer solid dosage forms.",
      "B": "Patients who have problems swallowing solid dosage forms.",
      "C": "Patients who are unconscious.",
      "D": "Patients requiring sterile medication."
    },
    "answer": "B"
  },
  "q14_2": {
    "question": "Drugs with an unpleasant taste in solution, like paracetamol, can be formulated as what?",
    "options": {
      "A": "A palatable suspension",
      "B": "An elixir",
      "C": "A parenteral suspension",
      "D": "An ophthalmic solution"
    },
    "answer": "A"
  },
  "q15_2": {
    "question": "Finely divided solids like kaolin and magnesium carbonate are given as suspensions for what action in the GIT?",
    "options": {
      "A": "Higher surface area for adsorptive and neutralizing actions.",
      "B": "To mask their unpleasant taste.",
      "C": "To bypass the GIT.",
      "D": "To ensure sterility."
    },
    "answer": "A"
  },
  "q16_2": {
    "question": "The consistency of topical suspensions may range from:",
    "options": {
      "A": "Fluid to paste",
      "B": "Sterile to non-sterile",
      "C": "Sweet to bitter",
      "D": "Colloidal to coarse"
    },
    "answer": "A"
  },
  "q17_2": {
    "question": "What is given as an example of a topical suspension that leaves a deposit on the skin after the aqueous phase evaporates?",
    "options": {
      "A": "Calamine lotion",
      "B": "Zinc cream",
      "C": "Cholera vaccine",
      "D": "Barium sulphate"
    },
    "answer": "A"
  },
  "q18_2": {
    "question": "Zinc cream is a topical suspension with what consistency?",
    "options": {
      "A": "Fluid",
      "B": "Semisolid",
      "C": "Gaseous",
      "D": "Aqueous"
    },
    "answer": "B"
  },
  "q19_2": {
    "question": "In what phase is the high percentage of powders in Zinc cream dispersed?",
    "options": {
      "A": "An aqueous phase",
      "B": "An oily (paraffin) phase",
      "C": "A non-aqueous solvent",
      "D": "A gaseous phase"
    },
    "answer": "B"
  },
  "q20_2": {
    "question": "Parenteral suspensions are used to control what?",
    "options": {
      "A": "The rate of absorption",
      "B": "The taste of the drug",
      "C": "The grittiness of the particles",
      "D": "The sterility"
    },
    "answer": "A"
  },
  "q21_2": {
    "question": "In parenteral suspensions, the absorption rate is dependent on what?",
    "options": {
      "A": "The dissolution rate of the solid",
      "B": "The flavoring agent",
      "C": "The viscosity",
      "D": "The sterility"
    },
    "answer": "A"
  },
  "q22_2": {
    "question": "How can the duration and absorption of a parenteral suspension be controlled?",
    "options": {
      "A": "By varying the size of the dispersed solid particles.",
      "B": "By adding sweetening agents.",
      "C": "By making it non-sterile.",
      "D": "By adding gritty particles."
    },
    "answer": "A"
  },
  "q23_2": {
    "question": "Cholera vaccine is given as an example of a dispersion of:",
    "options": {
      "A": "Killed microorganisms",
      "B": "Adsorbed toxoid",
      "C": "Barium sulphate",
      "D": "Tetracycline hydrochloride"
    },
    "answer": "A"
  },
  "q24_2": {
    "question": "Why are some vaccines formulated as toxoids adsorbed onto a substrate like aluminum hydroxide?",
    "options": {
      "A": "For prolonged antigenic stimulus",
      "B": "To improve the taste",
      "C": "To make it sterile",
      "D": "To examine the alimentary tract"
    },
    "answer": "A"
  },
  "q25_2": {
    "question": "Barium sulphate is an X-ray contrast media used for the examination of:",
    "options": {
      "A": "The alimentary tract",
      "B": "The bronchial tract",
      "C": "The eyes",
      "D": "The injection site"
    },
    "answer": "A"
  },
  "q26_2": {
    "question": "What is propyliodone used to examine?",
    "options": {
      "A": "The alimentary tract",
      "B": "The bronchial tract",
      "C": "The eyes",
      "D": "The injection site"
    },
    "answer": "B"
  },
  "q27_2": {
    "question": "Ophthalmic suspensions are used for drugs that are unstable in:",
    "options": {
      "A": "Aqueous solution",
      "B": "Non-aqueous solvents",
      "C": "Oily liquids",
      "D": "Solid form"
    },
    "answer": "A"
  },
  "q28_2": {
    "question": "What non-aqueous solvent is used for dispersing tetracycline hydrochloride for ophthalmic use?",
    "options": {
      "A": "Fractioned coconut oil",
      "B": "Arachis oil",
      "C": "Water",
      "D": "Paraffin"
    },
    "answer": "A"
  },
  "q29_2": {
    "question": "Which is a method used to increase the stability of an easily degraded drug?",
    "options": {
      "A": "Synthesize an insoluble derivative and formulate it as a suspension.",
      "B": "Dissolve it completely in an aqueous solution.",
      "C": "Increase the particle size.",
      "D": "Use a deflocculated system."
    },
    "answer": "A"
  },
  "q30_2": {
    "question": "What is the shelf life of reconstituted Ampicillin at room temperature?",
    "options": {
      "A": "7 days",
      "B": "14 days",
      "C": "1 day",
      "D": "30 days"
    },
    "answer": "A"
  },
  "q31_2": {
    "question": "What is the shelf life of reconstituted Ampicillin when refrigerated?",
    "options": {
      "A": "7 days",
      "B": "14 days",
      "C": "1 day",
      "D": "30 days"
    },
    "answer": "B"
  },
  "q32_2": {
    "question": "How can a drug that degrades in water be formulated?",
    "options": {
      "A": "As a suspension in a non-aqueous vehicle.",
      "B": "As an aqueous solution.",
      "C": "As an insoluble salt.",
      "D": "As a reconstituted suspension with water."
    },
    "answer": "A"
  },
  "q33_2": {
    "question": "Phenoxmethylpenicillin oral suspension is given as an example of a drug suspended in what non-aqueous vehicle?",
    "options": {
      "A": "Coconut oil",
      "B": "Water",
      "C": "Arachis oil",
      "D": "Paraffin"
    },
    "answer": "A"
  },
  "q34_2": {
    "question": "Which of these is NOT listed as a property of a good pharmaceutical suspension?",
    "options": {
      "A": "Good pourability",
      "B": "Uniform particle size distribution",
      "C": "High viscosity that makes removal difficult",
      "D": "Ease of redispersion of settled particles"
    },
    "answer": "C"
  },
  "q35_2": {
    "question": "A good suspension should be physically, chemically, and...?",
    "options": {
      "A": "Resistant against microbial contamination",
      "B": "More stable than solutions",
      "C": "Oily in nature",
      "D": "Able to form a hard cake"
    },
    "answer": "A"
  },
  "q36_2": {
    "question": "What note (NB) is made about the stability of suspensions compared to solutions?",
    "options": {
      "A": "Suspensions are more stable than solutions.",
      "B": "Suspensions are less stable than solutions.",
      "C": "They have equal stability.",
      "D": "Stability is not a concern."
    },
    "answer": "A"
  },
  "q37_2": {
    "question": "Which of these is NOT a theory involved in the disperse phase (in-soluble powder)?",
    "options": {
      "A": "Interfacial phenomenon",
      "B": "Caking",
      "C": "Sedimentation concept",
      "D": "Stokes' law for solutions"
    },
    "answer": "D"
  },
  "q38_2": {
    "question": "According to the 'Interfacial phenomenon', why are small particles thermodynamically unstable?",
    "options": {
      "A": "They have a large surface area associated with a surface free energy.",
      "B": "They are held together by weak Van der Waals forces.",
      "C": "They form aggregates and hard cakes.",
      "D": "They can be stabilized by surfactants."
    },
    "answer": "A"
  },
  "q39_2": {
    "question": "What do particles with high energy tend to do?",
    "options": {
      "A": "Group together to reduce surface free energy.",
      "B": "Disperse evenly and completely.",
      "C": "Dissolve in the medium.",
      "D": "Resist settling."
    },
    "answer": "A"
  },
  "q40_2": {
    "question": "What are 'floccules'?",
    "options": {
      "A": "Groupings of particles held together by weak Van der Waals forces.",
      "B": "Particles adhered by stronger forces to form a hard cake.",
      "C": "Particles that are thermodynamically stable.",
      "D": "Agents used to reduce interfacial tension."
    },
    "answer": "A"
  },
  "q41_2": {
    "question": "What is the term for particles adhered by stronger forces?",
    "options": {
      "A": "Aggregates (forming a hard cake)",
      "B": "Floccules",
      "C": "Colloids",
      "D": "Surfactants"
    },
    "answer": "A"
  },
  "q42_2": {
    "question": "How can the system achieve a state of stability and reduce surface free energy?",
    "options": {
      "A": "By reduction of interfacial tension using surfactants.",
      "B": "By increasing the surface area.",
      "C": "By forming a colloidal dispersion.",
      "D": "By increasing particle size."
    },
    "answer": "A"
  },
  "q43_2": {
    "question": "In the equation $ΔF = σ · ΔA$, what does $σ$ (sigma) represent?",
    "options": {
      "A": "Interfacial tension",
      "B": "Surface free energy",
      "C": "Increase in total surface area",
      "D": "Density of solid particles"
    },
    "answer": "A"
  },
  "q44_2": {
    "question": "What is 'Caking'?",
    "options": {
      "A": "Growing and fusing crystals together to form a solid aggregate.",
      "B": "A loose aggregation of particles held by weak bonds.",
      "C": "The reduction of interfacial tension.",
      "D": "The movement of particles due to Brownian motion."
    },
    "answer": "A"
  },
  "q45_2": {
    "question": "Why is a cake undesirable?",
    "options": {
      "A": "It resists breakup upon shaking.",
      "B": "It is a loose aggregation of particles.",
      "C": "It is easily redispersed.",
      "D": "It is held together by weak bonds."
    },
    "answer": "A"
  },
  "q46_2": {
    "question": "To overcome caking, a suspension should be in the form of loose aggregations termed:",
    "options": {
      "A": "Floc or floccules",
      "B": "Cake or aggregates",
      "C": "Colloids",
      "D": "Surfactants"
    },
    "answer": "A"
  },
  "q47_2": {
    "question": "In the 'Sedimentation Concept', what can particle collisions result in?",
    "options": {
      "A": "Coagulation",
      "B": "Brownian movement",
      "C": "A stable system where particles rebound",
      "D": "Solvation"
    },
    "answer": "A"
  },
  "q48_2": {
    "question": "What is the term for permanent contact of particles leading to larger aggregates that sediment out?",
    "options": {
      "A": "Coagulation",
      "B": "Flocculation",
      "C": "Caking",
      "D": "Wetting"
    },
    "answer": "A"
  },
  "q49_2": {
    "question": "If particles rebound after collision, they remain freely suspended and form a:",
    "options": {
      "A": "Stable system",
      "B": "Flocculated system",
      "C": "Coagulated system",
      "D": "Cake"
    },
    "answer": "A"
  },
  "q50_2": {
    "question": "In Stokes' law, $V = d^2g(σ - ρ) / 18n$, what does 'd' represent?",
    "options": {
      "A": "The diameter of particles",
      "B": "The density of solid particles",
      "C": "The density of the dispersion phase",
      "D": "The velocity of sedimentation"
    },
    "answer": "A"
  },
  "q51_2": {
    "question": "In Stokes' law, $V = d^2g(σ - ρ) / 18n$, what does 'ρ' (rho) represent?",
    "options": {
      "A": "The diameter of particles",
      "B": "The density of solid particles",
      "C": "The density of the dispersion phase",
      "D": "The viscosity of the dispersion phase"
    },
    "answer": "C"
  },
  "q52_2": {
    "question": "In Stokes' law, $V = d^2g(σ - ρ) / 18n$, what does 'n' represent?",
    "options": {
      "A": "The diameter of particles",
      "B": "The density of solid particles",
      "C": "The density of the dispersion phase",
      "D": "The viscosity of the dispersion phase"
    },
    "answer": "D"
  },
  "q53_2": {
    "question": "According to Stokes' law, what is the relationship between particle size ('d') and velocity of sedimentation ('V')?",
    "options": {
      "A": "Larger particles exhibit greater velocity.",
      "B": "Smaller particles exhibit greater velocity.",
      "C": "There is no relationship.",
      "D": "It is an inverse relationship."
    },
    "answer": "A"
  },
  "q54_2": {
    "question": "Why must we avoid *too much* decrease in particle size?",
    "options": {
      "A": "Because fine particles will form a compact cake.",
      "B": "Because fine particles settle faster.",
      "C": "Because fine particles increase velocity.",
      "D": "Because fine particles are harder to wet."
    },
    "answer": "A"
  },
  "q55_2": {
    "question": "What is the relationship between velocity of sedimentation ('V') and viscosity ('n')?",
    "options": {
      "A": "It is inversely proportional.",
      "B": "It is directly proportional.",
      "C": "There is no relationship.",
      "D": "Viscosity only affects density."
    },
    "answer": "A"
  },
  "q56_2": {
    "question": "Why is a product with *very high* viscosity not desirable?",
    "options": {
      "A": "Removal from the container and re-dispersibility will be difficult.",
      "B": "It will cause particles to settle faster.",
      "C": "It will cause the formation of a cake.",
      "D": "It does not conform to Stokes' law."
    },
    "answer": "A"
  },
  "q57_2": {
    "question": "What are 'Diffusible solids' and 'In-diffusible solids' categories of?",
    "options": {
      "A": "Nature of dispersed phase",
      "B": "Methods of preparation",
      "C": "Nature of sediment",
      "D": "Route of administration"
    },
    "answer": "A"
  },
  "q58_2": {
    "question": "'Precipitate forming liquids' and 'Products of chemical reactions' are classifications according to:",
    "options": {
      "A": "Nature of dispersed phase",
      "B": "Methods of preparation",
      "C": "Nature of sediment",
      "D": "Route of administration"
    },
    "answer": "B"
  },
  "q59_2": {
    "question": "What are the two types of suspension according to the 'nature of sediment'?",
    "options": {
      "A": "Flocculated and Deflocculated",
      "B": "Colloidal and Coarse",
      "C": "Diffusible and In-diffusible",
      "D": "Aqueous and Oily"
    },
    "answer": "A"
  },
  "q60_2": {
    "question": "In which type of suspension do solid particles aggregate into a 'network like structure'?",
    "options": {
      "A": "Flocculated Suspensions",
      "B": "Deflocculated Suspensions",
      "C": "Colloidal Dispersions",
      "D": "Coarse Suspensions"
    },
    "answer": "A"
  },
  "q61_2": {
    "question": "In which type of suspension do solid particles exist as 'separate entities'?",
    "options": {
      "A": "Flocculated Suspensions",
      "B": "Deflocculated Suspensions",
      "C": "Colloidal Dispersions",
      "D": "Coarse Suspensions"
    },
    "answer": "B"
  },
  "q62_2": {
    "question": "Which type of suspension forms a 'hard cake'?",
    "options": {
      "A": "Flocculated Suspensions",
      "B": "Deflocculated Suspensions",
      "C": "Oral Suspensions",
      "D": "Topical Suspensions"
    },
    "answer": "B"
  },
  "q63_2": {
    "question": "Which type of suspension has a *high* rate of sedimentation?",
    "options": {
      "A": "Flocculated Suspensions",
      "B": "Deflocculated Suspensions",
      "C": "Ophthalmic Suspensions",
      "D": "Stable Suspensions"
    },
    "answer": "A"
  },
  "q64_2": {
    "question": "Which type of suspension has a *low* rate of sedimentation?",
    "options": {
      "A": "Flocculated Suspensions",
      "B": "Deflocculated Suspensions",
      "C": "Parenteral Suspensions",
      "D": "Unstable Suspensions"
    },
    "answer": "B"
  },
  "q65_2": {
    "question": "Which type of suspension is 'more elegant' in appearance?",
    "options": {
      "A": "Flocculated Suspensions",
      "B": "Deflocculated Suspensions",
      "C": "In-diffusible Suspensions",
      "D": "Coarse Suspensions"
    },
    "answer": "B"
  },
  "q66_2": {
    "question": "Why is a deflocculated suspension considered 'more elegant'?",
    "options": {
      "A": "The dispersed phase remains suspended for a long time.",
      "B": "The sediment is loose and easily re-dispersible.",
      "C": "The supernatant liquid is clear.",
      "D": "The final volume of sediment is large."
    },
    "answer": "A"
  },
  "q67_2": {
    "question": "In a deflocculated suspension, what is a major problem with the sediment?",
    "options": {
      "A": "It becomes compacted and very difficult to redisperse (caking).",
      "B": "It is loose and easily redispersed.",
      "C": "The final volume of sediment is very large.",
      "D": "The supernatant remains turbid."
    },
    "answer": "A"
  },
  "q68_2": {
    "question": "In a flocculated suspension, what is the 'final volume of sediment'?",
    "options": {
      "A": "Very small",
      "B": "Large",
      "C": "Non-existent",
      "D": "Compacted"
    },
    "answer": "B"
  },
  "q69_2": {
    "question": "Which of these is an approach for developing stable suspensions?",
    "options": {
      "A": "The use of structured vehicle (increase viscosity)",
      "B": "The use of wetting agents",
      "C": "The application of the principles of flocculation",
      "D": "All of the above"
    },
    "answer": "D"
  },
  "q70_2": {
    "question": "What is the goal of using a 'structured vehicle'?",
    "options": {
      "A": "To maintain flocculated particles in suspension.",
      "B": "To decrease viscosity.",
      "C": "To cause caking.",
      "D": "To increase particle size."
    },
    "answer": "A"
  },
  "q71_2": {
    "question": "The goal of using flocculation is to produce flocs that settle rapidly but are...",
    "options": {
      "A": "Easily resuspended",
      "B": "Difficult to resuspend",
      "C": "Permanent",
      "D": "Small in volume"
    },
    "answer": "A"
  },
  "q72_2": {
    "question": "What flow types are desirable for a structured vehicle?",
    "options": {
      "A": "Pseudoplastic and plastic",
      "B": "Newtonian and Dilatant",
      "C": "Dilatant and Pseudoplastic",
      "D": "Newtonian only"
    },
    "answer": "A"
  },
  "q73_2": {
    "question": "It is desirable for what property to be associated with pseudoplastic and plastic flow?",
    "options": {
      "A": "Thixotropy",
      "B": "Viscosity",
      "C": "Sedimentation",
      "D": "Caking"
    },
    "answer": "A"
  },
  "q74_2": {
    "question": "What is the 'shear-thinning' property useful for?",
    "options": {
      "A": "Facilitating the reformation of a uniform dispersion when shear is applied.",
      "B": "Entrapping particles so no settling occurs.",
      "C": "Making the product hard to pour.",
      "D": "Forming flocculated particles."
    },
    "answer": "A"
  },
  "q75_2": {
    "question": "When is 'optimum physical stability' obtained?",
    "options": {
      "A": "With flocculated particles in a structured vehicle.",
      "B": "With deflocculated particles in a non-structured vehicle.",
      "C": "With large particles and low viscosity.",
      "D": "With a Newtonian flow system."
    },
    "answer": "A"
  },
  "q76_2": {
    "question": "Which is NOT listed as an advantage of small particle size?",
    "options": {
      "A": "Avoid change in particle size distribution",
      "B": "Control the rate of dissolution",
      "C": "Enhance bioavailability",
      "D": "Impart gritty texture"
    },
    "answer": "D"
  },
  "q77_2": {
    "question": "Why is the drug subdivided *prior* to formulation?",
    "options": {
      "A": "The rate of sedimentation is retarded by a reduction in size.",
      "B": "To make it easier to add flocculating agents.",
      "C": "To increase the rate of sedimentation.",
      "D": "To make the product gritty."
    },
    "answer": "A"
  },
  "q78_2": {
    "question": "Large particles, about 5 µm, will impart what texture to the product?",
    "options": {
      "A": "Gritty texture",
      "B": "Smooth texture",
      "C": "Oily texture",
      "D": "Aqueous texture"
    },
    "answer": "A"
  },
  "q79_2": {
    "question": "Particles over what size can block a hypodermic needle?",
    "options": {
      "A": "Over 25 µm",
      "B": "Over 1 µm",
      "C": "Over 5 µm",
      "D": "Any size"
    },
    "answer": "A"
  },
  "q80_2": {
    "question": "What is 'Crystal growth'?",
    "options": {
      "A": "An increase in particle size that occurs on storage.",
      "B": "The formation of floccules.",
      "C": "The subdivision of the drug.",
      "D": "The formation of a stable polymorph."
    },
    "answer": "A"
  },
  "q81_2": {
    "question": "Crystal growth is particularly likely if what occurs?",
    "options": {
      "A": "Temperature fluctuations",
      "B": "Constant temperature",
      "C": "Vigorous shaking",
      "D": "Use of a structured vehicle"
    },
    "answer": "A"
  },
  "q82_2": {
    "question": "If a drug is 'poly-dispersed', which particles will exhibit greater solubility?",
    "options": {
      "A": "The very small crystals (less than 1µ diameter)",
      "B": "The larger ones",
      "C": "All particles equally",
      "D": "The flocculated particles"
    },
    "answer": "A"
  },
  "q83_2": {
    "question": "Over time, what happens to poly-dispersed particles?",
    "options": {
      "A": "Small crystals get smaller, large particles get larger.",
      "B": "All particles become uniform.",
      "C": "Large particles get smaller, small crystals get larger.",
      "D": "They all dissolve."
    },
    "answer": "A"
  },
  "q84_2": {
    "question": "How can crystal growth be prevented?",
    "options": {
      "A": "Use a surfactant or use the stable polymorphic form of the drug.",
      "B": "Use a poly-dispersed system.",
      "C": "Store the suspension with temperature fluctuations.",
      "D": "Use the metastable state of the drug."
    },
    "answer": "A"
  },
  "q85_2": {
    "question": "How do surfactants or polymeric colloids help prevent crystal growth?",
    "options": {
      "A": "They adsorb on to the surface of each particle.",
      "B": "They increase the solubility of small crystals.",
      "C": "They decrease the solubility of large crystals.",
      "D": "They promote temperature fluctuations."
    },
    "answer": "A"
  },
  "q86_2": {
    "question": "Which polymorphic form of a drug is the 'most soluble'?",
    "options": {
      "A": "The metastable state",
      "B": "The stable state",
      "C": "The crystalline state",
      "D": "The flocculated state"
    },
    "answer": "A"
  },
  "q87_2": {
    "question": "What is the purpose of a 'wetting agent'?",
    "options": {
      "A": "To decrease the hydrophobicity of particles.",
      "B": "To increase the hydrophobicity of particles.",
      "C": "To promote crystal growth.",
      "D": "To form a hard cake."
    },
    "answer": "A"
  },
  "q88_2": {
    "question": "How do wetting agents work?",
    "options": {
      "A": "They get adsorbed at the solid-liquid interface.",
      "B": "They increase the interfacial tension.",
      "C": "They prevent adsorption at the solid-liquid interface.",
      "D": "They only work on hydrophilic powders."
    },
    "answer": "A"
  },
  "q89_2": {
    "question": "What is a 'Hydrophilic Powder'?",
    "options": {
      "A": "Soluble solids easily wetted by water (e.g., talc, ZnO).",
      "B": "Powders not easily wetted by water (e.g., sulfur).",
      "C": "Powders that require a surfactant.",
      "D": "Powders that form a large contact angle."
    },
    "answer": "A"
  },
  "q90_2": {
    "question": "What is a 'Hydrophobic Powder'?",
    "options": {
      "A": "Powders not easily wetted by water (e.g., sulfur, charcoal).",
      "B": "Powders easily wetted by water (e.g., talc, ZnO).",
      "C": "Powders that form a small contact angle.",
      "D": "Powders that dissolve in water."
    },
    "answer": "A"
  },
  "q91_2": {
    "question": "Which of these is NOT a type of wetting agent?",
    "options": {
      "A": "Surfactants",
      "B": "Hydrophilic colloids",
      "C": "Solvents",
      "D": "Electrolytes"
    },
    "answer": "D"
  },
  "q92_2": {
    "question": "What is the mechanism of action for 'Surface active agents' (surfactants) as wetting agents?",
    "options": {
      "A": "Reduce interfacial tension between solid particles and vehicle.",
      "B": "Coat the surface and impart hydrophilic character.",
      "C": "Penetrate aggregates and displace air.",
      "D": "Increase the zeta potential."
    },
    "answer": "A"
  },
  "q93_2": {
    "question": "What HLB value is typical for non-ionic surfactants used as wetting agents?",
    "options": {
      "A": "Between 7 and 9",
      "B": "Less than 7",
      "C": "Greater than 9",
      "D": "0.1%"
    },
    "answer": "A"
  },
  "q94_2": {
    "question": "What concentration of non-ionic surfactants is typically used for wetting?",
    "options": {
      "A": "Up to 0.1%",
      "B": "1%",
      "C": "7-9%",
      "D": "10%"
    },
    "answer": "A"
  },
  "q95_2": {
    "question": "What are Polysorbate (Tweens) and sorbitan esters (Spans) used for?",
    "options": {
      "A": "As wetting agents for oral use.",
      "B": "As wetting agents for parenteral use.",
      "C": "As hydrophilic colloids.",
      "D": "As solvents."
    },
    "answer": "A"
  },
  "q96_2": {
    "question": "What are Pluronics and lethicin used for?",
    "options": {
      "A": "As wetting agents for oral use.",
      "B": "As wetting agents for parenteral use.",
      "C": "As hydrophilic colloids.",
      "D": "As solvents."
    },
    "answer": "B"
  },
  "q97_2": {
    "question": "What is a disadvantage of using surfactants as wetting agents?",
    "options": {
      "A": "Excessive foaming",
      "B": "Formation of a flocculated system",
      "C": "Increased interfacial tension",
      "D": "High concentration needed"
    },
    "answer": "A"
  },
  "q98_2": {
    "question": "How do 'Hydrophilic colloids' act as wetting agents?",
    "options": {
      "A": "By coating the surface of hydrophobic particles.",
      "B": "By reducing interfacial tension.",
      "C": "By penetrating pores to displace air.",
      "D": "By forming a deflocculated system."
    },
    "answer": "A"
  },
  "q99_2": {
    "question": "Acacia, bentonite, and cellulose derivatives are examples of what?",
    "options": {
      "A": "Hydrophilic colloids",
      "B": "Surfactants",
      "C": "Solvents",
      "D": "Electrolytes"
    },
    "answer": "A"
  },
  "q100_2": {
    "question": "What is a disadvantage of hydrophilic colloids as wetting agents?",
    "options": {
      "A": "They may produce a deflocculated system.",
      "B": "They cause excessive foaming.",
      "C": "They are hydrophobic.",
      "D": "They cannot be used at low concentrations."
    },
    "answer": "A"
  },
  "q101_2": {
    "question": "How do 'Solvents' like alcohol and glycerol act as wetting agents?",
    "options": {
      "A": "They penetrate aggregates and displace air from pores.",
      "B": "They coat the surface of particles.",
      "C": "They reduce interfacial tension.",
      "D": "They cause flocculation."
    },
    "answer": "A"
  },
  "q102_2": {
    "question": "What is 'Controlled flocculation'?",
    "options": {
      "A": "Formation of a loose aggregation of discrete particles.",
      "B": "Formation of a hard cake.",
      "C": "A system where particles exist as separate entities.",
      "D": "The reduction of interfacial tension by surfactants."
    },
    "answer": "A"
  },
  "q103_2": {
    "question": "What is formed when a charged surface comes in contact with an aqueous medium?",
    "options": {
      "A": "An electrical double layer",
      "B": "A deflocculated system",
      "C": "A hard cake",
      "D": "A structured vehicle"
    },
    "answer": "A"
  },
  "q104_2": {
    "question": "What are 'counter ions'?",
    "options": {
      "A": "Ions attracted towards the charged surface.",
      "B": "Ions of like charge repelled from the surface.",
      "C": "Ions that form the electrical double layer.",
      "D": "Inorganic electrolytes."
    },
    "answer": "A"
  },
  "q105_2": {
    "question": "Which of these is NOT a method to achieve controlled flocculation?",
    "options": {
      "A": "Use of inorganic electrolytes or ionic surfactants",
      "B": "Addition of polymers for cross-linking",
      "C": "Use of hydrophilic colloids (suspending agents)",
      "D": "Use of a high-viscosity, non-structured vehicle"
    },
    "answer": "D"
  },
  "q106_2": {
    "question": "How do inorganic electrolytes achieve controlled flocculation?",
    "options": {
      "A": "By adding an ion with a charge opposite to the particles.",
      "B": "By increasing the zeta potential.",
      "C": "By preventing cross-linking.",
      "D": "By causing the formation of a hard cake."
    },
    "answer": "A"
  },
  "q107_2": {
    "question": "What is the 'zeta potential'?",
    "options": {
      "A": "The electrostatic charge on the particles.",
      "B": "The surface potential.",
      "C": "The stern potential.",
      "D": "The distance from the particle surface."
    },
    "answer": "A"
  },
  "q108_2": {
    "question": "What is the mechanism of action for 'Electrolytes' as flocculating agents?",
    "options": {
      "A": "Decrease electrical barrier and zeta potential.",
      "B": "Increase electrical barrier and zeta potential.",
      "C": "Coat the particle surface.",
      "D": "Displace air from pores."
    },
    "answer": "A"
  },
  "q109_2": {
    "question": "What is the 'Schultz-Hardy rule'?",
    "options": {
      "A": "The ability of an electrolyte to flocculate depends on the valency of ions.",
      "B": "The rate of sedimentation depends on particle size.",
      "C": "The viscosity of a vehicle must be pseudoplastic.",
      "D": "Surfactants must have an HLB between 7 and 9."
    },
    "answer": "A"
  },
  "q110_2": {
    "question": "According to the Schultz-Hardy rule, how much more effective are divalent ions than monovalent ions?",
    "options": {
      "A": "Ten times",
      "B": "Two times",
      "C": "One hundred times",
      "D": "One thousand times"
    },
    "answer": "A"
  },
  "q111_2": {
    "question": "The graph on page 31 shows that 'No caking' occurs at:",
    "options": {
      "A": "A specific range of zeta potential, where sedimentation volume is high.",
      "B": "A high positive or high negative zeta potential.",
      "C": "A low sedimentation volume.",
      "D": "The lowest point of the zeta potential curve."
    },
    "answer": "A"
  },
  "q112_2": {
    "question": "What type of suspension has a clear boundary and clear supernatant liquid?",
    "options": {
      "A": "Flocculated suspension",
      "B": "Deflocculated suspension",
      "C": "Colloidal dispersion",
      "D": "Coarse suspension"
    },
    "answer": "A"
  },
  "q113_2": {
    "question": "What type of suspension has no clear boundary and a turbid supernatant?",
    "options": {
      "A": "Flocculated suspension",
      "B": "Deflocculated suspension",
      "C": "Parenteral suspension",
      "D": "Ophthalmic suspension"
    },
    "answer": "B"
  },
  "q114_2": {
    "question": "According to the rheology graph, which flow type shows a sharp increase in shear stress at a high shear rate?",
    "options": {
      "A": "Dilatant",
      "B": "Newtonian",
      "C": "Plastic",
      "D": "Pseudoplastic"
    },
    "answer": "A"
  },
  "q115_2": {
    "question": "Which flow type shows shear stress as directly proportional to the shear rate (a straight line from the origin)?",
    "options": {
      "A": "Dilatant",
      "B": "Newtonian",
      "C": "Plastic",
      "D": "Pseudoplastic"
    },
    "answer": "B"
  },
  "q116_2": {
    "question": "Which flow type requires a 'yield value' (a certain amount of stress) before it begins to flow?",
    "options": {
      "A": "Dilatant",
      "B": "Newtonian",
      "C": "Plastic",
      "D": "Pseudoplastic"
    },
    "answer": "C"
  },
  "q117_2": {
    "question": "Which flow type is 'shear-thinning', meaning its viscosity decreases as shear rate increases?",
    "options": {
      "A": "Dilatant",
      "B": "Newtonian",
      "C": "Pseudoplastic",
      "D": "All of the above"
    },
    "answer": "C"
  },
  "q118_2": {
    "question": "What are 'co-ions'?",
    "options": {
      "A": "Ions of like charge that are repelled away from the surface.",
      "B": "Ions that are attracted to the surface.",
      "C": "Ions that form the Stern layer.",
      "D": "Ions that have no charge."
    },
    "answer": "A"
  },
  "q119_2": {
    "question": "The electrical double layer is made up of the charged particles and:",
    "options": {
      "A": "The Stern layer and Diffuse layer",
      "B": "The co-ions and counter-ions",
      "C": "The floccules and aggregates",
      "D": "The dispersed phase and dispersion medium"
    },
    "answer": "A"
  },
  "q120_2": {
    "question": "What does the 'Slipping plane' separate?",
    "options": {
      "A": "The Stern Layer from the Diffuse Layer",
      "B": "The particle surface from the Stern Layer",
      "C": "The entire electrical double layer from the bulk liquid",
      "D": "The counter-ions from the co-ions"
    },
    "answer": "C"
  },
  "q1_3": {
    "question": "What is the mechanism of action for electrolytes as flocculating agents?",
    "options": {
      "A": "Decrease the electrical barrier between particles and decrease zeta potential.",
      "B": "Increase the electrical barrier and zeta potential.",
      "C": "Coat the particle surface with a hydrophilic layer.",
      "D": "Reduce interfacial tension."
    },
    "answer": "A"
  },
  "q2_3": {
    "question": "What is the 'Schultz-Hardy rule' related to?",
    "options": {
      "A": "The effect of ion valency on the ability of an electrolyte to flocculate particles.",
      "B": "The relationship between particle size and sedimentation rate.",
      "C": "The ideal rheological properties of a suspension.",
      "D": "The mechanism of action of surfactants."
    },
    "answer": "A"
  },
  "q3_3": {
    "question": "According to the Schultz-Hardy rule, how much more effective are trivalent ions than monovalent ions at flocculation?",
    "options": {
      "A": "Ten times",
      "B": "One hundred times",
      "C": "One thousand times",
      "D": "They are equally effective."
    },
    "answer": "C"
  },
  "q4_3": {
    "question": "In the Bismuth subnitrate suspension example, why is the initial system deflocculated?",
    "options": {
      "A": "Because of the strong force of repulsion between adjacent molecules (positive charge).",
      "B": "Because of the addition of KH2PO4.",
      "C": "Because the zeta potential is zero.",
      "D": "Because it contains surfactants."
    },
    "answer": "A"
  },
  "q5_3": {
    "question": "What happens when (KH2PO4) is added to the Bismuth subnitrate suspension?",
    "options": {
      "A": "The zeta potential decreases due to adsorption of negatively charged phosphate.",
      "B": "The zeta potential increases.",
      "C": "The system remains deflocculated.",
      "D": "Charge reversal occurs immediately."
    },
    "answer": "A"
  },
  "q6_3": {
    "question": "What can happen if *excessive* electrolyte is added to a suspension?",
    "options": {
      "A": "Charge reversal may occur, producing a deflocculated system.",
      "B": "The desired degree of flocculation is always achieved.",
      "C": "The zeta potential becomes infinitely large.",
      "D": "The particles dissolve completely."
    },
    "answer": "A"
  },
  "q7_3": {
    "question": "According to the graph, when does 'No caking' occur?",
    "options": {
      "A": "When the zeta potential is highly positive or highly negative.",
      "B": "When the zeta potential is close to zero.",
      "C": "When the sedimentation volume (F) is lowest.",
      "D": "When the sedimentation volume (F) is highest."
    },
    "answer": "B"
  },
  "q8_3": {
    "question": "Sodium salts of acetates, phosphates, and citrates possess what charge?",
    "options": {
      "A": "Negative charge",
      "B": "Positive charge",
      "C": "Neutral charge",
      "D": "Variable charge"
    },
    "answer": "A"
  },
  "q9_3": {
    "question": "How do ionic surfactants like sodium lauryl sulphate act as flocculating agents?",
    "options": {
      "A": "By neutralizing the surface charge on particles, reducing repulsion.",
      "B": "By forming bridges between adjacent particles.",
      "C": "By increasing the zeta potential significantly.",
      "D": "By acting as wetting agents only."
    },
    "answer": "A"
  },
  "q10_3": {
    "question": "How are non-ionic surfactants like Spans and Tweens believed to function as flocculating agents?",
    "options": {
      "A": "By neutralizing surface charge.",
      "B": "By formation of bridges between adjacent particles.",
      "C": "By decreasing the electrical barrier.",
      "D": "By increasing interfacial tension."
    },
    "answer": "B"
  },
  "q11_3": {
    "question": "Why is the concentration of surfactants critical when used for flocculation?",
    "options": {
      "A": "Because they may also act as wetting agents to achieve dispersion.",
      "B": "Because they can cause excessive foaming.",
      "C": "Because they only work at high concentrations.",
      "D": "Because they are electrolytes."
    },
    "answer": "A"
  },
  "q12_3": {
    "question": "What is another term for 'Hydrophilic Polymers' used in suspensions?",
    "options": {
      "A": "Suspending agents",
      "B": "Wetting agents",
      "C": "Flocculating agents (sometimes)",
      "D": "Electrolytes"
    },
    "answer": "A"
  },
  "q13_3": {
    "question": "Alginates, cellulose derivatives, and tragacanth are examples of:",
    "options": {
      "A": "Hydrophilic Polymers",
      "B": "Ionic Surfactants",
      "C": "Non-ionic Surfactants",
      "D": "Electrolytes"
    },
    "answer": "A"
  },
  "q14_3": {
    "question": "How do hydrophilic polymers function?",
    "options": {
      "A": "They form a gel-like network and adsorb onto particle surfaces.",
      "B": "They neutralize surface charge.",
      "C": "They reduce interfacial tension.",
      "D": "They decrease the zeta potential."
    },
    "answer": "A"
  },
  "q15_3": {
    "question": "What is a primary use of suspending agents?",
    "options": {
      "A": "To increase the viscosity of the continuous phase.",
      "B": "To decrease the viscosity of the continuous phase.",
      "C": "To cause rapid sedimentation.",
      "D": "To wet hydrophobic particles."
    },
    "answer": "A"
  },
  "q16_3": {
    "question": "What does the selection of a suspending agent depend on?",
    "options": {
      "A": "Sedimentation rate, pourability, and spreadability.",
      "B": "Only the sedimentation rate.",
      "C": "Only the pourability.",
      "D": "The charge of the particles."
    },
    "answer": "A"
  },
  "q17_3": {
    "question": "What viscosity characteristics should an ideal suspending agent have?",
    "options": {
      "A": "High viscosity at low shear (storage), low viscosity at high shear (pouring).",
      "B": "Low viscosity at low shear, high viscosity at high shear.",
      "C": "Constant high viscosity regardless of shear.",
      "D": "Constant low viscosity regardless of shear."
    },
    "answer": "A"
  },
  "q18_3": {
    "question": "A suspending agent that is thixotropic and pseudoplastic is useful because:",
    "options": {
      "A": "It forms a gel on standing and becomes fluid when shaken.",
      "B": "It remains fluid constantly.",
      "C": "It forms a permanent gel that cannot be broken.",
      "D": "It causes rapid sedimentation."
    },
    "answer": "A"
  },
  "q19_3": {
    "question": "Which of these is NOT a main type of suspending agent listed?",
    "options": {
      "A": "Polysaccharides",
      "B": "Water-soluble celluloses",
      "C": "Hydrated silicates",
      "D": "Surfactants"
    },
    "answer": "D"
  },
  "q20_3": {
    "question": "What is a characteristic of Gum Acacia?",
    "options": {
      "A": "Low thickening properties, good protective colloid.",
      "B": "High thickening properties, poor protective colloid.",
      "C": "Used alone for external preparations.",
      "D": "Forms thixotropic gels."
    },
    "answer": "A"
  },
  "q21_3": {
    "question": "What is Compound Tragacanth Powder composed of?",
    "options": {
      "A": "Acacia, tragacanth, starch, and sucrose.",
      "B": "Only tragacanth and starch.",
      "C": "Acacia and sucrose only.",
      "D": "Tragacanth and sodium alginate."
    },
    "answer": "A"
  },
  "q22_3": {
    "question": "At what pH range are Tragacanth gels most stable?",
    "options": {
      "A": "pH 4 to 7.5",
      "B": "pH below 4",
      "C": "pH above 7.5",
      "D": "pH 7 only"
    },
    "answer": "A"
  },
  "q23_3": {
    "question": "From what source is Sodium Alginate extracted?",
    "options": {
      "A": "Brown seaweeds",
      "B": "Acacia trees",
      "C": "Tragacanth shrubs",
      "D": "Cellulose"
    },
    "answer": "A"
  },
  "q24_3": {
    "question": "What is the typical concentration range for Sodium Alginate as a suspending agent?",
    "options": {
      "A": "1% to 5%",
      "B": "0.1% to 0.5%",
      "C": "5% to 10%",
      "D": "Below 1%"
    },
    "answer": "A"
  },
  "q25_3": {
    "question": "Which water-soluble cellulose is incompatible with cationic compounds?",
    "options": {
      "A": "Sodium Carboxymethyl cellulose (Carmellose sodium)",
      "B": "Methyl cellulose",
      "C": "Hydroxyethyl cellulose",
      "D": "Microcrystalline cellulose"
    },
    "answer": "A"
  },
  "q26_3": {
    "question": "Which water-soluble cellulose is insoluble in hot water but dispersed in cold water?",
    "options": {
      "A": "Sodium Carboxymethyl cellulose",
      "B": "Methyl cellulose",
      "C": "Hydroxyethyl cellulose",
      "D": "Hydroxypropyl cellulose"
    },
    "answer": "B"
  },
  "q27_3": {
    "question": "Which water-soluble cellulose is soluble in both cold and hot water?",
    "options": {
      "A": "Methyl cellulose",
      "B": "Hydroxyethyl cellulose",
      "C": "Hydroxypropyl cellulose",
      "D": "Sodium Carboxymethyl cellulose"
    },
    "answer": "B"
  },
  "q28_3": {
    "question": "Which water-soluble cellulose is soluble below 40°C but insoluble above it?",
    "options": {
      "A": "Methyl cellulose",
      "B": "Hydroxyethyl cellulose",
      "C": "Hydroxypropyl cellulose",
      "D": "Hydroxypropyl methyl cellulose"
    },
    "answer": "C"
  },
  "q29_3": {
    "question": "What is another name for Hydroxypropyl methyl cellulose?",
    "options": {
      "A": "Hypermellose",
      "B": "Carmellose",
      "C": "Veegum",
      "D": "Aerisol"
    },
    "answer": "A"
  },
  "q30_3": {
    "question": "Which hydrated silicate is also known as Veegum?",
    "options": {
      "A": "Aluminium Magnesium Silicate",
      "B": "Bentonite",
      "C": "Hectorite",
      "D": "Colloidal Silicon dioxide"
    },
    "answer": "A"
  },
  "q31_3": {
    "question": "What property do dispersions of Aluminium Magnesium Silicate exhibit?",
    "options": {
      "A": "Thixotropy",
      "B": "Newtonian flow",
      "C": "Dilatancy",
      "D": "Low viscosity"
    },
    "answer": "A"
  },
  "q32_3": {
    "question": "What is Bentonite?",
    "options": {
      "A": "A natural colloidal hydrated aluminium silicate.",
      "B": "A synthetic polymer of acrylic acid.",
      "C": "A form of silicon dioxide.",
      "D": "A water-soluble cellulose."
    },
    "answer": "A"
  },
  "q33_3": {
    "question": "What is a characteristic property of Bentonite?",
    "options": {
      "A": "It absorbs large quantities of water and swells.",
      "B": "It is soluble in water.",
      "C": "It is used for internal preparations only.",
      "D": "Its viscosity decreases upon heating."
    },
    "answer": "A"
  },
  "q34_3": {
    "question": "What is Hectorite mainly used for?",
    "options": {
      "A": "Suspensions for external use.",
      "B": "Suspensions for internal use.",
      "C": "Parenteral suspensions.",
      "D": "Ophthalmic suspensions."
    },
    "answer": "A"
  },
  "q35_3": {
    "question": "What are Carbopols?",
    "options": {
      "A": "High molecular weight polymers of acrylic acid.",
      "B": "Natural hydrated silicates.",
      "C": "Cellulose derivatives.",
      "D": "Polysaccharides from seaweed."
    },
    "answer": "A"
  },
  "q36_3": {
    "question": "What happens when Carbopol is dispersed in water?",
    "options": {
      "A": "It forms an acidic colloidal solution of low viscosity.",
      "B": "It forms a basic gel of high viscosity.",
      "C": "It dissolves completely.",
      "D": "It swells up to 12 times its volume."
    },
    "answer": "A"
  },
  "q37_3": {
    "question": "What is another name for Colloidal Silicon dioxide?",
    "options": {
      "A": "Aerisol",
      "B": "Veegum",
      "C": "Carbopol",
      "D": "Bentonite"
    },
    "answer": "A"
  },
  "q38_3": {
    "question": "How does Colloidal Silicon dioxide act as a suspending agent?",
    "options": {
      "A": "By forming aggregates that associate into three-dimensional networks.",
      "B": "By increasing the viscosity through swelling.",
      "C": "By adsorbing onto particle surfaces.",
      "D": "By forming an acidic solution."
    },
    "answer": "A"
  },
  "q39_3": {
    "question": "Which quality control parameter is considered the 'major consideration' in assessing suspension acceptability?",
    "options": {
      "A": "Redispersibility",
      "B": "Sedimentation volume (F)",
      "C": "Degree of flocculation (β)",
      "D": "Particle size"
    },
    "answer": "A"
  },
  "q40_3": {
    "question": "What are the two 'Sedimentation parameters' measured?",
    "options": {
      "A": "Sedimentation volume (F) and Degree of flocculation (β)",
      "B": "Particle size and Rheological studies",
      "C": "Centrifugation and Temperature cycling",
      "D": "Redispersibility and Zeta potential"
    },
    "answer": "A"
  },
  "q41_3": {
    "question": "What is the 'Sedimentation volume (F)' defined as?",
    "options": {
      "A": "The ratio of the final volume of sediment (Vu) to the original volume of suspension (Vo).",
      "B": "The ratio of flocculated sediment volume to deflocculated sediment volume.",
      "C": "The final volume of sediment only.",
      "D": "The original volume of suspension only."
    },
    "answer": "A"
  },
  "q42_3": {
    "question": "What does F < 1 indicate?",
    "options": {
      "A": "The ultimate volume of sediment is smaller than the original volume of suspension.",
      "B": "The volume of sediment equals the original volume.",
      "C": "The final volume of sediment is greater than the original volume.",
      "D": "The suspension is in flocculation equilibrium."
    },
    "answer": "A"
  },
  "q43_3": {
    "question": "What does F = 1 indicate?",
    "options": {
      "A": "The volume of sediment equals the original volume (Flocculation Equilibrium).",
      "B": "The ultimate volume of sediment is smaller than the original volume.",
      "C": "The final volume of sediment is greater than the original volume.",
      "D": "The suspension has caked."
    },
    "answer": "A"
  },
  "q44_3": {
    "question": "What does F > 1 indicate?",
    "options": {
      "A": "The final volume of sediment is greater than the original suspension volume.",
      "B": "The ultimate volume of sediment is smaller than the original volume.",
      "C": "The volume of sediment equals the original volume.",
      "D": "The suspension is deflocculated."
    },
    "answer": "A"
  },
  "q45_3": {
    "question": "Why might F be greater than 1?",
    "options": {
      "A": "The network of flocs is loose and encompasses a large volume.",
      "B": "The sediment has compacted tightly.",
      "C": "The particles have dissolved.",
      "D": "The original volume was measured incorrectly."
    },
    "answer": "A"
  },
  "q46_3": {
    "question": "What is the 'Degree of flocculation (β)'?",
    "options": {
      "A": "The ratio between the sedimentation volume of flocculated and deflocculated suspensions.",
      "B": "The ratio of final sediment volume to original suspension volume.",
      "C": "A measure of particle size.",
      "D": "A measure of viscosity."
    },
    "answer": "A"
  },
  "q47_3": {
    "question": "What is 'Centrifugation' used for in suspension quality control?",
    "options": {
      "A": "As an accelerated test for sedimentation volume.",
      "B": "To measure particle size.",
      "C": "To assess crystal growth.",
      "D": "To determine rheological properties."
    },
    "answer": "A"
  },
  "q48_3": {
    "question": "What is a disadvantage of using centrifugation?",
    "options": {
      "A": "It may destroy the structure of a flocculated system.",
      "B": "It is too slow.",
      "C": "It cannot increase the rate of sedimentation.",
      "D": "It only works for deflocculated systems."
    },
    "answer": "A"
  },
  "q49_3": {
    "question": "What is 'Temperature Cycling' specifically useful for assessing?",
    "options": {
      "A": "Crystal growth",
      "B": "Sedimentation volume",
      "C": "Degree of flocculation",
      "D": "Rheological behavior"
    },
    "answer": "A"
  },
  "q50_3": {
    "question": "What is a typical temperature cycle used?",
    "options": {
      "A": "Storage at 40°C followed by freezing.",
      "B": "Storage at room temperature only.",
      "C": "Constant freezing.",
      "D": "Storage above 50°C only."
    },
    "answer": "A"
  },
  "q51_3": {
    "question": "Which method is NOT listed for determining particle size and size distribution?",
    "options": {
      "A": "Optical microscopy",
      "B": "Laser diffraction",
      "C": "Coulter counter",
      "D": "Centrifugation"
    },
    "answer": "D"
  },
  "q52_3": {
    "question": "Why is it important to ensure a suspension is deflocculated before particle size measurement?",
    "options": {
      "A": "To ensure individual particles are measured, not flocs.",
      "B": "To make the particles visible under the microscope.",
      "C": "To allow the particles to pass through the Coulter counter.",
      "D": "To prevent crystal growth during measurement."
    },
    "answer": "A"
  },
  "q53_3": {
    "question": "What are 'Rheological studies' used for?",
    "options": {
      "A": "Determining the settling behavior and assessing physical stability.",
      "B": "Measuring particle size.",
      "C": "Assessing crystal growth.",
      "D": "Determining sterility."
    },
    "answer": "A"
  },
  "q54_3": {
    "question": "What instrument can be used to measure apparent viscosity at very low shear rates?",
    "options": {
      "A": "Brookfield viscometer",
      "B": "Coulter counter",
      "C": "Microscope",
      "D": "Centrifuge"
    },
    "answer": "A"
  },
  "q55_3": {
    "question": "What does an ideal pharmaceutical suspension exhibit at low rates of shear (on storage)?",
    "options": {
      "A": "High apparent viscosity",
      "B": "Low apparent viscosity",
      "C": "Newtonian behavior",
      "D": "Dilatant behavior"
    },
    "answer": "A"
  },
  "q56_3": {
    "question": "What does an ideal pharmaceutical suspension exhibit at higher rates of shear (shaking/pouring)?",
    "options": {
      "A": "High apparent viscosity",
      "B": "Low viscosity",
      "C": "Yield value",
      "D": "Dilatancy"
    },
    "answer": "B"
  },
  "q57_3": {
    "question": "Why is low viscosity desirable at higher shear rates?",
    "options": {
      "A": "So the product pours easily.",
      "B": "To prevent settling during storage.",
      "C": "To maintain physical stability.",
      "D": "To form a gel structure."
    },
    "answer": "A"
  },
  "q58_3": {
    "question": "What should happen to the viscosity of an ideal suspension after shaking stops?",
    "options": {
      "A": "The initial high apparent viscosity should reform after a short time.",
      "B": "It should remain low.",
      "C": "It should become even higher than the initial viscosity.",
      "D": "It should become Newtonian."
    },
    "answer": "A"
  },
  "q59_3": {
    "question": "What type of rheological flow is exhibited by flocculated suspensions?",
    "options": {
      "A": "Plastic or pseudoplastic",
      "B": "Newtonian",
      "C": "Dilatant",
      "D": "Thixotropic only"
    },
    "answer": "A"
  },
  "q60_3": {
    "question": "What happens to the apparent viscosity of flocculated suspensions as applied stress increases?",
    "options": {
      "A": "It decreases.",
      "B": "It increases.",
      "C": "It stays the same.",
      "D": "It becomes zero."
    },
    "answer": "A"
  },
  "q61_3": {
    "question": "What is the 'yield value' in plastic flow?",
    "options": {
      "A": "The shearing stress that must be exceeded before flow occurs.",
      "B": "The viscosity at low shear rates.",
      "C": "The rate of sedimentation.",
      "D": "The degree of flocculation."
    },
    "answer": "A"
  },
  "q62_3": {
    "question": "What type of rheological behavior do deflocculated systems typically exhibit?",
    "options": {
      "A": "Plastic or pseudoplastic",
      "B": "Newtonian",
      "C": "Dilatant (at high concentrations)",
      "D": "Thixotropic"
    },
    "answer": "B"
  },
  "q63_3": {
    "question": "What determines the rheological behavior of deflocculated systems?",
    "options": {
      "A": "The continuous phase",
      "B": "The dispersed phase concentration only",
      "C": "The degree of flocculation",
      "D": "The zeta potential"
    },
    "answer": "A"
  },
  "q64_3": {
    "question": "When might a deflocculated system exhibit Dilatancy (Dilatant flow)?",
    "options": {
      "A": "If high concentrations of disperse phase are present.",
      "B": "If low concentrations of disperse phase are present.",
      "C": "If electrolytes are added.",
      "D": "If the viscosity is low."
    },
    "answer": "A"
  },
  "q65_3": {
    "question": "What are the two applications of suspensions mentioned?",
    "options": {
      "A": "Sustained release suspension and nanosuspension.",
      "B": "Oral and topical suspensions.",
      "C": "Flocculated and deflocculated suspensions.",
      "D": "Vaccines and contrast media."
    },
    "answer": "A"
  },
  "q66_3": {
    "question": "Compared to an aqueous solution, a sustained release suspension given IM or SC provides:",
    "options": {
      "A": "A longer duration of action.",
      "B": "A shorter duration of action.",
      "C": "The same duration of action.",
      "D": "Faster absorption."
    },
    "answer": "A"
  },
  "q67_3": {
    "question": "How is the sustained release effect achieved?",
    "options": {
      "A": "By decreasing surface area, diffusion coefficient, and solubility.",
      "B": "By increasing surface area, diffusion coefficient, and solubility.",
      "C": "By using a flocculated system.",
      "D": "By using nanotechnology."
    },
    "answer": "A"
  },
  "q68_3": {
    "question": "In insulin suspensions, what forms when insulin precipitates with zinc chloride?",
    "options": {
      "A": "An amorphous or crystalline form.",
      "B": "A soluble complex.",
      "C": "A nanosuspension.",
      "D": "Penicillin G procaine."
    },
    "answer": "A"
  },
  "q69_3": {
    "question": "Which form of insulin zinc complex results in a longer duration of action?",
    "options": {
      "A": "The crystalline form",
      "B": "The amorphous form",
      "C": "Both forms equally",
      "D": "The soluble form"
    },
    "answer": "A"
  },
  "q70_3": {
    "question": "What is Penicillin G procaine?",
    "options": {
      "A": "A sparingly soluble form of penicillin G.",
      "B": "A highly soluble form of penicillin G.",
      "C": "A type of insulin.",
      "D": "A nanosuspension."
    },
    "answer": "A"
  },
  "q71_3": {
    "question": "What percentage of drugs are estimated to be lipophilic or poorly water-soluble?",
    "options": {
      "A": "More than 40%",
      "B": "Less than 10%",
      "C": "About 25%",
      "D": "Nearly 100%"
    },
    "answer": "A"
  },
  "q72_3": {
    "question": "Which of these is NOT a traditional formulation technique mentioned to solve poor solubility?",
    "options": {
      "A": "Micronization",
      "B": "Use of fatty solutions",
      "C": "Salt formation",
      "D": "Nanosuspension"
    },
    "answer": "D"
  },
  "q73_3": {
    "question": "What is a major limitation of traditional solubility enhancement techniques?",
    "options": {
      "A": "Limited utility/applicability for poorly soluble drugs.",
      "B": "They increase bioavailability too much.",
      "C": "They are too simple.",
      "D": "They only work for hydrophilic drugs."
    },
    "answer": "A"
  },
  "q74_3": {
    "question": "Liposomes, emulsions, and inclusion complexes with cyclodextrins are examples of:",
    "options": {
      "A": "Additional approaches to improve drug delivery.",
      "B": "Traditional solubility enhancement techniques.",
      "C": "Nanosuspension components.",
      "D": "Suspending agents."
    },
    "answer": "A"
  },
  "q75_3": {
    "question": "What is a major problem with vesicular systems, emulsions, etc.?",
    "options": {
      "A": "Lack of universal applicability to all drugs.",
      "B": "They cause caking.",
      "C": "They decrease solubility.",
      "D": "They cannot be used orally."
    },
    "answer": "A"
  },
  "q76_3": {
    "question": "What technology can be used to solve problems associated with other drug delivery approaches?",
    "options": {
      "A": "Nanotechnology",
      "B": "Micronization",
      "C": "Salt formation",
      "D": "Flocculation"
    },
    "answer": "A"
  },
  "q77_3": {
    "question": "What is the nanoscale defined as?",
    "options": {
      "A": "$10^{-9}$ m",
      "B": "$10^{-6}$ m",
      "C": "$10^{-3}$ m",
      "D": "$1$ m"
    },
    "answer": "A"
  },
  "q78_3": {
    "question": "What is a 'Nanosuspension'?",
    "options": {
      "A": "Submicron colloidal dispersions of nanosized drug particles stabilized by surfactants.",
      "B": "Micronized drug particles in a structured vehicle.",
      "C": "A solution of nanoparticles.",
      "D": "An emulsion with nano-sized droplets."
    },
    "answer": "A"
  },
  "q79_3": {
    "question": "What is the composition of a nanosuspension?",
    "options": {
      "A": "Poorly water-soluble drug suspended in dispersion, without matrix material.",
      "B": "Poorly water-soluble drug dissolved in a matrix material.",
      "C": "Nanosized matrix material suspended in dispersion.",
      "D": "Only surfactants and water."
    },
    "answer": "A"
  },
  "q80_3": {
    "question": "Nanosuspensions can enhance the solubility of drugs that are poorly soluble in water and:",
    "options": {
      "A": "Lipid media",
      "B": "Alcohol",
      "C": "Acids",
      "D": "Bases"
    },
    "answer": "A"
  },
  "q81_3": {
    "question": "What is a primary advantage of nanosuspensions due to increased solubility?",
    "options": {
      "A": "Increased bioavailability",
      "B": "Decreased bioavailability",
      "C": "Longer duration of action",
      "D": "Formation of a stable cake"
    },
    "answer": "A"
  },
  "q82_3": {
    "question": "Nanosuspensions are useful for molecules with poor solubility and/or:",
    "options": {
      "A": "Poor permeability",
      "B": "High permeability",
      "C": "Good stability",
      "D": "Low molecular weight"
    },
    "answer": "A"
  },
  "q83_3": {
    "question": "What does the reduced particle size in nanosuspensions make possible?",
    "options": {
      "A": "Intravenous administration without capillary blockade.",
      "B": "Formation of larger crystals.",
      "C": "Easier micronization.",
      "D": "Decreased solubility."
    },
    "answer": "A"
  },
  "q84_3": {
    "question": "What process can be used to convert nanosuspensions into a solid matrix?",
    "options": {
      "A": "Lyophilization",
      "B": "Centrifugation",
      "C": "Flocculation",
      "D": "Micronization"
    },
    "answer": "A"
  },
  "q85_3": {
    "question": "What does flocculation form between particles?",
    "options": {
      "A": "A bridge",
      "B": "A covalent bond",
      "C": "A hard cake",
      "D": "A micelle"
    },
    "answer": "A"
  },
  "q86_3": {
    "question": "What force holds floccules together?",
    "options": {
      "A": "Van der Waals forces",
      "B": "Covalent bonds",
      "C": "Ionic bonds",
      "D": "Surface tension"
    },
    "answer": "A"
  },
  "q87_3": {
    "question": "What parameter is $\\beta$ used to represent?",
    "options": {
      "A": "Degree of flocculation",
      "B": "Sedimentation volume",
      "C": "Zeta potential",
      "D": "Viscosity"
    },
    "answer": "A"
  },
  "q88_3": {
    "question": "Which quality control test involves exaggerating temperature fluctuations?",
    "options": {
      "A": "Temperature Cycling",
      "B": "Centrifugation",
      "C": "Rheological Studies",
      "D": "Sedimentation Parameter Measurement"
    },
    "answer": "A"
  },
  "q89_3": {
    "question": "Which suspending agent is derived from brown seaweed?",
    "options": {
      "A": "Sodium Alginate",
      "B": "Gum Tragacanth",
      "C": "Bentonite",
      "D": "Methyl cellulose"
    },
    "answer": "A"
  },
  "q90_3": {
    "question": "Which flow type describes a liquid whose viscosity increases with increasing shear rate?",
    "options": {
      "A": "Dilatant",
      "B": "Newtonian",
      "C": "Plastic",
      "D": "Pseudoplastic"
    },
    "answer": "A"
  }
};
export const medicalTerminologyComprehensive: QuestionItem[] =
  shuffleQuestions(baseQuestions);