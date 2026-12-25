"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PHONE, type Content } from "@/lib/content";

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

/** The shop's own shutter: up during opening hours, down when closed. */
export default function Storefront({ t }: { t: Content["contact"] }) {
  const [state, setState] = useState<State | null>(null);
  useEffect(() => {
    const check = () => setState(shopState());
    check();
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="shop">
      <div className="sign">
        <strong lang="hi">अमित मेडिकल एजेंसी</strong>
        <span lang="en">Amit Medical Agency</span>
        <p>{t.trade} · {t.since} · {PHONE.shown}</p>
      </div>
      <div className="front">
        <Image src="/photos/racks.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
        <div className={`shutter ${state && !state.open ? "down" : ""}`} />
        {state && (
          <p className={`plate ${state.open ? "is-open" : ""}`} role="status">
            <strong>{state.open ? t.open : t.closed}</strong>
            {!state.open && <span>{t.opens[state.next]}</span>}
          </p>
        )}
      </div>
    </div>
  );
}
