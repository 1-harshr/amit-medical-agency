"use client";

import { useEffect, useState } from "react";
import { PHONE } from "@/lib/content";

/** Phone-only bar. It stays away while the order slip itself is on screen. */
export default function OrderBar({ call, order }: { call: string; order: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    seen.observe(document.getElementById("slip")!);
    return () => seen.disconnect();
  }, []);
  return (
    <div className="bar" data-show={show || undefined} inert={!show}>
      <a href={`tel:${PHONE.tel}`}>{call}</a>
      <a href="#slip">{order}</a>
    </div>
  );
}
