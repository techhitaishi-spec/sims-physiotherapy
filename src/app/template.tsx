import type { ReactNode } from "react";

/** Remounts on every navigation, which replays the page wipe. */
export default function Template({ children }: { children: ReactNode }) {
  return <><div className="sweep" aria-hidden="true" />{children}</>;
}
