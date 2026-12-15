"use client";

import { useMemo, useState } from "react";
import { Filter, RotateCcw } from "lucide-react";
import { Recipe } from "@/types/recipe";
import { RecipeCard } from "@/components/RecipeCard";

interface RecipesListClientProps {
  recipes: Recipe[];
}

export function RecipesListClient({ recipes }: RecipesListClientProps) {
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  const cuisines = useMemo(() => {
    const unique = Array.from(new Set(recipes.map((r) => r.cuisine))).sort();
    return ["All", ...unique];
  }, [recipes]);

  const difficulties = useMemo(() => {
    const unique = Array.from(new Set(recipes.map((r) => r.difficulty))).sort();
    return ["All", ...unique];
  }, [recipes]);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesCuisine =
        selectedCuisine === "All" || recipe.cuisine === selectedCuisine;
      const matchesDifficulty =
        selectedDifficulty === "All" ||
        recipe.difficulty === selectedDifficulty;

      return matchesCuisine && matchesDifficulty;
    });
  }, [recipes, selectedCuisine, selectedDifficulty]);

  const hasActiveFilters =
    selectedCuisine !== "All" || selectedDifficulty !== "All";

  const resetFilters = () => {
    setSelectedCuisine("All");
    setSelectedDifficulty("All");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="cuisine-filter"
              className="flex items-center gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              <Filter className="h-3.5 w-3.5" />
              Cuisine
            </label>
            <select
              id="cuisine-filter"
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            >
              {cuisines.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="difficulty-filter"
              className="text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Difficulty
            </label>
            <select
              id="difficulty-filter"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            >
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Showing{" "}
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            {filteredRecipes.length}
          </span>{" "}
          of {recipes.length} recipes
        </p>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 py-14 text-center dark:border-zinc-700">
          <p className="text-base font-medium text-zinc-900 dark:text-zinc-100">
            No recipes match your selected filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
