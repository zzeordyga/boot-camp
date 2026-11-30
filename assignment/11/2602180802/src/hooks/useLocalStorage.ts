"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

/**
 * Seperti useState, tetapi nilainya dipersist ke localStorage.
 * Nilai dibaca di useEffect (bukan saat render pertama) supaya HTML dari
 * server dan render pertama di client sama -> tidak ada hydration mismatch.
 * `hydrated` = true setelah nilai dari localStorage selesai dibaca.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): readonly [T, Dispatch<SetStateAction<T>>, boolean] {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  // 1) baca sekali saat mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch (error) {
      console.warn(`useLocalStorage: gagal membaca "${key}"`, error);
    }
    setHydrated(true);
  }, [key]);

  // 2) tulis setiap kali value berubah (setelah proses baca selesai)
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`useLocalStorage: gagal menulis "${key}"`, error);
    }
  }, [key, value, hydrated]);

  // 3) sinkron antar tab
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key || event.newValue === null) return;
      try {
        setValue(JSON.parse(event.newValue) as T);
      } catch {
        /* abaikan JSON tidak valid */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  return [value, setValue, hydrated] as const;
}
