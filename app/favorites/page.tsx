"use client";

import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";
import { RecipeCard } from "@/components/RecipeCard";

export default function FavoritesPage() {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            Favorite Recipes
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Your saved recipes are stored locally in your browser.
          </p>
        </div>

        {favorites.length > 0 && (
          <button
            type="button"
            onClick={clearFavorites}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-medium text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-400"
          >
            <Trash2 className="h-4 w-4" />
            Clear All
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 px-6 py-20 text-center dark:border-zinc-700">
          <Heart className="mb-3 h-10 w-10 text-rose-400" />
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            No favorites yet
          </h2>
          <p className="mt-1 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
            Click the heart icon on any recipe to save it here for quick access.
          </p>
          <Link
            href="/recipes"
            className="mt-5 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-orange-700"
          >
            Explore Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
