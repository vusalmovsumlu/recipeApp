"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Search,
  SearchX,
} from "lucide-react";
import { RecipesResponse } from "@/types/recipe";
import { fetcher } from "@/lib/fetcher";
import { getSearchRecipesUrl } from "@/services/recipeService";
import { useDebounce } from "@/hooks/useDebounce";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeGridSkeleton } from "@/components/RecipeSkeleton";

const PAGE_SIZE = 8;

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);

  const debouncedQuery = useDebounce(query, 500);
  const skip = (page - 1) * PAGE_SIZE;

  const url = getSearchRecipesUrl(debouncedQuery, PAGE_SIZE, skip);

  const { data, error, isLoading, isValidating, mutate } =
    useSWR<RecipesResponse>(url, fetcher, {
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      keepPreviousData: true,
    });

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            Live Recipe Search
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Powered by SWR with 500ms debounce, pagination, and automatic
            revalidation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => mutate()}
          disabled={isValidating}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <RefreshCw
            className={`h-4 w-4 ${isValidating ? "animate-spin" : ""}`}
          />
          {isValidating ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Search recipes by name, ingredient, or tag (e.g. pizza, pasta, chicken)..."
          className="w-full rounded-xl border border-zinc-300 bg-white py-3 pl-11 pr-4 text-sm text-zinc-900 placeholder-zinc-400 focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      {error && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/40">
          <AlertCircle className="h-8 w-8 text-rose-500" />
          <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
            Failed to load recipes. Please try again.
          </p>
          <button
            type="button"
            onClick={() => mutate()}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
          >
            Retry
          </button>
        </div>
      )}

      {isLoading && <RecipeGridSkeleton count={PAGE_SIZE} />}

      {!isLoading && !error && data && data.recipes.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
          <SearchX className="mb-3 h-10 w-10 text-zinc-400" />
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            No recipes found
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            No results for &quot;{debouncedQuery}&quot;. Try another keyword.
          </p>
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              className="mt-4 rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
            >
              Clear Search
            </button>
          )}
        </div>
      )}

      {!isLoading && !error && data && data.recipes.length > 0 && (
        <>
          <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
            <span>
              Found{" "}
              <strong className="text-zinc-900 dark:text-zinc-100">
                {data.total}
              </strong>{" "}
              recipes
              {debouncedQuery ? ` for "${debouncedQuery}"` : ""}
            </span>
            <span>
              Page {page} of {totalPages}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-3.5 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {page} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-3.5 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<RecipeGridSkeleton count={8} />}>
      <SearchContent />
    </Suspense>
  );
}
