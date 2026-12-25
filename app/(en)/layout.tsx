import type { Metadata, Viewport } from "next";
import { content } from "@/lib/content";
import { fontClass } from "@/lib/fonts";
import "../globals.css";

const t = content.en;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  openGraph: { type: "website", title: t.title, description: t.description },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

// Returning Hindi readers, and phones set to Hindi, go straight to the Hindi page.
const pickLang = `try{var l=localStorage.getItem("lang");if(location.pathname==="/"&&(l==="hi"||(!l&&/^hi/i.test(navigator.language))))location.replace("/hi"+location.hash)}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontClass}>
      <head><script dangerouslySetInnerHTML={{ __html: pickLang }} /></head>
      <body>{children}</body>
    </html>
  );
}
