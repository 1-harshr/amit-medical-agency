import type { Lang } from "@/lib/content";

const OPTIONS: { lang: Lang; label: string }[] = [
  { lang: "hi", label: "हिन्दी" },
  { lang: "en", label: "English" },
];

export default function LangSwitch({ lang, onChange }: { lang: Lang; onChange: (to: Lang) => void }) {
  return (
    <div className="lang" role="group" aria-label="भाषा / Language">
      {OPTIONS.map((o) => (
        <button key={o.lang} type="button" lang={o.lang} aria-pressed={o.lang === lang} onClick={() => onChange(o.lang)}>{o.label}</button>
      ))}
    </div>
  );
}
