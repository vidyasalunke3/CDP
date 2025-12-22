// soilDataset.js - Dataset for soil analysis & recommendation

const soilDatabase = [
  {
    id: 1,
    soilType: "Acidic Soil",
    ph: "acidic",
    moisture: ["low", "medium"],
    nutrients: {
      nitrogen: "low",
      phosphorus: "medium",
      potassium: "medium"
    },
    problems: [
      "Poor nutrient availability",
      "Stunted plant growth",
      "Yellowing of leaves"
    ],
    recommendation: "Apply agricultural lime to raise soil pH. Add organic compost and balanced fertilizers.",
    suitableCrops: ["Rice", "Potato", "Tea", "Pineapple"]
  },
  {
    id: 2,
    soilType: "Neutral Soil",
    ph: "neutral",
    moisture: ["medium"],
    nutrients: {
      nitrogen: "medium",
      phosphorus: "medium",
      potassium: "medium"
    },
    problems: [
      "Very few limitations",
      "Ideal nutrient balance"
    ],
    recommendation: "Maintain soil with organic manure and proper irrigation.",
    suitableCrops: ["Wheat", "Corn", "Tomato", "Soybean"]
  },
  {
    id: 3,
    soilType: "Alkaline Soil",
    ph: "alkaline",
    moisture: ["low", "medium"],
    nutrients: {
      nitrogen: "low",
      phosphorus: "low",
      potassium: "high"
    },
    problems: [
      "Iron deficiency",
      "Poor phosphorus uptake"
    ],
    recommendation: "Apply gypsum or sulfur. Use organic matter to improve nutrient absorption.",
    suitableCrops: ["Cotton", "Barley", "Sugar beet"]
  },
  {
    id: 4,
    soilType: "Nitrogen Deficient Soil",
    ph: "neutral",
    moisture: ["medium", "high"],
    nutrients: {
      nitrogen: "low",
      phosphorus: "medium",
      potassium: "medium"
    },
    problems: [
      "Pale green or yellow leaves",
      "Slow plant growth"
    ],
    recommendation: "Apply urea or nitrogen-rich organic manure like compost or green manure.",
    suitableCrops: ["Rice", "Corn", "Leafy vegetables"]
  },
  {
    id: 5,
    soilType: "Phosphorus Deficient Soil",
    ph: "neutral",
    moisture: ["low", "medium"],
    nutrients: {
      nitrogen: "medium",
      phosphorus: "low",
      potassium: "medium"
    },
    problems: [
      "Poor root development",
      "Delayed maturity"
    ],
    recommendation: "Use single super phosphate (SSP) or bone meal.",
    suitableCrops: ["Wheat", "Pulses", "Groundnut"]
  },
  {
    id: 6,
    soilType: "Potassium Deficient Soil",
    ph: "neutral",
    moisture: ["medium"],
    nutrients: {
      nitrogen: "medium",
      phosphorus: "medium",
      potassium: "low"
    },
    problems: [
      "Leaf edge scorching",
      "Weak stems"
    ],
    recommendation: "Apply potash fertilizers like MOP or organic ash.",
    suitableCrops: ["Potato", "Banana", "Sugarcane"]
  },
  {
    id: 7,
    soilType: "Waterlogged Soil",
    ph: "neutral",
    moisture: ["high"],
    nutrients: {
      nitrogen: "low",
      phosphorus: "low",
      potassium: "medium"
    },
    problems: [
      "Root rot",
      "Poor aeration"
    ],
    recommendation: "Improve drainage, use raised beds, avoid over-irrigation.",
    suitableCrops: ["Rice"]
  },
  {
    id: 8,
    soilType: "Dry Soil",
    ph: "neutral",
    moisture: ["low"],
    nutrients: {
      nitrogen: "low",
      phosphorus: "low",
      potassium: "low"
    },
    problems: [
      "Wilting plants",
      "Poor germination"
    ],
    recommendation: "Increase irrigation, add organic mulch to retain moisture.",
    suitableCrops: ["Millets", "Sorghum"]
  }
];

// Do NOT export if using normal <script> tags
// export { soilDatabase };
