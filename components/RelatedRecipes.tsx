"use client";

import { useEffect, useState } from "react";
import { Recipe, RecipesResponse } from "@/types/recipe";
import { API_BASE_URL } from "@/services/recipeService";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeGridSkeleton } from "@/components/RecipeSkeleton";

interface RelatedRecipesProps {
  tag: string;
  currentRecipeId: number;
}

export function RelatedRecipes({ tag, currentRecipeId }: RelatedRecipesProps) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRelated() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `${API_BASE_URL}/tag/${encodeURIComponent(tag)}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error("Could not load related recipes");
        }

        const data: RecipesResponse = await res.json();
        const filtered = data.recipes
          .filter((item) => item.id !== currentRecipeId)
          .slice(0, 4);

        setRecipes(filtered);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        setError("Failed to load related recipes.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadRelated();

    return () => controller.abort();
  }, [tag, currentRecipeId]);

  if (loading) {
    return (
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-zinc-900 dark:text-zinc-100">
          More {tag} Recipes
        </h2>
        <RecipeGridSkeleton count={4} />
      </section>
    );
  }

  if (error || recipes.length === 0) {
    return null;
  }

  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-bold text-zinc-900 dark:text-zinc-100">
        More {tag} Recipes
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
}
