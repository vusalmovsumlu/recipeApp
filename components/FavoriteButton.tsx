"use client";

import { Heart } from "lucide-react";
import { Recipe } from "@/types/recipe";
import { useFavorites } from "@/hooks/useFavorites";

interface FavoriteButtonProps {
  recipe: Recipe;
  showLabel?: boolean;
}

export function FavoriteButton({
  recipe,
  showLabel = false,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(recipe.id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(recipe)}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-400"
          : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
      }`}
    >
      <Heart className={`h-4 w-4 ${active ? "fill-current" : ""}`} />
      {showLabel && <span>{active ? "Saved" : "Save"}</span>}
    </button>
  );
}
