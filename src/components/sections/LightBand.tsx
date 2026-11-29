import type { ReactNode } from "react";

/** A rounded light slab that breaks up the dark page. */
export function LightBand({ children }: { children: ReactNode }) {
  return <div className="mx-2 rounded-[2.5rem] bg-snow sm:mx-4">{children}</div>;
}
