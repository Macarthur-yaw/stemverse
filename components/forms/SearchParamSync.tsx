"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

/**
 * Reads one URL search parameter and reports it, e.g. `?interest=weekend`.
 * Wrap in <Suspense> so the rest of the page can still be pre-rendered as static HTML.
 */
export function SearchParamSync({ param, onValue }: { param: string; onValue: (value: string) => void }) {
  const value = useSearchParams().get(param);
  useEffect(() => {
    if (value) onValue(value);
  }, [value, onValue]);
  return null;
}
