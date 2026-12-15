import Image from "next/image";
import Link from "next/link";
import { Recipe } from "@/types/recipe";
import { FavoriteButton } from "@/components/FavoriteButton";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative h-44 w-full bg-zinc-100 dark:bg-zinc-800">
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {recipe.cuisine} · {recipe.difficulty}
        </p>

        <h3 className="mt-1 mb-2 line-clamp-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">
          {recipe.name}
        </h3>

        <div className="mb-4 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          <p>Prep: {recipe.prepTimeMinutes} min</p>
          <p>Calories: {recipe.caloriesPerServing} kcal</p>
          <p>Rating: {recipe.rating.toFixed(1)} / 5</p>
        </div>

        <div className="mt-auto flex items-center gap-2">
          <Link
            href={`/recipes/${recipe.id}`}
            className="flex-1 rounded bg-orange-600 px-3 py-2 text-center text-sm font-medium text-white hover:bg-orange-700"
          >
            View Details
          </Link>
          <FavoriteButton recipe={recipe} />
        </div>
      </div>
    </article>
  );
}
