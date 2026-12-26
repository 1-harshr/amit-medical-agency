"use client";

import { content, MAP_URL, PHONE, PORTAL, waLink, type Lang } from "@/lib/content";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Companies from "./Companies";
import Delivery from "./Delivery";
import LangSwitch from "./LangSwitch";
import Launch from "./Launch";
import OrderBar from "./OrderBar";
import ShopStatus from "./ShopStatus";
import Strip from "./Strip";

const schema = {
  "@context": "https://schema.org",
  "@type": "WholesaleStore",
  name: "Amit Medical Agency",
  foundingDate: "1997",
  telephone: PHONE.tel,
  address: {
    "@type": "PostalAddress", streetAddress: "Hospital Road", addressLocality: "Daltonganj",
    addressRegion: "Jharkhand", postalCode: "822101", addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00", closes: "20:00",
  },
  areaServed: ["Palamu", "Garhwa", "Latehar"],
};

// One photo per product row, in the same order as content.products.rows.
const PHOTOS = ["medicines", "generics", "injectables", "baby"];

export default function Site() {
  const [lang, setLang] = useState<Lang>("en");
  const reading = useRef<{ section: Element; top: number } | null>(null);
  const t = content[lang];

  const switchLang = (to: Lang) => {
    if (to === lang) return;
    try { localStorage.setItem("lang", to); } catch {}
    document.documentElement.lang = to;
    const section = [...document.querySelectorAll("section")].find((s) => s.getBoundingClientRect().bottom > innerHeight / 2);
    reading.current = section ? { section, top: section.getBoundingClientRect().top } : null;
    setLang(to);
  };
  // The built page is English; the script in the layout has already worked out this visitor's language.
  useLayoutEffect(() => setLang(document.documentElement.lang === "hi" ? "hi" : "en"), []);
  // Next writes the built page's English title while it starts up, so put the right one back whenever it changes.
  useEffect(() => {
    const apply = () => { if (document.title !== content[lang].title) document.title = content[lang].title; };
    apply();
    const watch = new MutationObserver(apply);
    watch.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => watch.disconnect();
  }, [lang]);
  // Hindi and English text differ in height: keep the section being read exactly where it was.
  useLayoutEffect(() => {
    if (!reading.current) return;
    const { section, top } = reading.current;
    reading.current = null;
    scrollBy({ top: section.getBoundingClientRect().top - top, behavior: "instant" });
  }, [lang]);

  // The glass bar turns light or dark to suit the section passing under it.
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const read = () => {
      const under = [...document.querySelectorAll("main > section, footer")].find((s) => s.getBoundingClientRect().bottom > 52);
      setDark(!!under?.matches(".stage, .how, .contact, footer"));
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => { removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, []);

  const nav = Object.entries(t.nav);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <noscript><style>{".launch{display:none!important}"}</style></noscript>

      <Launch />
      <a className="skip" href="#main">{t.skip}</a>
      <header className="top">
        <div className="wrap" data-dark={dark || undefined}>
          <a className="brand" href="#top"><Image src={t.logo.src} width={t.logo.w} height={t.logo.h} sizes="80px" alt="" />{t.name}</a>
          <nav aria-label="Main">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          {PORTAL && <a className="door" href={PORTAL}>{t.door.signIn}</a>}
          <LangSwitch lang={lang} onChange={switchLang} />
        </div>
      </header>

      <main id="main">
        <Strip t={t} lang={lang}>
          <div className="wrap hero-copy">
            <h1>{t.hero.h1.map((line, i) => <span key={i}>{line} </span>)}</h1>
            <p className="tag">{t.hero.tag}</p>
            <p>{t.hero.lead}</p>
            <div className="actions" id="order">
              <a className="btn white" href={waLink(t.hero.orderMsg)} target="_blank" rel="noopener">{t.hero.order}</a>
              <a className="btn line" href={`tel:${PHONE.tel}`}>{t.hero.call} {PHONE.shown}</a>
            </div>
            {PORTAL && <p className="doors"><span>{t.door.ask}</span> <a href={PORTAL}>{t.door.open}</a> <a href={`${PORTAL}/apply`}>{t.door.apply}</a></p>}
          </div>
          <Image className="badge" src={t.logo.src} width={t.logo.w} height={t.logo.h} sizes="420px" alt="" />
        </Strip>

        <section className="companies" id="companies">
          <div className="wrap">
            <h2>{t.companies.h2}</h2>
            <p className="lead">{t.companies.lead}</p>
          </div>
          <Companies t={t.companies} lang={lang} />
        </section>

        <section className="products" id="products">
          <div className="wrap">
            <h2>{t.products.h2}</h2>
            <ul>
              {t.products.rows.map((row, i) => (
                <li key={PHOTOS[i]} className={PHOTOS[i]}>
                  <div className="shell">
                    <h3>{row.name}</h3>
                    <p>{row.text}</p>
                  </div>
                  <div className="fill"><Image src={PHOTOS[i]} alt="" fill sizes="(max-width: 700px) 100vw, 760px" /></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="how" id="how">
          <div className="wrap">
            <h2>{t.how.h2}</h2>
            <ol>{t.how.steps.map(([what, text]) => <li key={what}><h3>{what}</h3><p>{text}</p></li>)}</ol>
          </div>
        </section>

        <section className="delivery" id="delivery">
          <div className="wrap delivery-grid">
            <Delivery t={t.delivery} />
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-grid">
            <div>
              <h2>{t.contact.h2}</h2>
              <a className="number" href={`tel:${PHONE.tel}`}>{PHONE.shown}</a>
              <div className="actions">
                <a className="btn white" href={waLink()} target="_blank" rel="noopener">WhatsApp</a>
                <a className="btn line" href={MAP_URL} target="_blank" rel="noopener">{t.contact.map}</a>
              </div>
            </div>
            <Image src={t.logo.src} width={t.logo.w} height={t.logo.h} sizes="320px" alt="" />
          </div>
          <dl className="wrap">
            <div><dt>{t.contact.address[0]}</dt><dd>{t.contact.address[1]}</dd></div>
            <div><dt>{t.contact.hours[0]}</dt><dd>{t.contact.hours[1]}<ShopStatus t={t.contact} /></dd></div>
            <div><dt>{t.contact.owner[0]}</dt><dd>{t.contact.owner[1]}</dd></div>
          </dl>
        </section>
      </main>

      <footer><div className="wrap"><strong>{t.foot}</strong><small>{t.marks}</small></div></footer>
      <OrderBar t={t.hero} />
    </>
  );
}
