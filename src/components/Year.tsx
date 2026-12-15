"use client";

import { useSyncExternalStore } from "react";

const BUILD_YEAR = new Date().getFullYear();
const subscribe = () => () => {};

/**
 * Tahun copyright otomatis. HTML statis berisi tahun saat build; di browser
 * diganti tahun berjalan → tetap benar walau situs tidak di-build ulang.
 */
export function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  return <span>{year}</span>;
}
