"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";

const SHORTEST = 700; // ms since the visit began, so a fast load does not flash past
const LONGEST = 5000; // a slow connection never holds the page back longer than this

/** Covers the page until its fonts and first-screen pictures are in, then lifts like a shutter. */
export default function Launch() {
  const [progress, setProgress] = useState(0.08);
  const [phase, setPhase] = useState<"loading" | "lifting" | "gone">("loading");

  useEffect(() => {
    let over = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const lift = () => {
      if (over) return;
      over = true;
      setProgress(1);
      timers.push(setTimeout(() => {
        setPhase("lifting");
        document.documentElement.dataset.launched = "true";
        dispatchEvent(new Event("launched"));
        timers.push(setTimeout(() => setPhase("gone"), 800));
      }, Math.max(250, SHORTEST - performance.now())));
    };
    const pictures = [...document.querySelectorAll<HTMLImageElement>(".hero img")].map((img) =>
      img.complete ? Promise.resolve() : new Promise<void>((done) => {
        img.addEventListener("load", () => done(), { once: true });
        img.addEventListener("error", () => done(), { once: true });
      }));
    const parts: Promise<unknown>[] = [document.fonts.ready, ...pictures];
    let loaded = 0;
    parts.forEach((p) => p.then(() => { if (!over) setProgress(Math.max(0.08, ++loaded / parts.length)); }));
    Promise.all(parts).then(lift);
    timers.push(setTimeout(lift, Math.max(0, LONGEST - performance.now())));
    return () => { over = true; timers.forEach(clearTimeout); };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className="launch" data-lifting={phase === "lifting" || undefined} role="status">
      {/* Both languages are in the page; CSS shows the visitor's own from the very first paint. Hidden lazy pictures are not fetched. */}
      {(["en", "hi"] as const).map((l) => {
        const { logo, name } = content[l];
        return <Image key={l} className={l} src={logo.src} width={logo.w} height={logo.h} sizes="240px" alt={name} loading="lazy" />;
      })}
      <div className="dose" aria-hidden="true"><i style={{ clipPath: `inset(0 ${(1 - progress) * 100}% 0 0 round 99px)` }} /></div>
      <p className="en">{content.en.launching}</p>
      <p className="hi">{content.hi.launching}</p>
    </div>
  );
}
