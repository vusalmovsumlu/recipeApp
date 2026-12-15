import { Suspense } from "react";
import Link from "next/link";
import {
  getFeaturedRecipes,
  getPopularRecipes,
} from "@/services/recipeService";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeGridSkeleton } from "@/components/RecipeSkeleton";

async function HomeContent() {
  const [featuredData, popularData] = await Promise.all([
    getFeaturedRecipes(),
    getPopularRecipes(),
  ]);

  return (
    <div className="space-y-10">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Featured Recipes
          </h2>
          <Link
            href="/recipes"
            className="text-sm font-medium text-orange-600 hover:underline dark:text-orange-400"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredData.recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Popular Recipes
          </h2>
          <Link
            href="/recipes"
            className="text-sm font-medium text-orange-600 hover:underline dark:text-orange-400"
          >
            Explore more
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularData.recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-lg border border-zinc-200 bg-zinc-50 px-6 py-10 dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Welcome to RecipeHub
        </h1>
        <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
          Browse recipes from around the world, search by name, and save your
          favorites.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/recipes"
            className="rounded bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
          >
            Browse Recipes
          </Link>
          <Link
            href="/search"
            className="rounded border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
          >
            Live Search
          </Link>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="space-y-10">
            <RecipeGridSkeleton count={4} />
            <RecipeGridSkeleton count={4} />
          </div>
        }
      >
        <HomeContent />
      </Suspense>
    </div>
  );
}
