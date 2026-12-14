"use client";

import { useEffect, useSyncExternalStore } from "react";
import { SEARCH_INDEX_URL, type SearchIndex } from "./types";

interface IndexState {
  index: SearchIndex | null;
  error: boolean;
}

const initialState: IndexState = { index: null, error: false };
let state = initialState;
let loading = false;
const listeners = new Set<() => void>();

/** Random per page load, so the curated view rotates its representative projects. */
export const searchRotationSeed = Math.random();

function emit(next: IndexState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function load() {
  if (loading || state.index) return;
  loading = true;
  fetch(SEARCH_INDEX_URL)
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<SearchIndex>;
    })
    .then((index) => emit({ index, error: false }))
    .catch(() => emit({ index: null, error: true }))
    .finally(() => {
      loading = false;
    });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Loads /search-index.json once, the first time a search UI is `enabled`
 * (e.g. opened), and shares it between search UIs.
 */
export function useSearchIndex(enabled = true): IndexState {
  useEffect(() => {
    if (enabled) load();
  }, [enabled]);
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initialState,
  );
}
