import { useCallback, useState } from "react";
import { DAILY_COUNT, NEW_YEAR_WORDS } from "../data/newYear";
import { dailyKey } from "./study";

const KEY = "k-talim:newyear";

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    return { learned: saved?.learned || {}, batches: saved?.batches || {} };
  } catch {
    return { learned: {}, batches: {} };
  }
}

function write(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
  }
}

export function newYearSummary(state, today = dailyKey()) {
  const learnedIds = Object.keys(state.learned);
  const total = NEW_YEAR_WORDS.length;
  const learnedToday = learnedIds.filter((id) => state.learned[id] === today).length;
  const batch = state.batches[today] || NEW_YEAR_WORDS.filter((word) => !state.learned[word.id]).slice(0, DAILY_COUNT).map((word) => word.id);
  const pending = batch.filter((id) => !state.learned[id]);
  return {
    total,
    learnedIds,
    learned: learnedIds.length,
    learnedToday,
    batch,
    pending,
    dayDone: pending.length === 0,
    complete: learnedIds.length >= total,
  };
}

export function useNewYear() {
  const [state, setState] = useState(read);
  const today = dailyKey();
  const summary = newYearSummary(state, today);

  const startDay = useCallback(() => {
    setState((current) => {
      if (current.batches[today]) return current;
      const next = { ...current, batches: { ...current.batches, [today]: newYearSummary(current, today).batch } };
      write(next);
      return next;
    });
  }, [today]);

  const markLearned = useCallback(
    (id) => {
      setState((current) => {
        if (current.learned[id]) return current;
        const next = { ...current, learned: { ...current.learned, [id]: today } };
        write(next);
        return next;
      });
    },
    [today],
  );

  return { ...summary, startDay, markLearned };
}

export function daysToNewYear(now = new Date()) {
  if (now.getMonth() === 0 && now.getDate() === 1) return 0;
  const target = new Date(now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1, 0, 1);
  return Math.ceil((target.getTime() - now.getTime()) / 86400000);
}
