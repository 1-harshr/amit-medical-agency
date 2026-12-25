import { content, MAP_URL, PHONE, waLink, type Lang } from "@/lib/content";
import Image from "next/image";
import Companies from "./Companies";
import Delivery from "./Delivery";
import LangSwitch from "./LangSwitch";
import OrderBar from "./OrderBar";
import OrderSlip from "./OrderSlip";
import Pile from "./Pile";
import ShopStatus from "./ShopStatus";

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

export default function Site({ lang }: { lang: Lang }) {
  const t = content[lang];
  const nav = Object.entries(t.nav);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <noscript><style>{".pile{opacity:1!important}"}</style></noscript>

      <a className="skip" href="#slip">{t.skip}</a>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#top">{t.name}</a>
          <nav aria-label="Main">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          <LangSwitch lang={lang} />
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <Pile />
          <div className="wrap hero-main">
            <div className="hero-copy">
              <h1>{t.hero.h1.map((line) => <span key={line}>{line} </span>)}</h1>
              <p>{t.hero.lead}</p>
              <div className="actions">
                <a className="btn white" href={`tel:${PHONE.tel}`}>{t.hero.call} {PHONE.shown}</a>
                <a className="btn line" href={waLink(t.slip.photoMsg)} target="_blank" rel="noopener">{t.hero.photo}</a>
              </div>
            </div>
            <div className="pad">
              <OrderSlip t={t.slip} />
              <Image className="stamp" src={t.logo.src} width={t.logo.w} height={t.logo.h} sizes="190px" alt={t.name} loading="eager" />
            </div>
          </div>
        </section>

        <section className="companies" id="companies">
          <div className="wrap">
            <h2>{t.companies.h2}</h2>
            <p className="lead">{t.companies.lead}</p>
          </div>
          <Companies t={t.companies} lang={lang} />
        </section>

        <section className="products" id="products">
          <div className="wrap">
            <div className="split"><h2>{t.products.h2}</h2><p>{t.products.trade}</p></div>
            <ul>
              {t.products.rows.map((row, i) => (
                <li key={row.name} className={PHOTOS[i]}>
                  <Image src={`/photos/${PHOTOS[i]}.jpg`} alt="" fill sizes="(max-width: 1000px) 50vw, 760px" />
                  <div>
                    <h3>{row.name}</h3>
                    <p>{row.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="how" id="how">
          <Image src="/photos/racks.jpg" alt="" fill sizes="100vw" />
          <div className="wrap">
            <h2>{t.slip.h2}</h2>
            <ol>{t.slip.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
        </section>

        <section className="delivery" id="delivery">
          <div className="wrap delivery-grid">
            <Delivery t={t.delivery} />
            <div className="photo"><Image src="/photos/cartons.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 620px" /></div>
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
      <OrderBar call={t.hero.call} order={t.hero.order} />
    </>
  );
}
