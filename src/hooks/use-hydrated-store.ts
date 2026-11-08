"use client";

import { useEffect, useState } from "react";
import { useSrs } from "@/lib/store";

/**
 * Hook para rehidratar el store persistente DESPUÉS del montaje,
 * evitando así el hydration mismatch entre SSR y cliente.
 */
export function useHydratedStore() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Rehidrata el store de Zustand después del montaje
    useSrs.persist.rehydrate();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHydrated(true);
  }, []);

  return hydrated;
}
