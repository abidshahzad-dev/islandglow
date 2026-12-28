// All copy and image references for the site, taken from islandglowtan.com.
// Images live on the original GoDaddy CDN; see src/lib/wsimg-loader.ts.

const IP = "https://img1.wsimg.com/isteam/ip/c501df40-84f4-4a4c-adba-ac7ce429c34a";
const STOCK = "https://img1.wsimg.com/isteam/stock";

export const img = {
  logo: `${IP}/IslandGLOW%20logo%20BK%20BKGD.png`,
  bedLights: `${STOCK}/WkYj81e`,
  versaSpa: `${IP}/VersaSpa_0139-scaled.jpeg`,
  versaBooth: `${IP}/blob-0052.png`,
  productsWoman: `${IP}/blob-0001.png`,
  pool: `${STOCK}/2000`,
  bedWoman: `${IP}/blob-0035.png`,
  beachHat: `${IP}/blob-0056.png`,
  sprayGuide: `${IP}/howtospraytan.png`,
};

export const business = {
  name: "Island Glow Tanning Studio",
  address: "5108 50th Ave, Leduc, Alberta T9E6V4",
  phone: "780-986-3020",
  phoneHref: "tel:+17809863020",
  email: "Islandglowtanningsalon@gmail.com",
  hours: [
    { days: "Monday – Thursday", short: "Mon – Thu", time: "9:00 AM – 8:00 PM" },
    { days: "Friday", short: "Fri", time: "9:00 AM – 7:00 PM" },
    { days: "Saturday", short: "Sat", time: "10:00 AM – 5:00 PM" },
    { days: "Sunday", short: "Sun", time: "11:00 AM – 4:00 PM" },
  ],
  closed: "Closed Holidays",
  facebook: "https://www.facebook.com/174297564333499",
  instagram: "https://www.instagram.com/islandglowtan.leduc",
  directions: "https://maps.google.com/?q=5108+50th+Ave,+Leduc,+Alberta",
  mapEmbed:
    "https://maps.google.com/maps?q=5108%2050th%20Ave%2C%20Leduc%2C%20Alberta%20T9E6V4&z=15&output=embed",
};

export const nav = [
  { href: "#uv", label: "UV Tanning" },
  { href: "#sunless", label: "Sunless" },
  { href: "#prices", label: "Price Menu" },
  { href: "#products", label: "Products" },
  { href: "#story", label: "Our Story" },
];

export const services = [
  {
    title: "UV Tanning",
    image: img.bedLights,
    alt: "Glowing tanning bed lights",
    text: "We offer 4 levels of tanning and a unique Blush Bed to get your perfect glow! We have lay down AND stand up UV options so you can tan comfortably and achieve full, well-developed, EVEN colour!",
  },
  {
    title: "Sunless Tanning",
    image: img.versaSpa,
    alt: "VersaSpa Pro sunless spray booth",
    text: "The VERSASPA® Pro is the latest breakthrough in heated, sunless spray tanning! A quick, automated, voice controlled, private spray booth that provides a BEAUTIFUL sunless tan!",
  },
  {
    title: "Skincare Products",
    image: img.productsWoman,
    alt: "Salon tanning lotions and skincare products",
    text: "We stock salon quality New Sunshine® tanning products and MORE! You'll find a great selection of lotions in store, to maximize your UV sessions and enhance your skincare routine.",
  },
  {
    title: "VIP Client Care",
    image: img.pool,
    alt: "Relaxing poolside",
    text: "Our Smart Tan® Certified staff want you to have a relaxed and enjoyable experience every time you visit us. Your satisfaction is our priority. Always sunshine & smiles at Island Glow!",
  },
];

export const beds = [
  { level: "Level I", name: "Lay Down Bed", tag: "The 'Classic' Bed", time: "20 min max", bulbs: "32x100 watt bulbs", image: `${IP}/Screenshot_20210211-120246_Chrome.jpg` },
  { level: "Level II", name: "Lay Down Bed+", tag: "Lay down bed w/ face tan", time: "15 min max", bulbs: "32x120 watt bulbs", image: `${IP}/Screenshot_20210211-120311_Chrome.jpg` },
  { level: "Level III", name: "Stand Up Booth", tag: "High intensity unit", time: "12 min max", bulbs: "48x160 watt bulbs", image: `${IP}/Screenshot_20210211-120345_Chrome.jpg` },
  { level: "Level IV", name: "Stand Up Booth+", tag: "Most powerful unit in Leduc!", time: "7 min max", bulbs: "60x250 watt bulbs", image: `${IP}/Screenshot_20210211-120422_Chrome.jpg` },
  { level: "Blush", name: "The Blush Bed", tag: "The only Blush Bed in Leduc!", time: "20 min max", bulbs: "UV and Red Light in harmony", image: `${IP}/cr%3Dw_570%2Ch_285.jpeg` },
];

export type PriceRow = { name: string; detail?: string; price?: string };

// ── Island Glow Premium price menu ──────────────────────────────────────────

/** Session packs, in the order the price menu shows them. */
export const packSizes = ["Single", "5-pack", "10-pack", "20-pack"] as const;

export type PackTier = {
  name: string;
  detail: string;
  /** One price per entry in packSizes. */
  prices: [string, string, string, string];
};

