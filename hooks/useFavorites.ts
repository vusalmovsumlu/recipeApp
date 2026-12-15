"use client";

import { useSyncExternalStore } from "react";
import { Recipe } from "@/types/recipe";

const STORAGE_KEY = "recipehub_favorites";
const EVENT_NAME = "favorites-updated";
const EMPTY: Recipe[] = [];

let lastRaw: string | null = null;
let lastParsed: Recipe[] = EMPTY;

function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Recipe[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === lastRaw) return lastParsed;
  lastRaw = raw;
  lastParsed = raw ? (JSON.parse(raw) as Recipe[]) : EMPTY;
  return lastParsed;
}

function save(recipes: Recipe[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  const isFavorite = (id: number) => favorites.some((item) => item.id === id);

  const toggleFavorite = (recipe: Recipe) => {
    const next = isFavorite(recipe.id)
      ? favorites.filter((item) => item.id !== recipe.id)
      : [recipe, ...favorites];
    save(next);
  };

  const clearFavorites = () => save([]);

  return { favorites, isFavorite, toggleFavorite, clearFavorites };
}
