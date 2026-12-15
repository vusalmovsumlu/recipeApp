import { Recipe, RecipesResponse } from "@/types/recipe";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://dummyjson.com/recipes";

export async function getRecipes(
  limit = 30,
  skip = 0
): Promise<RecipesResponse> {
  const res = await fetch(`${API_BASE_URL}?limit=${limit}&skip=${skip}`);

  if (!res.ok) {
    throw new Error("Failed to fetch recipes");
  }

  return res.json();
}

export async function getFeaturedRecipes(): Promise<RecipesResponse> {
  const res = await fetch(`${API_BASE_URL}?limit=4&skip=0`);

  if (!res.ok) {
    throw new Error("Failed to fetch featured recipes");
  }

  return res.json();
}

export async function getPopularRecipes(): Promise<RecipesResponse> {
  const res = await fetch(
    `${API_BASE_URL}?limit=4&sortBy=rating&order=desc`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch popular recipes");
  }

  return res.json();
}

export async function getRecipeById(id: string): Promise<Recipe | null> {
  const res = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to fetch recipe details");
  }

  return res.json();
}

export function getSearchRecipesUrl(
  query: string,
  limit: number,
  skip: number
): string {
  const trimmed = query.trim();

  if (!trimmed) {
    return `${API_BASE_URL}?limit=${limit}&skip=${skip}`;
  }

  return `${API_BASE_URL}/search?q=${encodeURIComponent(trimmed)}&limit=${limit}&skip=${skip}`;
}
