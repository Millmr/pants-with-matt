import { useSyncExternalStore } from "react";

/** How many pairs you've folded, kept in this browser only. */
export interface FoldLog {
  total: number;
  byMethod: Record<string, number>;
}

const KEY = "pantsWithMatt.foldLog";
const EMPTY: FoldLog = { total: 0, byMethod: {} };
const listeners = new Set<() => void>();

function read(): FoldLog {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<FoldLog>;
    return {
      total: typeof parsed.total === "number" ? parsed.total : 0,
      byMethod: parsed.byMethod && typeof parsed.byMethod === "object" ? parsed.byMethod : {},
    };
  } catch {
    return EMPTY;
  }
}

let current: FoldLog | null = null;

function snapshot(): FoldLog {
  if (current === null) current = read();
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      current = read();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function recordFold(methodId: string): FoldLog {
  const prev = snapshot();
  const next: FoldLog = {
    total: prev.total + 1,
    byMethod: { ...prev.byMethod, [methodId]: (prev.byMethod[methodId] ?? 0) + 1 },
  };
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode or storage full: the count still works until the tab closes.
  }
  listeners.forEach((l) => l());
  return next;
}

export function useFoldLog(): FoldLog {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}
