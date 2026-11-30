"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Like useState, but the value is persisted in localStorage.
 *
 * - Starts with `initialValue` on both server and first client render so
 *   hydration matches, then loads the stored value in an effect.
 * - Returns [value, setValue, hydrated]. `hydrated` is true once the stored
 *   value has been read, which is useful to avoid a flash of default content.
 * - Stays in sync across browser tabs through the `storage` event.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [hydrated, setHydrated] = useState(false);

  // Read once on mount (and whenever the key changes)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw));
    } catch {
      // Corrupted JSON or storage blocked: keep the initial value
    }
    setHydrated(true);
  }, [key]);

  // Write after hydration so we never overwrite stored data with the default
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable: the value still works in memory
    }
  }, [key, value, hydrated]);

  // Sync across tabs
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== key || event.newValue === null) return;
      try {
        setValue(JSON.parse(event.newValue));
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  const set = useCallback((next) => setValue(next), []);

  return [value, set, hydrated];
}
