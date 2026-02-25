import Navbar from "../components/Navbar";
import HealthScore from "../components/HealthScore";
import IngredientList from "../components/IngredientList";
import UploadBox from "../components/UploadBox";

export default function Dashboard({
  ingredients,
  parsed,
  onIngredientsChange,
  onAnalyze,
}) {
  return (
    <div className="space-y-6">
      <Navbar />

      <div className="max-w-[1360px] mx-auto px-4 md:px-6 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-[2.1fr_1fr] gap-6 items-start">
          <div className="space-y-6">
            <HealthScore ingredients={parsed} />
            <IngredientList ingredients={parsed} />
          </div>

          <div className="lg:pt-0">
            <UploadBox
              value={ingredients}
              onChange={onIngredientsChange}
              onAnalyze={onAnalyze}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
