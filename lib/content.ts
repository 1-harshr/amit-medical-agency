export type Lang = "en" | "hi";

export const PHONE = { tel: "+917004859677", wa: "917004859677", shown: "70048 59677" };
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Hospital+Road%2C+Daltonganj%2C+Jharkhand+822101";

export const waLink = (text?: string) => `https://wa.me/${PHONE.wa}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** w and h are the carton size in the hero pile; band is the colour of the carton's edge. */
export const BRANDS = [
  { id: "sun", name: "Sun Pharma", hi: "सन फ़ार्मा", w: 136, h: 164, band: "#a9d0fb" },
  { id: "drreddys", name: "Dr. Reddy's", hi: "डॉ. रेड्डीज़", w: 236, h: 92, band: "#0b2a63" },
  { id: "alkem", name: "Alkem", hi: "एल्केम", w: 172, h: 136, band: "#7db4f5" },
  { id: "aristo", name: "Aristo", hi: "एरिस्टो", w: 248, h: 84, band: "#0b2a63" },
  { id: "glenmark", name: "Glenmark", hi: "ग्लेनमार्क", w: 204, h: 130, band: "#a9d0fb" },
  { id: "himalaya", name: "Himalaya", hi: "हिमालया", w: 150, h: 138, band: "#7db4f5" },
  { id: "mankind", name: "Mankind", hi: "मैनकाइंड", w: 200, h: 134, band: "#0b2a63" },
  { id: "intas", name: "Intas", hi: "इंटास", w: 186, h: 98, band: "#a9d0fb" },
  { id: "cadila", name: "Cadila Pharmaceuticals", hi: "कैडिला फ़ार्मास्युटिकल्स", w: 216, h: 106, band: "#7db4f5" },
];

const en = {
  title: "Amit Medical Agency, Daltonganj | Medicine wholesaler since 1997",
  description:
    "Medicine wholesaler on Hospital Road, Daltonganj since 1997. Medicines, generics, injections and baby care, delivered across Palamu, Garhwa and Latehar. Order on WhatsApp: 70048 59677.",
  name: "Amit Medical Agency",
  logo: { src: "/logo-en.webp", w: 1000, h: 874 },
  nav: { slip: "Order", companies: "Companies", products: "Products", delivery: "Delivery", contact: "Contact" },
  skip: "Skip to the order slip",
  hero: {
    h1: ["Medicine", "by the carton"],
    lead: "Wholesale supply to medical stores, clinics and hospitals across Palamu, Garhwa and Latehar. In Daltonganj since 1997.",
    order: "Write an order",
    call: "Call",
    photo: "Send a photo of your list",
  },
  slip: {
    h2: "Write your slip. Send it on WhatsApp.",
    steps: [
      "Write the medicines and quantities you need.",
      "WhatsApp opens with the order typed out. Press send.",
      "We reply with price and availability, then deliver.",
    ],
    photoMsg: "Hello, I am sending a photo of my medicine list.",
    repeat: "Fill in my last order",
    head: "Order slip",
    shop: "Store or clinic name",
    town: "Town",
    item: "Medicine",
    qty: "Quantity",
    itemHint: "e.g. Paracetamol 650",
    qtyHint: "10 boxes",
    add: "+ Add another medicine",
    remove: "Remove medicine",
    send: "Send order on WhatsApp",
    msgTitle: "Order for Amit Medical Agency",
    msgFrom: "From",
    msgTown: "Town",
    needShop: "Write your store or clinic name.",
    needItem: "Write at least one medicine.",
    needName: "A quantity has no medicine name next to it.",
  },
  products: {
    h2: "On our shelves",
    rows: [
      { name: "Medicines", text: "Branded medicines from established companies" },
      { name: "Generics", text: "Generic medicines for stores and clinics" },
      { name: "Injections", text: "For clinics, nursing homes and hospitals" },
      { name: "Baby care", text: "Baby care products for your counter" },
    ],
    trade: "Wholesale only. We do not sell directly to patients.",
  },
  companies: { h2: "Companies we stock", more: "…and many more", ask: "Ask about another company", pause: "Pause", play: "Play", lead: "Tap a company to ask about its medicines on WhatsApp.", askMsg: "Hello, I want to ask about medicines from" },
  delivery: {
    h2: "Three districts, one supplier",
    lead: "We deliver from Daltonganj to stores and clinics across Palamu, Garhwa and Latehar.",
    pick: "Where is your store?",
    order: "Order for",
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
  logo: { src: "/logo-hi.webp", w: 959, h: 1000 },
  nav: { slip: "ऑर्डर", companies: "कंपनियाँ", products: "उत्पाद", delivery: "डिलीवरी", contact: "संपर्क" },
  skip: "सीधे ऑर्डर पर्ची पर जाएँ",
  hero: {
    h1: ["दवाइयाँ", "थोक में"],
    lead: "पलामू, गढ़वा और लातेहार के मेडिकल स्टोर, क्लिनिक और अस्पतालों के लिए थोक सप्लाई। 1997 से डाल्टेनगंज में।",
    order: "ऑर्डर लिखें",
    call: "कॉल करें",
    photo: "पर्ची की फ़ोटो भेजें",
  },
  slip: {
    h2: "पर्ची लिखें, WhatsApp पर भेजें।",
    steps: [
      "जो दवाइयाँ चाहिए, उनके नाम और मात्रा लिखें।",
      "WhatsApp में ऑर्डर लिखा हुआ खुलेगा। बस भेज दें।",
      "हम दाम और उपलब्धता बताएँगे, फिर माल पहुँचाएँगे।",
    ],
    photoMsg: "नमस्ते, मैं अपनी दवाइयों की पर्ची की फ़ोटो भेज रहा/रही हूँ।",
    repeat: "पिछला ऑर्डर भरें",
    head: "ऑर्डर पर्ची",
    shop: "दुकान या क्लिनिक का नाम",
    town: "शहर / गाँव",
    item: "दवा",
    qty: "मात्रा",
    itemHint: "जैसे Paracetamol 650",
    qtyHint: "10 डिब्बे",
    add: "+ एक और दवा जोड़ें",
    remove: "दवा हटाएँ",
    send: "WhatsApp पर ऑर्डर भेजें",
    msgTitle: "अमित मेडिकल एजेंसी के लिए ऑर्डर",
    msgFrom: "दुकान",
    msgTown: "शहर",
    needShop: "अपनी दुकान या क्लिनिक का नाम लिखें।",
    needItem: "कम से कम एक दवा लिखें।",
    needName: "एक मात्रा के साथ दवा का नाम नहीं लिखा है।",
  },
  products: {
    h2: "हमारे यहाँ क्या मिलता है",
    rows: [
      { name: "दवाइयाँ", text: "जानी-मानी कंपनियों की ब्रांडेड दवाइयाँ" },
      { name: "जेनेरिक", text: "मेडिकल स्टोर और क्लिनिक के लिए जेनेरिक दवाइयाँ" },
      { name: "इंजेक्शन", text: "क्लिनिक, नर्सिंग होम और अस्पतालों के लिए" },
      { name: "बेबी केयर", text: "आपके काउंटर के लिए शिशु देखभाल उत्पाद" },
    ],
    trade: "केवल थोक बिक्री। मरीज़ों को सीधी बिक्री नहीं।",
  },
  companies: { h2: "जिन कंपनियों की दवाइयाँ हम रखते हैं", more: "…और भी कई कंपनियाँ", ask: "दूसरी कंपनी के बारे में पूछें", pause: "रोकें", play: "चलाएँ", lead: "किसी भी कंपनी पर टैप करें और उसकी दवाइयों के बारे में WhatsApp पर पूछें।", askMsg: "नमस्ते, मुझे इस कंपनी की दवाइयों के बारे में पूछना है:" },
  delivery: {
    h2: "तीन ज़िले, एक सप्लायर",
    lead: "डाल्टेनगंज से पलामू, गढ़वा और लातेहार के मेडिकल स्टोर और क्लिनिक तक डिलीवरी।",
    pick: "आपकी दुकान कहाँ है?",
    order: "ऑर्डर लिखें:",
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
