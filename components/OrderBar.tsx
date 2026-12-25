"use client";

import { useEffect, useState } from "react";
import { PHONE, waLink, type Content } from "@/lib/content";

/** Phone-only bar. It stays away while the same buttons in the hero are on screen. */
export default function OrderBar({ t }: { t: Content["hero"] }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    seen.observe(document.getElementById("order")!);
    return () => seen.disconnect();
  }, []);
  return (
    <div className="bar" data-show={show || undefined} inert={!show}>
      <a href={`tel:${PHONE.tel}`}>{t.call}</a>
      <a href={waLink(t.orderMsg)} target="_blank" rel="noopener">{t.order}</a>
    </div>
  );
}
