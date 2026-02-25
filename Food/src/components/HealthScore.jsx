import AnimatedScore from "./AnimatedScore";

export default function HealthScore({ ingredients = [] }) {
  const highRisk = ingredients.filter((item) => item.risk === "High").length;
  const mediumRisk = ingredients.filter((item) => item.risk === "Medium").length;
  const rawScore = 100 - highRisk * 25 - mediumRisk * 7.5;
  const score = Math.max(0, Math.min(100, rawScore));
  const roundedScore = Math.round(score);
  const grade = roundedScore >= 80 ? "GOOD CHOICE" : roundedScore >= 60 ? "FAIR CHOICE" : "POOR CHOICE";

  return (
    <div className="bg-[#182842] rounded-3xl p-6 md:p-8 text-white shadow-[0_16px_28px_rgba(0,0,0,0.28)]">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <AnimatedScore score={roundedScore} />

        <div className="flex-1">
          <p className="text-lg text-[#b2bfd3] leading-tight">
            Your Ingredient Report
          </p>
          <p className="text-lg leading-none font-semibold text-[#36d77a] mt-3">
            {grade}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-7 text-base leading-none">
        <div className="h-14 rounded-xl bg-[#145247] text-[#eaf8f0] flex items-center justify-center">
          <span>Children Safe</span>
        </div>
        <div className="h-14 rounded-xl bg-[#4b4a28] text-[#f1edd2] flex items-center justify-center">
          <span>Pregnant Safe</span>
        </div>
        <div className="h-14 rounded-xl bg-[#145247] text-[#eaf8f0] flex items-center justify-center">
          <span>Elderly Safe</span>
        </div>
      </div>
    </div>
  );
}
