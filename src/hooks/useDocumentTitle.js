import { useEffect } from "react";
import { setPageTitle } from "../lib/pageTitle";

export function useDocumentTitle(title) {
  useEffect(() => {
    if (title) setPageTitle(`${title} — K-TALIM`);
  }, [title]);
}
