"use client";

import { useRef } from "react";
import { BRANDS, brandLogo, waLink, type Content, type Lang } from "@/lib/content";

export default function Companies({ t, lang }: { t: Content["companies"]; lang: Lang }) {
  const strip = useRef<HTMLDivElement>(null);
  const logos = (copy: boolean) => (
    <ul aria-hidden={copy || undefined}>
      {BRANDS.map((b) => {
        const name = lang === "hi" ? b.hi : b.name;
        const leaf = b.id === "himalaya"; // its logo carries no name
        return (
          <li key={b.id}>
            <a href={waLink(`${t.askMsg} ${b.name}`)} target="_blank" rel="noopener" tabIndex={copy ? -1 : undefined}>
              <img src={brandLogo(b.id)} alt={leaf ? "" : name} width={b.w} height={b.h} />
              {leaf && <span>{name}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
  return (
    <>
      <div
        className="marquee" ref={strip}
        // Keyboard focus stops the strip (in CSS); then bring the focused logo into view.
        onFocus={(e) => e.target.matches(":focus-visible") && e.target.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" })}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) strip.current!.scrollLeft = 0; }}
      >
        {logos(false)}
        {logos(true)}
      </div>
      <div className="wrap more">
        <p>{t.more} <a href={waLink()} target="_blank" rel="noopener">{t.ask}</a></p>
      </div>
    </>
  );
}
