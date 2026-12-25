import type { Metadata, Viewport } from "next";
import { content } from "@/lib/content";
import { fontClass } from "@/lib/fonts";
import "../globals.css";

const t = content.hi;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  openGraph: { type: "website", title: t.title, description: t.description },
};
export const viewport: Viewport = { themeColor: "#a9d0fb" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className={fontClass}>
      <body>{children}</body>
    </html>
  );
}
