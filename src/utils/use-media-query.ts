import { useSyncExternalStore } from "react";

/**
 * Retorna se a media query atual casa com a viewport.
 * Reage a mudanças de tamanho (rotação, resize) sem useEffect.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
