import { useState } from "react";
import { ingredientDB } from "./data/ingredientaDB";
import Dashboard from "./pages/Dashboard";

const DEFAULT_INGREDIENTS =
  "Monosodium Glutamate, Citric Acid, Sucralose, Salt";

function parseIngredientsText(rawText) {
  const list = rawText
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  return list.map((item) => ({
    name: item
      .split(" ")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" "),
    ...(ingredientDB[item] || {
      risk: "Low",
      reason: "No known risk",
      avoidFor: [],
      statusLabel: "Safe",
    }),
  }));
}

function App() {
  const [ingredients, setIngredients] = useState(DEFAULT_INGREDIENTS);
  const [parsed, setParsed] = useState(() =>
    parseIngredientsText(DEFAULT_INGREDIENTS)
  );

  function analyzeIngredients() {
    setParsed(parseIngredientsText(ingredients));
  }

  return (
    <div className="min-h-screen bg-[#071431] text-white">
      <Dashboard
        ingredients={ingredients}
        parsed={parsed}
        onIngredientsChange={setIngredients}
        onAnalyze={analyzeIngredients}
      />
    </div>
  );
}

export default App;
