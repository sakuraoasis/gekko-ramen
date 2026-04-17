"use client";

import { usePathname } from "next/navigation";

/**
 * PageTransition — wraps page content with a subtle fade-up on every route change.
 * Uses key={pathname} to force a remount when the route changes, re-triggering the animation.
 * Keep the duration short (≤200ms) — this is hospitality, not a loading screen.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="animate-page-fade">
      {children}
    </div>
  );
}
