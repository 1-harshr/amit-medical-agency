export type Lang = "en" | "hi";

/** Where the ordering portal lives. Until it has a public address this is empty, and no sign-in link is shown. */
export const PORTAL = (process.env.NEXT_PUBLIC_PORTAL_URL ?? "").replace(/\/+$/, "");
export const PHONE = { tel: "+917004859677", wa: "917004859677", shown: "70048 59677" };
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Hospital+Road%2C+Daltonganj%2C+Jharkhand+822101";

export const waLink = (text?: string) => `https://wa.me/${PHONE.wa}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Plain <img> files need the site's base path added by hand. */
export const brandLogo = (id: string) => `${process.env.NEXT_PUBLIC_BASE_PATH}/brands/${id}.webp`;

/** One company per pocket of the hero strip; the tenth pocket stands for the rest. w and h are the logo's size. */
export const BRANDS = [
  { id: "sun", name: "Sun Pharma", hi: "सन फ़ार्मा", w: 136, h: 164 },
  { id: "drreddys", name: "Dr. Reddy's", hi: "डॉ. रेड्डीज़", w: 236, h: 92 },
  { id: "alkem", name: "Alkem", hi: "एल्केम", w: 172, h: 136 },
  { id: "aristo", name: "Aristo", hi: "एरिस्टो", w: 248, h: 84 },
  { id: "glenmark", name: "Glenmark", hi: "ग्लेनमार्क", w: 204, h: 130 },
  { id: "himalaya", name: "Himalaya", hi: "हिमालया", w: 150, h: 138 },
  { id: "mankind", name: "Mankind", hi: "मैनकाइंड", w: 200, h: 134 },
  { id: "intas", name: "Intas", hi: "इंटास", w: 186, h: 98 },
  { id: "cadila", name: "Cadila Pharmaceuticals", hi: "कैडिला फ़ार्मास्युटिकल्स", w: 216, h: 106 },
];

const en = {
  title: "Amit Medical Agency, Daltonganj | Medicine wholesaler since 1997",
  description:
    "Medicine wholesaler on Hospital Road, Daltonganj since 1997. Medicines, generics, injections and baby care, delivered across Palamu, Garhwa and Latehar. Order on WhatsApp: 70048 59677.",
  name: "Amit Medical Agency",
  logo: { src: "logo-en", w: 1000, h: 874 },
  nav: { companies: "Companies", products: "Products", delivery: "Delivery", contact: "Contact" },
  door: { signIn: "Sign in", ask: "Medical store?", open: "Sign in to order", apply: "Open an account" },
  launching: "Opening the shop…",
  skip: "Skip to content",
  hero: {
    h1: ["Amit Medical", "Agency"],
    tag: "Medicine by the carton",
    lead: "Wholesale supply to medical stores, clinics and hospitals across Palamu, Garhwa and Latehar. In Daltonganj since 1997.",
    order: "Order on WhatsApp",
    orderMsg: "Hello, I want to order medicines.",
    call: "Call",
  },
  how: {
    h2: "The dose for every order",
    steps: [
      ["list", "Send it on WhatsApp, typed or as a photo."],
      ["reply", "We tell you price and availability."],
      ["delivery", "Your order comes to your store."],
    ],
  },
  strip: { hint: "Press a capsule", ask: "Ask on WhatsApp" },
  label: { trade: "Medicine wholesaler", since: "Since 1997", hours: "Mon to Sat, 10 am to 8 pm", address: "Hospital Road, Daltonganj 822101" },
  products: {
    h2: "On our shelves",
    rows: [
      { name: "Medicines", text: "Branded medicines from established companies" },
      { name: "Generics", text: "Generic medicines for stores and clinics" },
      { name: "Injections", text: "For clinics, nursing homes and hospitals" },
      { name: "Baby care", text: "Baby care products for your counter" },
    ],
  },
  companies: { h2: "Companies we stock", more: "…and many more", ask: "Ask about another company", lead: "Tap a company to ask about its medicines on WhatsApp.", askMsg: "Hello, I want to ask about medicines from" },
  delivery: {
    h2: "Three districts, one supplier",
    lead: "We deliver from Daltonganj to stores and clinics across Palamu, Garhwa and Latehar.",
    pick: "Where is your store?",
    order: "Order on WhatsApp for",
    orderMsg: "Hello, I want to order medicines. My store is in",
    ask: "Town not listed? Ask us on",
    towns: { daltonganj: "Daltonganj", garhwa: "Garhwa", latehar: "Latehar", hussainabad: "Hussainabad", chhatarpur: "Chhatarpur" },
  },
  contact: {
    owner: ["Run by", "Manoj Kumar Sinha"],
    h2: "Call us, or come to the shop",
    address: ["Address", "Hospital Road, Daltonganj, Palamu, Jharkhand 822101"],
    map: "Find the road on Google Maps",
    hours: ["Hours", "Monday to Saturday, 10 am to 8 pm. Closed Sunday."],
    open: "Open now",
    closed: "Closed now",
    opens: { today: "Opens today at 10 am", tomorrow: "Opens tomorrow at 10 am", monday: "Opens Monday at 10 am" },
  },
  foot: "Your health, our commitment",
  marks: "Company names and logos belong to their respective owners.",
};

const hi: typeof en = {
  title: "अमित मेडिकल एजेंसी, डाल्टेनगंज | 1997 से थोक दवा विक्रेता",
  description:
    "हॉस्पिटल रोड, डाल्टेनगंज में 1997 से थोक दवा विक्रेता। दवाइयाँ, जेनेरिक, इंजेक्शन और बेबी केयर। पलामू, गढ़वा और लातेहार में डिलीवरी। WhatsApp पर ऑर्डर करें: 70048 59677।",
  name: "अमित मेडिकल एजेंसी",
  logo: { src: "logo-hi", w: 959, h: 1000 },
  nav: { companies: "कंपनियाँ", products: "उत्पाद", delivery: "डिलीवरी", contact: "संपर्क" },
  door: { signIn: "साइन इन", ask: "मेडिकल स्टोर है?", open: "साइन इन करके ऑर्डर करें", apply: "खाता खोलें" },
  launching: "दुकान खुल रही है…",
  skip: "सीधे मुख्य जानकारी पर जाएँ",
  hero: {
    h1: ["अमित मेडिकल", "एजेंसी"],
    tag: "दवाइयाँ, थोक में",
    lead: "पलामू, गढ़वा और लातेहार के मेडिकल स्टोर, क्लिनिक और अस्पतालों के लिए थोक सप्लाई। 1997 से डाल्टेनगंज में।",
    order: "WhatsApp पर ऑर्डर करें",
    orderMsg: "नमस्ते, मुझे दवाइयों का ऑर्डर देना है।",
    call: "कॉल करें",
  },
  how: {
    h2: "हर ऑर्डर की खुराक",
    steps: [
      ["पर्ची", "WhatsApp पर भेजें, लिखकर या फ़ोटो खींचकर।"],
      ["जवाब", "हम दाम और उपलब्धता बताएँगे।"],
      ["डिलीवरी", "माल आपकी दुकान तक पहुँचाएँगे।"],
    ],
  },
  strip: { hint: "कोई कैप्सूल दबाइए", ask: "WhatsApp पर पूछें" },
  label: { trade: "थोक दवा विक्रेता", since: "1997 से", hours: "सोम से शनि, सुबह 10 से रात 8 बजे", address: "हॉस्पिटल रोड, डाल्टेनगंज 822101" },
  products: {
    h2: "हमारे यहाँ क्या मिलता है",
    rows: [
      { name: "दवाइयाँ", text: "जानी-मानी कंपनियों की ब्रांडेड दवाइयाँ" },
      { name: "जेनेरिक", text: "मेडिकल स्टोर और क्लिनिक के लिए जेनेरिक दवाइयाँ" },
      { name: "इंजेक्शन", text: "क्लिनिक, नर्सिंग होम और अस्पतालों के लिए" },
      { name: "बेबी केयर", text: "आपके काउंटर के लिए शिशु देखभाल उत्पाद" },
    ],
  },
  companies: { h2: "जिन कंपनियों की दवाइयाँ हम रखते हैं", more: "…और भी कई कंपनियाँ", ask: "दूसरी कंपनी के बारे में पूछें", lead: "किसी भी कंपनी पर टैप करें और उसकी दवाइयों के बारे में WhatsApp पर पूछें।", askMsg: "नमस्ते, मुझे इस कंपनी की दवाइयों के बारे में पूछना है:" },
  delivery: {
    h2: "तीन ज़िले, एक सप्लायर",
    lead: "डाल्टेनगंज से पलामू, गढ़वा और लातेहार के मेडिकल स्टोर और क्लिनिक तक डिलीवरी।",
    pick: "आपकी दुकान कहाँ है?",
    order: "WhatsApp पर ऑर्डर करें:",
    orderMsg: "नमस्ते, मुझे दवाइयों का ऑर्डर देना है। मेरी दुकान यहाँ है:",
    ask: "आपका इलाका सूची में नहीं है? पूछें:",
    towns: { daltonganj: "डाल्टेनगंज", garhwa: "गढ़वा", latehar: "लातेहार", hussainabad: "हुसैनाबाद", chhatarpur: "छतरपुर" },
  },
  contact: {
    owner: ["संचालक", "मनोज कुमार सिन्हा"],
    h2: "फ़ोन करें या दुकान पर आएँ",
    address: ["पता", "हॉस्पिटल रोड, डाल्टेनगंज, पलामू, झारखंड 822101"],
    map: "Google Maps पर सड़क देखें",
    hours: ["समय", "सोमवार से शनिवार, सुबह 10 से रात 8 बजे। रविवार बंद।"],
    open: "अभी खुला है",
    closed: "अभी बंद है",
    opens: { today: "आज सुबह 10 बजे खुलेगी", tomorrow: "कल सुबह 10 बजे खुलेगी", monday: "सोमवार सुबह 10 बजे खुलेगी" },
  },
  foot: "आपकी सेहत, हमारी जिम्मेदारी",
  marks: "कंपनियों के नाम और लोगो उनके अपने मालिकों के हैं।",
};

export const content = { en, hi };
export type Content = typeof en;
