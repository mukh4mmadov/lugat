import { useSyncExternalStore } from "react";

const KEY = "k-talim:season";
const NEW_YEAR = "newyear";
const listeners = new Set();
let active = false;
let ready = false;

function cached() {
  try {
    return localStorage.getItem(KEY) === NEW_YEAR;
  } catch {
    return false;
  }
}

export function setSeason(next) {
  const on = Boolean(next);
  try {
    if (on) localStorage.setItem(KEY, NEW_YEAR);
    else localStorage.removeItem(KEY);
  } catch {
  }
  if (typeof document !== "undefined") {
    if (on) document.documentElement.dataset.season = NEW_YEAR;
    else delete document.documentElement.dataset.season;
    syncIcons(on);
  }
  if (on === active) return;
  active = on;
  listeners.forEach((listener) => listener());
}

function syncIcons(on) {
  document.querySelectorAll('link[rel="icon"]').forEach((link) => {
    if (!link.dataset.base) link.dataset.base = link.getAttribute("href") || "";
    link.setAttribute("href", on ? "/icons/newyear-favicon.png" : link.dataset.base);
  });
}

active = cached();
if (typeof document !== "undefined" && active) {
  document.documentElement.dataset.season = NEW_YEAR;
  syncIcons(true);
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useSeason = () => useSyncExternalStore(subscribe, () => active, () => false);

export const useSeasonReady = () => useSyncExternalStore(subscribe, () => ready, () => false);

export const seasonActive = () => active;

export async function loadSeason(supabase) {
  try {
    const { data, error } = await supabase.rpc("get_season");
    if (!error && typeof data?.newyear === "boolean") setSeason(data.newyear);
  } catch {
  } finally {
    if (!ready) {
      ready = true;
      listeners.forEach((listener) => listener());
    }
  }
}

export function watchSeason(supabase) {
  const refresh = () => {
    if (document.visibilityState === "visible") loadSeason(supabase);
  };
  document.addEventListener("visibilitychange", refresh);
  loadSeason(supabase);
  return () => document.removeEventListener("visibilitychange", refresh);
}
