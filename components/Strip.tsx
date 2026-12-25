"use client";

import { useEffect, useRef, useState } from "react";
import { BRANDS, brandLogo, PHONE, waLink, type Content, type Lang } from "@/lib/content";
import type { createStrip } from "@/lib/strip-scene";

type Scene = ReturnType<typeof createStrip>;

/** The hero: pinned while the strip turns over, then it lets its capsules go. */
export default function Strip({ t, lang, children }: { t: Content; lang: Lang; children: React.ReactNode }) {
  const stage = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<Scene | null>(null);
  const [popped, setPopped] = useState<number | null>(null);

  useEffect(() => {
    let live: Scene | null = null;
    let gone = false;
    const ready = () => { document.documentElement.dataset.strip = "ready"; dispatchEvent(new Event("strip-ready")); };
    // three.js is large, so it arrives after the page's own text and buttons.
    import("@/lib/strip-scene")
      .then((m) => { if (!gone) setScene(live = m.createStrip(host.current!, setPopped)); })
      .catch(() => { if (!gone) { stage.current!.dataset.flat = "true"; ready(); } }); // no WebGL: the logo stands in
    return () => { gone = true; live?.destroy(); };
  }, []);

  useEffect(() => {
    if (!scene) return;
    scene.print({ ...t.label, name: t.name, latin: "AMIT MEDICAL AGENCY", phone: PHONE.shown }, lang).then(() => {
      document.documentElement.dataset.strip = "ready";
      dispatchEvent(new Event("strip-ready"));
    });
  }, [scene, t, lang]);

  useEffect(() => {
    const el = stage.current!;
    const read = () => {
      const run = el.offsetHeight - innerHeight;
      const p = run > 40 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      el.toggleAttribute("data-away", p > 0.16);
      scene?.scroll(p);
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => { removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, [scene]);

  const brand = popped === null ? null : BRANDS[popped];
  const name = brand && (lang === "hi" ? brand.hi : brand.name);
  return (
    <section className="stage" id="top" ref={stage}>
      <div className="pin">
        <div className="scene" ref={host} aria-hidden="true" />
        {children}
        <div className="popped" aria-live="polite">
          {popped === null ? <p>{t.strip.hint}</p> : (
            <a key={popped} href={waLink(brand ? `${t.companies.askMsg} ${brand.name}` : undefined)} target="_blank" rel="noopener">
              {brand ? <img src={brandLogo(brand.id)} alt={name!} width={brand.w} height={brand.h} /> : <b>{t.companies.more}</b>}
              <span>{t.strip.ask}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
