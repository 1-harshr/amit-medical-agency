"use client";

import type { Lang } from "@/lib/content";

const OPTIONS: { lang: Lang; label: string; href: string }[] = [
  { lang: "hi", label: "हिन्दी", href: "/hi" },
  { lang: "en", label: "English", href: "/" },
];

export default function LangSwitch({ lang }: { lang: Lang }) {
  const choose = (e: React.MouseEvent, to: Lang, href: string) => {
    try { localStorage.setItem("lang", to); } catch {}
    // Land on the section being read, in the other language.
    const mid = innerHeight / 2;
    const here = [...document.querySelectorAll<HTMLElement>("section[id]")].find((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= mid && r.bottom > mid;
    });
    if (here && here.id !== "top" && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      location.assign(`${href}#${here.id}`);
    }
  };
  return (
    <div className="lang" role="group" aria-label="भाषा / Language">
      {OPTIONS.map((o) => (
        <a key={o.lang} href={o.href} lang={o.lang} hrefLang={o.lang} aria-current={o.lang === lang ? "true" : undefined}
          onClick={(e) => choose(e, o.lang, o.href)}>{o.label}</a>
      ))}
    </div>
  );
}
