import { useLocation } from "react-router-dom";

export const RU_PREFIX = /^\/ru(?=\/|$)/;

// Links inside a /ru/ page stay in the Russian section.
export default function useLocalePath() {
  const ru = RU_PREFIX.test(useLocation().pathname);
  return (path) => (ru ? `/ru${path}` : path);
}
