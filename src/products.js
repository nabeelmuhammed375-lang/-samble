const products = [
  {
    id: 1,
    name: "Skin Care Oil",
    image: require('./assets/react.svg'),
    price: [{ qty: "100 ml", value: 390 }],
    category: "Skin Care",
    details: [
      "Suitable for all skin problems",
      "Protects from sunburn",
      "Softens and nourishes skin"
    ]
  },
  {
    id: 2,
    name: "Face Pack",
    image: require('./assets/react.svg'),
    price: [{ qty: "100 gm", value: 310 }],
    category: "Skin Care",
    details: [
      "Removes dark spots",
      "Reduces pigmentation",
      "Fills acne scars",
      "Removes dark circles",
      "Brightens and enhances glow"
    ],
    ingredients: "Orange peel powder, Multani Mitti, Kasturi Turmeric, Bengal Gram Flour, etc.",
    usage: "Mix with rose water / curd / milk / water / honey. Apply on face. After 20 minutes, wash off with plain water."
  },
  {
    id: 3,
    name: "Aloe Vera Gel",
    image: require('./assets/react.svg'),
    price: [{ qty: "100 gm", value: 299 }],
    category: "Skin Care",
    details: [
      "Removes tan",
      "Moisturizes the skin",
      "Enhances glow",
      "Provides instant cooling effect"
    ]
  },
  {
    id: 4,
    name: "Aloe Vera Shampoo",
    image: require('./assets/react.svg'),
    price: [{ qty: "200 ml", value: 360 }],
    category: "Hair Care",
    details: [
      "Smooth and silky hair",
      "Promotes hair growth",
      "Reduces dandruff and itchiness",
      "Strengthens hair",
      "Suitable for all ages"
    ],
    ingredients: "Aloe Vera, Amla, Thulasi, Moringa Leaf, etc."
  },
  {
    id: 5,
    name: "Black Shine (Hair Pack)",
    image: require('./assets/react.svg'),
    price: [{ qty: "60 gm", value: 190 }],
    category: "Hair Care",
    details: [],
    ingredients: "Amla, Neelayamari, Henna, Neem, etc.",
    usage: "Make a paste with water and apply to hair. Wash off after 1 hour."
  },
  {
    id: 6,
    name: "Aadhi Hair Care Oil",
    image: require('./assets/react.svg'),
    price: [
      { qty: "100 ml", value: 280 },
      { qty: "200 ml", value: 495 },
      { qty: "500 ml", value: 1195 }
    ],
    category: "Hair Care",
    details: [
      "Effective for all scalp and hair issues",
      "Safe for newborns to elders (No side effects)",
      "Prevents dandruff, hair fall, scalp itching",
      "Promotes hair thickness, color & strength",
      "Relief from lice, migraine, sleeplessness, allergies"
    ],
    ingredients: "Aloe Vera, Amla, Keezharnelli, Neelayamari, Anjanakallu, Vellakunnil, etc.",
    usage: "After bathing, massage on dry scalp"
  },
  {
    id: 7,
    name: "Onion Lehyam",
    image: require('./assets/react.svg'),
    price: [
      { qty: "250 gm", value: 310 },
      { qty: "500 gm", value: 610 },
      { qty: "1 kg", value: 1200 }
    ],
    category: "Health Supplements",
    details: [
      "Weight gain & body nourishment",
      "Blood purification",
      "Improves digestion",
      "Increases breast milk",
      "Postpartum recovery (shrinks uterus, strengthens body)",
      "Boosts haemoglobin"
    ],
    ingredients: "Onion, Dates, Pistachio, Cashew, Almonds, Chana, Palm Jaggery, etc.",
    usage: "Keep in refrigerator. Take 1 tsp in the morning on empty stomach & 1 tsp after dinner"
  },
  {
    id: 8,
    name: "Beetroot Lehyam",
    image: require('./assets/react.svg'),
    price: [
      { qty: "250 gm", value: 340 },
      { qty: "500 gm", value: 620 },
      { qty: "1 kg", value: 1190 }
    ],
    category: "Health Supplements",
    details: [
      "Increases blood",
      "Supports weight gain",
      "Improves skin glow",
      "Fights fatigue",
      "Regularizes periods",
      "Eases menstrual discomfort"
    ],
    ingredients: "Beetroot, Honey, Shathavari, Nuts, Ghee, etc.",
    usage: "Refrigerate. Take 1 tsp morning (empty stomach) & 1 tsp after dinner"
  },
  {
    id: 9,
    name: "Tooth Powder – Aadhi Naturals",
    image: require('./assets/react.svg'),
    price: [{ qty: "50 gm", value: 99 }],
    category: "Oral Care",
    details: [
      "Removes yellow stains and black deposits",
      "Relieves toothache, sensitivity, gum pain",
      "Eliminates bad breath",
      "Gives shiny and healthy teeth"
    ]
  },
  {
    id: 10,
    name: "Herbal Bath Powder",
    image: require('./assets/react.svg'),
    price: [{ qty: "100 gm", value: 250 }],
    category: "Skin Care",
    details: [
      "Cleanses and exfoliates skin",
      "Removes body odor",
      "Improves skin texture"
    ],
    ingredients: "Herbs, roots, and natural powders",
    usage: "Mix with water and apply on body. Rinse after 10 minutes."
  },
  {
    id: 11,
    name: "Neem Soap",
    image: require('./assets/react.svg'),
    price: [{ qty: "75 gm", value: 60 }],
    category: "Skin Care",
    details: [
      "Antibacterial and antifungal",
      "Prevents skin infections",
      "Gentle on skin"
    ],
    ingredients: "Neem oil, coconut oil, natural base"
  },
  {
    id: 12,
    name: "Herbal Toothpaste",
    image: require('./assets/react.svg'),
    price: [{ qty: "100 gm", value: 120 }],
    category: "Oral Care",
    details: [
      "Strengthens gums",
      "Whitens teeth",
      "Freshens breath"
    ],
    ingredients: "Herbal extracts, mint, clove oil"
  },
  {
    id: 13,
    name: "Turmeric Face Wash",
    image: require('./assets/react.svg'),
    price: [{ qty: "100 ml", value: 180 }],
    category: "Skin Care",
    details: [
      "Removes impurities",
      "Brightens skin",
      "Reduces acne"
    ],
    ingredients: "Turmeric, aloe vera, natural cleansers"
  }
];

export default products;