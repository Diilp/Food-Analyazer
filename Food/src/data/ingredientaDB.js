export const ingredientDB = {
  sugar: {
    risk: "High",
    reason: "Excess sugar can increase risk of obesity and diabetes.",
    avoidFor: ["children", "pregnant", "elderly"],
    statusLabel: "Avoid",
  },
  salt: {
    risk: "Low",
    reason: "High sodium intake may raise blood pressure.",
    avoidFor: ["elderly"],
    statusLabel: "Safe",
  },
  "monosodium glutamate": {
    risk: "Medium",
    reason: "Some people may be sensitive to MSG in large amounts.",
    avoidFor: [],
    statusLabel: "E621",
  },
  "palm oil": {
    risk: "Medium",
    reason: "Frequent intake of highly processed palm oil products is not ideal.",
    avoidFor: [],
    statusLabel: "Caution",
  },
  "citric acid": {
    risk: "Low",
    reason: "Common food acidulant that is generally safe at normal intake.",
    avoidFor: [],
    statusLabel: "Safe",
  },
  sucralose: {
    risk: "Medium",
    reason: "Artificial sweetener that should be consumed in moderation.",
    avoidFor: [],
    statusLabel: "Safe",
  },
};
