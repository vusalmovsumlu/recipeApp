import { Suspense } from "react";
import { getRecipes } from "@/services/recipeService";
import { RecipesListClient } from "@/components/RecipesListClient";
import { RecipeGridSkeleton } from "@/components/RecipeSkeleton";

async function RecipesData() {
  const data = await getRecipes(50, 0);
  return <RecipesListClient recipes={data.recipes} />;
}

export default function RecipesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          All Recipes
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Browse server-fetched recipes and filter by cuisine or difficulty.
        </p>
      </div>

      <Suspense fallback={<RecipeGridSkeleton count={8} />}>
        <RecipesData />
      </Suspense>
    </div>
  );
}
