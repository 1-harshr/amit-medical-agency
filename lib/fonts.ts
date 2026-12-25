import { Anek_Devanagari } from "next/font/google";

// One variable family for Hindi and English, headings and text.
const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], variable: "--font-anek" });

export const fontClass = anek.variable;
