"use client";

import { useState } from "react";
import { PHONE, type Content } from "@/lib/content";

type Town = keyof Content["delivery"]["towns"];

export default function Delivery({ t }: { t: Content["delivery"] }) {
  const [town, setTown] = useState<Town>("daltonganj");
  return (
    <div className="delivery-tool">
      <h2>{t.h2}</h2>
      <p className="lead">{t.lead}</p>
      <fieldset>
        <legend>{t.pick}</legend>
        {(Object.keys(t.towns) as Town[]).map((id) => (
          <label key={id}><input type="radio" name="delivery-town" checked={id === town} onChange={() => setTown(id)} /><span>{t.towns[id]}</span></label>
        ))}
      </fieldset>
      <a className="btn solid" href="#slip" onClick={(e) => { e.preventDefault(); dispatchEvent(new CustomEvent("slip:town", { detail: t.towns[town] })); }}>
        {t.order} {t.towns[town]}
      </a>
      <p>{t.ask} <a className="tap" href={`tel:${PHONE.tel}`}>{PHONE.shown}</a></p>
    </div>
  );
}
