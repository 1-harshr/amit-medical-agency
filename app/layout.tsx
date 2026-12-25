import type { Metadata, Viewport } from "next";
import { content } from "@/lib/content";
import { fontClass } from "@/lib/fonts";
import "./globals.css";

const t = content.en;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  openGraph: { type: "website", title: t.title, description: t.description },
};
export const viewport: Viewport = { themeColor: "#04103f" };

// Runs before anything is drawn: the visitor's last choice, or on a first visit the browser's own language.
const pickLang = `try{var l=localStorage.getItem("lang")}catch(e){}if(l!=="hi"&&l!=="en")l=/^hi\\b/i.test(navigator.language)?"hi":"en";document.documentElement.lang=l`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontClass} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: pickLang }} /></head>
      <body>{children}</body>
    </html>
  );
}
