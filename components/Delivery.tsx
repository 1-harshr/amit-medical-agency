"use client";

import { useState } from "react";
import { PHONE, waLink, type Content } from "@/lib/content";

type Town = keyof Content["delivery"]["towns"];

// Longitude and latitude of each town, so the map keeps their true positions.
const PLACES: Record<Town, [number, number]> = {
  daltonganj: [84.07, 24.04], garhwa: [83.81, 24.16], latehar: [84.5, 23.74], hussainabad: [84.0, 24.53], chhatarpur: [84.19, 24.37],
};
const at = (id: Town) => {
  const [lon, lat] = PLACES[id];
  return { x: 130 + (lon - 83.81) * 640, y: 90 + (24.53 - lat) * 700 }; // a degree of longitude is about 0.91 of one of latitude here
};
const HOME = at("daltonganj");
const route = (id: Town) => {
  const to = at(id);
  const bend = id === "garhwa" || id === "chhatarpur" ? 26 : -26;
  const len = Math.hypot(to.x - HOME.x, to.y - HOME.y) || 1;
  const mx = (HOME.x + to.x) / 2 - ((to.y - HOME.y) / len) * bend;
  const my = (HOME.y + to.y) / 2 + ((to.x - HOME.x) / len) * bend;
  return `M${HOME.x} ${HOME.y} Q${mx.toFixed(1)} ${my.toFixed(1)} ${to.x} ${to.y}`;
};

export default function Delivery({ t }: { t: Content["delivery"] }) {
  const [town, setTown] = useState<Town>("garhwa");
  const ids = Object.keys(t.towns) as Town[];
  return (
    <>
      <div className="delivery-tool">
        <h2>{t.h2}</h2>
        <p className="lead">{t.lead}</p>
        <fieldset>
          <legend>{t.pick}</legend>
          {ids.map((id) => (
            <label key={id}><input type="radio" name="delivery-town" checked={id === town} onChange={() => setTown(id)} /><span>{t.towns[id]}</span></label>
          ))}
        </fieldset>
        <a className="btn solid" href={waLink(`${t.orderMsg} ${t.towns[town]}`)} target="_blank" rel="noopener">
          {t.order} {t.towns[town]}
        </a>
        <p>{t.ask} <a className="tap" href={`tel:${PHONE.tel}`}>{PHONE.shown}</a></p>
      </div>
      <svg className="map" viewBox="0 0 680 750" aria-hidden="true">
        {ids.filter((id) => id !== "daltonganj").map((id) => <path key={id} d={route(id)} data-on={id === town || undefined} />)}
        {ids.map((id) => {
          const { x, y } = at(id);
          const home = id === "daltonganj";
          return (
            <g key={id} data-on={id === town || undefined} data-home={home || undefined} transform={`translate(${x} ${y})`} onClick={() => setTown(id)}>
              <circle r="46" className="reach" />
              <circle r={home ? 24 : 16} />
              <text x={home ? -96 : 0} y={home ? 70 : id === "latehar" ? 60 : -32} textAnchor="middle">{t.towns[id]}</text>
            </g>
          );
        })}
        {town !== "daltonganj" && (
          <g className="courier" key={town} style={{ offsetPath: `path("${route(town)}")` }}>
            <rect x="-27" y="-12" width="54" height="24" rx="12" />
            <path d="M0 -12h15a12 12 0 0 1 0 24H0z" />
          </g>
        )}
      </svg>
    </>
  );
}
