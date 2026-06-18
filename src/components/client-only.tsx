import { useEffect, useState, type ReactNode } from "react";

/**
 * Renders children only after client mount. Use to gate heavy/WebGL components
 * that don't tolerate SSR or hydration mismatch.
 */
export function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <>{fallback}</>;
  return <>{children}</>;
}
