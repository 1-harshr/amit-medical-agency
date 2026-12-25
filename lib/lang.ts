import { cookies, headers } from "next/headers";
import type { Lang } from "./content";

/** The visitor's last choice; on a first visit, the browser's own language. */
export async function getLang(): Promise<Lang> {
  const saved = (await cookies()).get("lang")?.value;
  if (saved === "hi" || saved === "en") return saved;
  return /^hi\b/i.test((await headers()).get("accept-language") ?? "") ? "hi" : "en";
}
