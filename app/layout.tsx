import type { Metadata, Viewport } from "next";
import { content } from "@/lib/content";
import { fontClass } from "@/lib/fonts";
import { getLang } from "@/lib/lang";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = content[await getLang()];
  return { title: t.title, description: t.description, openGraph: { type: "website", title: t.title, description: t.description } };
}
export const viewport: Viewport = { themeColor: "#ffffff" };

export default async function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={await getLang()} className={fontClass}>
      <body>{children}</body>
    </html>
  );
}
