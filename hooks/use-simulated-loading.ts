"use client";

import { useEffect, useState } from "react";

/** Mimics a network fetch so skeleton loaders have something to show for MVP demo purposes. */
export function useSimulatedLoading(durationMs = 500) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), durationMs);
    return () => clearTimeout(timer);
  }, [durationMs]);

  return isLoading;
}
