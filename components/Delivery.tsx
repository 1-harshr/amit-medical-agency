"use client";

import { useEffect, useRef, useState } from "react";
import { PHONE, type Content } from "@/lib/content";

type Town = keyof Content["delivery"]["towns"];

// Positions come from each town's real latitude and longitude.
const TOWNS: Record<Town, { x: number; y: number; route?: string }> = {
  daltonganj: { x: 203, y: 348 },
  garhwa: { x: 60, y: 276, route: "M203 348Q120 330 60 276" },
  latehar: { x: 438, y: 528, route: "M203 348Q300 470 438 528" },
  chhatarpur: { x: 268, y: 150, route: "M203 348Q250 260 268 150" },
  hussainabad: { x: 164, y: 54, route: "M203 348Q250 260 268 150Q230 90 164 54" },
};
const IDS = Object.keys(TOWNS) as Town[];

export default function Delivery({ t }: { t: Content["delivery"] }) {
  const [town, setTown] = useState<Town>("garhwa");
  const move = useRef<SVGAnimateMotionElement>(null);
  const { route } = TOWNS[town];

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) move.current?.setAttribute("dur", "0.01s");
    move.current?.beginElement();
  }, [town]);

  return (
    <div className="wrap delivery-grid">
      <div className="delivery-tool">
        <h2>{t.h2}</h2>
        <p className="lead">{t.lead}</p>
        <fieldset>
          <legend>{t.pick}</legend>
          {IDS.map((id) => (
            <label key={id}><input type="radio" name="town" checked={id === town} onChange={() => setTown(id)} /><span>{t.towns[id]}</span></label>
          ))}
        </fieldset>
        <a className="btn sky" href="#slip" onClick={() => dispatchEvent(new CustomEvent("slip:town", { detail: t.towns[town] }))}>
          {t.order} {t.towns[town]}
        </a>
        <p>{t.ask} <a href={`tel:${PHONE.tel}`}>{PHONE.shown}</a></p>
      </div>
      <svg className="map" viewBox="0 0 580 590" role="img" aria-label={t.mapLabel}>
        {IDS.map((id) => TOWNS[id].route && <path key={id} className="road" d={TOWNS[id].route} />)}
        {route && <path key={town} className="road on" pathLength={1} d={route} />}
        {IDS.map((id) => {
          const { x, y } = TOWNS[id];
          const hub = id === "daltonganj";
          const label = id === "garhwa" ? { x: x - 14, y: y - 28 } : id === "latehar" ? { x: x - 46, y: y - 30 } : { x: x + (hub ? 38 : 28), y: y + 12 };
          return (
            <g key={id} className={`town ${hub ? "hub" : ""} ${id === town ? "on" : ""}`} onClick={() => setTown(id)}>
              <circle cx={x} cy={y} r={hub ? 24 : 14} />
              {hub && <path d={`M${x - 11} ${y}h22M${x} ${y - 11}v22`} />}
              <text {...label}>{t.towns[id]}</text>
            </g>
          );
        })}
        {route && (
          <g key={`van-${town}`} className="van">
            <g transform={TOWNS[town].x < TOWNS.daltonganj.x ? "scale(-1 1)" : undefined}><path d="M-26-13h31v24h-31zM8-6h11l8 9v8H8z" /></g>
            <circle cx="-15" cy="12" r="6" /><circle cx="15" cy="12" r="6" />
            <animateMotion ref={move} dur="1.6s" begin="indefinite" fill="freeze" path={route} calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1" keyPoints="0;0.6" />
          </g>
        )}
      </svg>
    </div>
  );
}
