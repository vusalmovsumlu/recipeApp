import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipeById } from "@/services/recipeService";
import { FavoriteButton } from "@/components/FavoriteButton";
import { RelatedRecipes } from "@/components/RelatedRecipes";

async function RecipeDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/recipes"
        className="mb-5 inline-block text-sm text-zinc-600 hover:underline dark:text-zinc-400"
      >
        ← Back to Recipes
      </Link>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="relative h-72 w-full overflow-hidden rounded-lg bg-zinc-100 sm:h-80 dark:bg-zinc-800">
          <Image
            src={recipe.image}
            alt={recipe.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="space-y-4">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {recipe.cuisine} · {recipe.difficulty}
          </p>

          <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-zinc-100">
            {recipe.name}
          </h1>

          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Rating: <strong>{recipe.rating.toFixed(1)}</strong> (
            {recipe.reviewCount} reviews)
          </p>

          <div className="grid grid-cols-2 gap-3 border-y border-zinc-200 py-4 text-sm dark:border-zinc-800">
            <p>
              <span className="text-zinc-500 dark:text-zinc-400">Prep:</span>{" "}
              <strong>{recipe.prepTimeMinutes} min</strong>
            </p>
            <p>
              <span className="text-zinc-500 dark:text-zinc-400">Cook:</span>{" "}
              <strong>{recipe.cookTimeMinutes} min</strong>
            </p>
            <p>
              <span className="text-zinc-500 dark:text-zinc-400">
                Servings:
              </span>{" "}
              <strong>{recipe.servings}</strong>
            </p>
            <p>
              <span className="text-zinc-500 dark:text-zinc-400">
                Calories:
              </span>{" "}
              <strong>{recipe.caloriesPerServing} kcal</strong>
            </p>
          </div>

          <FavoriteButton recipe={recipe} showLabel />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
        <section className="rounded-lg border border-zinc-200 p-5 md:col-span-1 dark:border-zinc-800">
          <h2 className="mb-3 text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Ingredients
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            {recipe.ingredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-zinc-200 p-5 md:col-span-2 dark:border-zinc-800">
          <h2 className="mb-3 text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Cooking Instructions
          </h2>
          <ol className="list-decimal space-y-3 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            {recipe.instructions.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </section>
      </div>

      {recipe.tags[0] && (
        <RelatedRecipes tag={recipe.tags[0]} currentRecipeId={recipe.id} />
      )}
    </div>
  );
}

export default function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-6 w-32 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-72 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        </div>
      }
    >
      <RecipeDetailContent params={params} />
    </Suspense>
  );
}
