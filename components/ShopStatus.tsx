"use client";

import { useEffect, useState } from "react";
import type { Content } from "@/lib/content";

type State = { open: boolean; next: "today" | "tomorrow" | "monday" };

/** Shop time (IST), whatever the visitor's own clock says. Open Monday to Saturday, 10 to 20. */
function shopState(now = Date.now()): State {
  const ist = new Date(now + 5.5 * 3600e3);
  const day = ist.getUTCDay();
  const hour = ist.getUTCHours();
  const open = day !== 0 && hour >= 10 && hour < 20;
  const next = day !== 0 && hour < 10 ? "today" : day === 6 ? "monday" : "tomorrow";
  return { open, next };
}

export default function ShopStatus({ t }: { t: Content["contact"] }) {
  const [state, setState] = useState<State | null>(null);
  useEffect(() => {
    const check = () => setState(shopState());
    check();
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, []);
  return (
    <p className={`status ${state?.open ? "is-open" : ""}`} role="status">
      {state && <><strong>{state.open ? t.open : t.closed}</strong>{!state.open && <span>{t.opens[state.next]}</span>}</>}
    </p>
  );
}
