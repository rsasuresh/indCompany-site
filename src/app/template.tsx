import { ViewTransition } from "react";

/**
 * Re-mounts on every navigation. React's <ViewTransition> hands the swap to the
 * browser's View Transitions API, so pages crossfade natively (timing in globals.css).
 * Browsers without support simply switch pages instantly.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <ViewTransition>{children}</ViewTransition>;
}