/** 1. UV tanning */
export const uvTiers: PackTier[] = [
  { name: "Level I", detail: "Lay down · 20 min max", prices: ["$18.99", "$75.99", "$132.99", "$249.99"] },
  { name: "Level II", detail: "Lay down with face tan · 15 min max", prices: ["$21.99", "$87.99", "$153.99", "$289.99"] },
  { name: "Level III", detail: "Stand up · 12 min max", prices: ["$24.99", "$99.99", "$174.99", "$329.99"] },
  { name: "Level IV", detail: "Sun Capsule · high speed stand up · 7 min max", prices: ["$27.99", "$109.99", "$194.99", "$369.99"] },
];

/** 2. 30 Days of Glow: UV tanning packages */
export const monthlyPrices: PriceRow[] = [
  { name: "Level I 30-day", detail: "Lay down · 20 min max", price: "$89.99" },
  { name: "Level II 30-day", detail: "Lay down with face tan · 15 min max", price: "$99.99" },
  { name: "Level III 30-day", detail: "Stand up · 12 min max", price: "$114.99" },
  { name: "Level IV 30-day", detail: "Sun Capsule · 7 min max", price: "$129.99" },
];

/** 3. Blush Bed Red Light Therapy, lay down, 20 min max */
export const blushPrices: PriceRow[] = [
  { name: "First session introductory offer", detail: "New to red light?", price: "$12.99" },
  { name: "Regular single session", price: "$24.99" },
  { name: "5-pack", price: "$99.99" },
  { name: "10-pack", price: "$174.99" },
  { name: "20-pack", price: "$329.99" },
];

/** 4. Spray tanning / VersaSpa */
export const sprayPrices: PriceRow[] = [
  { name: "Single", detail: "One VersaSpa® Pro Sunless Treatment", price: "$51.99" },
  { name: "2-pack", detail: "Buy 2 Spray Tans and save!", price: "$93.99" },
  { name: "3-pack", detail: "Buy more, save even more!", price: "$131.99" },
  { name: "Face or legs", price: "$26.99" },
  { name: "Double-Dark / Double Dip upgrade", detail: "Any stand up booth", price: "$23.99" },
  { name: "Pre/post treatment", price: "$15.99" },
];

/** Lowest regular single-session price, for the drop-in line. */
export const dropInFrom = "$18.99";

export const sprayBookingHref =
  `mailto:${business.email}?subject=I%20NEED%20A%20SPRAY%20TAN&body=Please%20include%20your%20full%20name%20and%20desired%20date%20%26%20time%20of%20your%20Sunless%20Session.%0A%0AWe%20will%20get%20back%20to%20you!%20Chat%20soon.`;

export const tips = [
  {
    num: "i.",
    title: "Shower before!",
    image: `${STOCK}/108111`,
    alt: "Alarm clock",
    text: "Shower, shave, exfoliate at least 12 hours prior to your spray. Moisturize regularily leading up to your appointment! Don't wear any perfume, deoderant or lotion the day of your spray!",
  },
  {
    num: "ii.",
    title: "Essential Accessories",
    image: `${IP}/XCLEAN-1.jpg`,
    alt: "Sole protectors",
    text: "Use the hairnet, sole protectors and barrier cream as directed. This keeps your hair neatly contained, a safer surface to stand on, and eliminates unwanted colour on our hands and feet.",
  },
  {
    num: "iii.",
    title: "Dark Loose Clothing",
    image: `${STOCK}/yr3Ww45`,
    alt: "Dark loose clothing",
    text: "Oversized, dark clothing is best post spray! Avoiding putting undergarments back on if you can, and any unnecessary contact with your skin will result in most flawless results.",
  },
  {
    num: "iv.",
    title: "Let it Set",
    image: img.pool,
    alt: "Relaxing poolside",
    text: "Spray Tan and CHILL! The best thing to do after a spray tan is absolutely NOTHING! Go home and just let your beautiful glow develop. Rinse (no soap) AFTER 4-6 hours and ta-da!!!... hello golden GLOW!",
  },
];

export const faqs = [
  {
    q: "What is a spray tan?",
    a: "Sunless spray tanning is the spray/mist application of sunless tanning solution to your body. When applied, DHA (the active ingredient in sunless tanning solution) reacts with the proteins in the skin's superficial layer to form a golden brown colour. Your skin begins to darken 2 to 3 hours after application and reaches its peak colour within 24 hours. The colour will gradually fade through natural exfoliation, just like a tan from the sun.",
  },
  {
    q: "How long will my spray tan last?",
    a: "A spray tan can last anywhere from 4-7 days depending on prep, aftercare and environmental stressors. Allowing your spray tan to develop, using appropriate tan extending products and practices will uphold your tan, while things like swimming, showering, shaving, and exfoliating will fade your glow more quickly. The best days of your spray tan are days 2 through 4, so plan your tan accordingly!",
  },
  {
    q: "When will I see results?",
    a: "The actual spray tan session takes only a few minutes. After the spray your colour gradually develops over the next 4-6 hours. You can then rinse and expect your fullest, most vibrant tan the following day!",
  },
];

export const brands = [
  { image: `${IP}/2017_CurrentSydneyLogo_stacked.png`, alt: "Australian Gold" },
  { image: `${IP}/CT_logo_grad_stacked.jpg`, alt: "California Tan" },
  { image: `${IP}/desskin.jpeg`, alt: "Designer Skin" },
  { image: `${IP}/Screenshot_20210221-183629_Drive.jpg`, alt: "Mine, Koffee Beauty, Hempz" },
];
