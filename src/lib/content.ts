// All copy and image references for the site, taken from islandglowtan.com.
// Images live on the original GoDaddy CDN; see src/lib/wsimg-loader.ts.

const IP = "https://img1.wsimg.com/isteam/ip/c501df40-84f4-4a4c-adba-ac7ce429c34a";
const STOCK = "https://img1.wsimg.com/isteam/stock";

export const img = {
  logo: `${IP}/IslandGLOW%20logo%20BK%20BKGD.png`,
  hero: `${STOCK}/9a6d123129b63ce03f8c664d0e9f7f8d488094f507e7255735f1cce4a05946a6`,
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
  email: "admin@islandglowtan.com",
  hours: "08:00 a.m. – 08:00 p.m.",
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

export const priceColumns: { num: string; title: string; note: string; rows: PriceRow[] }[] = [
  {
    num: "I.",
    title: "Session Bundles",
    note: "10 Packs · they NEVER expire!",
    rows: [
      { name: "10 Pack - Level I", detail: "Bask in the warmth of our Lay Down - 20 min MAX [5packs/$55 and 20packs/$160]", price: "$100" },
      { name: "10 Pack - Level II", detail: "Optional face tan in our Lay Down+ - 15 min MAX [5packs/$65 and 20packs/$200]", price: "$120" },
      { name: "10 Pack - Level III", detail: "Vitamin D to-go in this speedy Stand Up - 12 min MAX [5packs/$80 and 20packs/$260]", price: "$140" },
      { name: "10 Pack - Level IV", detail: "Serious sun beams in the Stand Up+ - 7 min MAX [5packs/$85 and 20packs/$280]", price: "$160" },
    ],
  },
  {
    num: "II.",
    title: "30 Days of Sun",
    note: "Unlimited tanning sessions in your bed of choice, expires 30 days from first use. Priced as approximately 5 sessions. If you think you can tan more than 5 times in a month - this is your best value!",
    rows: [
      { name: "Level I", detail: "Unlimited access to our 'Lay Down Bed' [20 min]", price: "$59" },
      { name: "Level II", detail: "Unlimited access to our 'Lay Down Bed+' [15 min]", price: "$69" },
      { name: "Level III", detail: "Unlimited access to our 'Stand Up Booth' [12 min]", price: "$79" },
      { name: "Level IV", detail: "Unlimited access to our 'Stand Up Booth+' [7 min]", price: "$89" },
    ],
  },
  {
    num: "III.",
    title: "The Blush Bed",
    note: "UV Light with Red Light benefits, working in harmony to stimulate oxygen production, increase blood flow, boost your melanin and vitamin D - all while providing you with a gentler tanning experience!",
    rows: [
      { name: "Drop In", price: "$17" },
      { name: "Unlimited", price: "$74/month" },
      { name: "10 Pack", detail: "[5packs/$70 and 20packs/$220]", price: "$130" },
    ],
  },
];

export const sprayPrices: PriceRow[] = [
  { name: "Single Treatment", detail: "One Verspa® Pro Sunless Treatment", price: "$45" },
  { name: "2-Pack of Sprays", detail: "Buy 2 Spray Tans and save!", price: "$75" },
  { name: "3-Pack", detail: "Buy more, save even more!", price: "$99" },
  { name: "Add-ons", detail: 'Legs Only or Face Only $19 · "Double-Dark" Bronze Only Spray $19 · Pre/Post Spray Treatments $10' },
];

export const sprayBookingHref =
  "mailto:admin@islandglowtan.com?subject=I%20NEED%20A%20SPRAY%20TAN&body=Please%20include%20your%20full%20name%20and%20desired%20date%20%26%20time%20of%20your%20Sunless%20Session.%0A%0AWe%20will%20get%20back%20to%20you!%20Chat%20soon.";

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
