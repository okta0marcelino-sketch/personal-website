"use client";

import { useSyncExternalStore } from "react";

// Shared flag so other components can wait for the preloader to finish.
let done = false;
const listeners = new Set<() => void>();

export function markPreloaderDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePreloaderDone() {
  return useSyncExternalStore(subscribe, () => done, () => false);
}
