import Site from "@/components/Site";
import { getLang } from "@/lib/lang";

export default async function Page() {
  return <Site initialLang={await getLang()} />;
}
