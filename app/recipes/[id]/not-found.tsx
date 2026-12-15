import Link from "next/link";
import { SearchX } from "lucide-react";

export default function RecipeNotFound() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 px-6 py-20 text-center dark:border-zinc-700">
      <SearchX className="mb-4 h-12 w-12 text-orange-500" />
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        Recipe Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
        Sorry, we could not find the recipe you are looking for. It may have been
        removed or the link might be incorrect.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/recipes"
          className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
        >
          Browse Recipes
        </Link>
        <Link
          href="/search"
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Search Recipes
        </Link>
      </div>
    </div>
  );
}
