import { BRANDS, content, MAP_URL, PHONE, waLink, type Lang } from "@/lib/content";
import Image from "next/image";
import Delivery from "./Delivery";
import LangSwitch from "./LangSwitch";
import OrderSlip from "./OrderSlip";
import Pile from "./Pile";
import Storefront from "./Storefront";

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

      <header className="top">
        <div className="wrap">
          <a className="brand" href="#top">{t.name}</a>
          <nav aria-label="Main">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          <LangSwitch lang={lang} />
        </div>
      </header>

      <section className="hero" id="top">
        <div className="wrap hero-main">
          <div className="hero-copy">
            <h1>{t.hero.h1.map((line) => <span key={line}>{line} </span>)}</h1>
            <p>{t.hero.lead}</p>
            <div className="actions">
              <a className="btn navy" href="#slip">{t.hero.order}</a>
              <a className="btn line" href={`tel:${PHONE.tel}`}>{t.hero.call} {PHONE.shown}</a>
            </div>
          </div>
          <img className="badge" src={t.logo.src} width={t.logo.w} height={t.logo.h} alt={t.name} fetchPriority="high" />
        </div>
        <Pile />
      </section>

      <main>
        <section className="order" id="slip">
          <Image className="backdrop" src="/photos/racks.jpg" alt="" fill sizes="100vw" />
          <div className="wrap order-grid">
            <div>
              <h2>{t.slip.h2}</h2>
              <ol className="steps">{t.slip.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
            <OrderSlip t={t.slip} />
          </div>
        </section>

        <section className="products" id="products">
          <div className="wrap"><h2>{t.products.h2}</h2></div>
            <ul>
              {t.products.rows.map((row, i) => (
                <li key={row.name} className={PHOTOS[i]}>
                  <Image src={`/photos/${PHOTOS[i]}.jpg`} alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
                  <div>
                    <h3>{row.name}</h3>
                    <p>{row.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="wrap trade">{t.products.trade}</p>
        </section>

        <section className="companies" id="companies">
          <div className="wrap">
            <h2>{t.companies.h2}</h2>
            <p className="lead">{t.companies.lead}</p>
          </div>
          <div className="marquee">
            {/* The second copy makes the loop seamless; it is hidden from screen readers and the keyboard. */}
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy || undefined}>
                {BRANDS.map((b) => {
                  const name = lang === "hi" ? b.hi : b.name;
                  return (
                    <li key={b.id}>
                      <a href={waLink(`${t.companies.askMsg} ${b.name}`)} target="_blank" rel="noopener" tabIndex={copy ? -1 : undefined}>
                        <img src={`/brands/${b.id}.webp`} alt={b.id === "himalaya" ? "" : name} />
                        {b.id === "himalaya" && <span>{name}</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
          <div className="wrap more">
            <strong>{t.companies.more}</strong>
            <a href={waLink()} target="_blank" rel="noopener">{t.companies.ask}</a>
          </div>
        </section>

        <section className="delivery" id="delivery">
          <Image className="backdrop" src="/photos/koel.jpg" alt="" fill sizes="100vw" />
          <Delivery t={t.delivery} />
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-grid">
            <Storefront t={t.contact} />
            <div>
            <h2>{t.contact.h2}</h2>
            <dl>
              <div><dt>{t.contact.address[0]}</dt><dd>{t.contact.address[1]}<br /><a href={MAP_URL} target="_blank" rel="noopener">{t.contact.map}</a></dd></div>
              <div><dt>{t.contact.phone}</dt><dd><a href={`tel:${PHONE.tel}`}>+91 {PHONE.shown}</a> · <a href={`https://wa.me/${PHONE.wa}`} target="_blank" rel="noopener">WhatsApp</a></dd></div>
              <div><dt>{t.contact.hours[0]}</dt><dd>{t.contact.hours[1]}</dd></div>
            </dl>
            </div>
          </div>
        </section>
      </main>

      <footer><div className="wrap"><strong>{t.foot}</strong><small>{t.marks} {t.photo} Marian kispotta, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></div></footer>
      <div className="bar"><a href={`tel:${PHONE.tel}`}>{t.hero.call}</a><a href="#slip">{t.hero.order}</a></div>
    </>
  );
}
