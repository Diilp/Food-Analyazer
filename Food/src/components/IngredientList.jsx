const rowStyles = {
  warning:
    "bg-gradient-to-r from-[#4f4b25] to-[#3f3c1f] text-[#f0c52d]",
  safe:
    "bg-gradient-to-r from-[#154f45] to-[#1e5448] text-[#42dd88]",
};

const previewRows = [
  { name: "Monosodium Glutamate", label: "E621", tone: "warning" },
  { name: "Citric Acid", label: "Safe", tone: "safe" },
  { name: "Sucralose", label: "Safe", tone: "warning" },
  { name: "Salt", label: "Safe", tone: "safe" },
];

export default function IngredientList({ ingredients = [] }) {
  const rows =
    ingredients.length > 0
      ? ingredients.map((item) => ({
          name: item.name,
          label:
            item.statusLabel ||
            (item.risk === "High"
              ? "Avoid"
              : item.risk === "Medium"
                ? "Caution"
                : "Safe"),
          tone: item.risk === "Low" ? "safe" : "warning",
        }))
      : previewRows;

  return (
    <div className="bg-[#182842] rounded-3xl p-6 md:p-8 text-white shadow-[0_16px_28px_rgba(0,0,0,0.28)]">
      <h2 className="text-lg leading-none font-semibold text-white mb-6">
        Ingredients
      </h2>

      <ul className="space-y-4">
        {rows.map((item, index) => (
          <li
            key={`${item.name}-${index}`}
            className={`rounded-xl px-5 md:px-6 py-5 md:py-6 ${rowStyles[item.tone] || rowStyles.safe}`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-base leading-none">{item.name}</span>
              <span className="text-base leading-none">{item.label}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
