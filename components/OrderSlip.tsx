"use client";

import { useEffect, useRef, useState } from "react";
import { waLink, type Content } from "@/lib/content";

type Row = { id: number; item: string; qty: string };
type Saved = { shop: string; town: string; rows: Pick<Row, "item" | "qty">[] };

// The draft survives a language switch; the last order stays on this device for repeat orders.
const read = (store: "sessionStorage" | "localStorage", key: string): Saved | null => {
  try { return JSON.parse(window[store].getItem(key) ?? "null"); } catch { return null; }
};
const write = (store: "sessionStorage" | "localStorage", key: string, value: Saved) => {
  try { window[store].setItem(key, JSON.stringify(value)); } catch {}
};

export default function OrderSlip({ t }: { t: Content["slip"] }) {
  const [shop, setShop] = useState("");
  const [town, setTown] = useState("");
  const [rows, setRows] = useState<Row[]>([1, 2].map((id) => ({ id, item: "", qty: "" })));
  const [error, setError] = useState<{ field: string; text: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const nextId = useRef(3);
  const [last, setLast] = useState<Saved | null>(null);
  const loaded = useRef(false);

  const fill = (s: Saved) => {
    setShop(s.shop);
    setTown(s.town);
    setRows(s.rows.map((r) => ({ ...r, id: nextId.current++ })));
    setError(null);
  };

  useEffect(() => {
    const draft = read("sessionStorage", "slip-draft");
    if (draft?.rows?.length) fill(draft);
    setLast(read("localStorage", "slip-last"));
    const onTown = (e: Event) => {
      setTown((e as CustomEvent<string>).detail);
      form.current?.scrollIntoView();
      form.current?.querySelector<HTMLInputElement>("#shop")?.focus({ preventScroll: true });
    };
    addEventListener("slip:town", onTown);
    return () => removeEventListener("slip:town", onTown);
  }, []);

  useEffect(() => {
    if (loaded.current) write("sessionStorage", "slip-draft", { shop, town, rows });
    loaded.current = true;
  }, [shop, town, rows]);

  const edit = (id: number, patch: Partial<Row>) => {
    setError(null);
    setRows((all) => all.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };
  const addRow = () => {
    const id = nextId.current++;
    setRows((all) => [...all, { id, item: "", qty: "" }]);
    requestAnimationFrame(() => form.current?.querySelector<HTMLInputElement>(`#item-${id}`)?.focus());
  };
  // Enter moves along the slip like a pen: medicine, quantity, next line.
  const onEnter = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    if (e.currentTarget.id.startsWith("item")) return form.current?.querySelector<HTMLInputElement>(`#qty-${rows[index].id}`)?.focus();
    if (rows[index + 1]) return form.current?.querySelector<HTMLInputElement>(`#item-${rows[index + 1].id}`)?.focus();
    addRow();
  };
  const fail = (field: string, text: string) => {
    setError({ field, text });
    form.current?.querySelector<HTMLInputElement>(`#${field}`)?.focus();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shop.trim()) return fail("shop", t.needShop);
    const orphan = rows.find((r) => r.qty.trim() && !r.item.trim());
    if (orphan) return fail(`item-${orphan.id}`, t.needName);
    const filled = rows.filter((r) => r.item.trim());
    if (!filled.length) return fail(`item-${rows[0].id}`, t.needItem);

    const message = [
      t.msgTitle,
      `${t.msgFrom}: ${shop.trim()}`,
      ...(town.trim() ? [`${t.msgTown}: ${town.trim()}`] : []),
      "",
      ...filled.map((r, i) => `${i + 1}. ${r.item.trim()}${r.qty.trim() ? ` - ${r.qty.trim()}` : ""}`),
    ].join("\n");
    const order = { shop: shop.trim(), town: town.trim(), rows: filled.map(({ item, qty }) => ({ item, qty })) };
    write("localStorage", "slip-last", order);
    setLast(order);
    window.open(waLink(message), "_blank", "noopener");
  };

  const bad = (field: string) => (error?.field === field ? { "aria-invalid": true, "aria-describedby": "slip-error" } : {});

  const why = (field: string) => error?.field === field && <span className="error" id="slip-error" role="alert">{error.text}</span>;

  return (
    <form className="slip" id="slip" ref={form} onSubmit={submit} noValidate>
      <div className="slip-top">
        <h2>{t.head}</h2>
        {last && <button type="button" className="add" onClick={() => fill(last)}>{t.repeat}</button>}
      </div>
      <div className="slip-who">
        <label htmlFor="shop">
          {t.shop}
          <input id="shop" name="shop" value={shop} maxLength={80} autoComplete="organization" {...bad("shop")}
            onChange={(e) => { setShop(e.target.value); setError(null); }} />
          {why("shop")}
        </label>
        <label htmlFor="town">
          {t.town}
          <input id="town" name="town" value={town} maxLength={60} autoComplete="address-level2" onChange={(e) => setTown(e.target.value)} />
        </label>
      </div>
      <div className="slip-row slip-cols" aria-hidden="true">
        <span /> <span>{t.item}</span> <span>{t.qty}</span> <span />
      </div>
      <ol>
        {rows.map((r, i) => (
          <li className="slip-row" key={r.id}>
            <span aria-hidden="true">{i + 1}</span>
            <input id={`item-${r.id}`} name={`item-${i + 1}`} value={r.item} maxLength={80} autoComplete="off" placeholder={t.itemHint} aria-label={`${t.item} ${i + 1}`}
              {...bad(`item-${r.id}`)} enterKeyHint="next" onKeyDown={(e) => onEnter(e, i)} onChange={(e) => edit(r.id, { item: e.target.value })} />
            <input id={`qty-${r.id}`} name={`qty-${i + 1}`} value={r.qty} maxLength={30} autoComplete="off" aria-label={`${t.qty} ${i + 1}`}
              placeholder={t.qtyHint} enterKeyHint="next" onKeyDown={(e) => onEnter(e, i)} onChange={(e) => edit(r.id, { qty: e.target.value })} />
            <button type="button" className="x" aria-label={`${t.remove} ${i + 1}`} disabled={rows.length === 1}
              onClick={() => { setError(null); setRows((all) => all.filter((x) => x.id !== r.id)); }}>×</button>
            {why(`item-${r.id}`)}
          </li>
        ))}
      </ol>
      <button type="button" className="add" onClick={addRow}>
        {t.add}
      </button>
      <button type="submit" className="btn solid send">{t.send}</button>
    </form>
  );
}
