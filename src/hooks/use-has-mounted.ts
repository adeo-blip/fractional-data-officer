"use client";

import { useSyncExternalStore } from "react";

/**
 * Returns `true` only after the component has mounted on the client.
 * Uses `useSyncExternalStore` to avoid the `setState-in-effect` lint rule
 * while preventing hydration mismatches.
 */
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}
