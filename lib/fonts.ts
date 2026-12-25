import { Hind, Khand } from "next/font/google";

const display = Khand({ subsets: ["latin", "devanagari"], weight: ["600", "700"], variable: "--font-display" });
const body = Hind({ subsets: ["latin", "devanagari"], weight: ["400", "500", "700"], variable: "--font-body" });

export const fontClass = `${display.variable} ${body.variable}`;
