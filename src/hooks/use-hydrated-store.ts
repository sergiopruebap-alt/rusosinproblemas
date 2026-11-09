"use client";

import { useEffect, useState } from "react";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";

/**
 * Hook para rehidratar los stores persistententes DESPUÉS del montaje,
 * evitando así el hydration mismatch entre SSR y cliente.
 */
export function useHydratedStore() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Rehidrata los stores de Zustand después del montaje
    useSrs.persist.rehydrate();
    useLang.persist.rehydrate();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHydrated(true);
  }, []);

  return hydrated;
}
