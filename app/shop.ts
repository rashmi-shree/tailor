// ─────────────────────────────────────────────────────────────
//  Edit this file to update everything shown on the website.
// ─────────────────────────────────────────────────────────────

export const shop = {
  name: "Your Tailor Shop", // TODO: shop name
  tagline: "Alterations & tailoring for every kind of clothing",
  owner: "Master Tailor", // TODO: tailor's name

  // Put the shop photo in the /public folder (e.g. public/shop.jpg)
  // and change this to "/shop.jpg"
  photo: "/shop-placeholder.svg",
  photoAlt: "Front view of the tailor shop",

  // ── SEO / location (VERY important for "near me" searches) ──
  siteUrl: "https://tailor-chi-ten.vercel.app", // TODO: real website address, no trailing slash
  city: "Your City", // TODO
  area: "Your Area", // TODO: neighbourhood / locality
  state: "Your State", // TODO
  postalCode: "000000", // TODO
  country: "IN",
  // optional – get from Google Maps (right-click a place). Leave 0 to skip.
  latitude: 0,
  longitude: 0,
  // other nearby places customers come from
  nearbyAreas: ["Nearby Area 1", "Nearby Area 2", "Nearby Area 3"], // TODO
  priceRange: "₹", // ₹ cheap, ₹₹ medium

  phone: "+91 00000 00000", // TODO: phone number
  whatsapp: "910000000000", // TODO: country code + number, digits only
  email: "", // optional – leave "" to hide
  address: "Shop No. __, Street name, Area, City - PIN", // TODO: address
  mapsLink: "", // optional – Google Maps share link, leave "" to hide
  hours: [
    { days: "Monday – Saturday", time: "10:00 AM – 8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const garments = [
  { name: "Blouse", icon: "👚" },
  { name: "Shirt", icon: "👔" },
  { name: "Pant / Trousers", icon: "👖" },
  { name: "Skirt", icon: "🩱" },
  { name: "Saree", icon: "🥻" },
  { name: "Kurta & Salwar", icon: "🧵" },
  { name: "Dress & Gown", icon: "👗" },
  { name: "Jacket & Coat", icon: "🧥" },
];

export const services = [
  {
    title: "Alterations",
    text: "Too loose, too tight, too long or too short – we fix the fit perfectly.",
  },
  {
    title: "Repairs",
    text: "Torn seams, broken zips, missing buttons, hems and more.",
  },
  {
    title: "Redesign",
    text: "Give old clothes a new look – change necklines, sleeves, patterns.",
  },
  {
    title: "New Stitching",
    text: "Fresh clothes stitched to your measurements.",
  },
];

// Real phrases people type into Google. Shown on the page as plain text.
export const alterationGroups = [
  {
    garment: "Shirt Alteration",
    items: [
      "New shirt size alteration (make a new shirt smaller or bigger)",
      "Reduce shirt size / take in shirt sides",
      "Shirt too tight – loosen or increase size",
      "Shorten or lengthen shirt sleeves",
      "Shirt length shortening",
      "Shirt collar repair and replacement",
      "Shirt button fixing and stitching",
      "Convert full sleeve shirt to half sleeve",
    ],
  },
  {
    garment: "Blouse Alteration",
    items: [
      "Blouse size alteration (loose or tight blouse fitting)",
      "Blouse neck design change – front and back",
      "Blouse sleeve shortening / lengthening",
      "Blouse hook, zip and padding fitting",
      "Blouse stitching to measurements",
      "Old blouse resizing, extra margin opening",
    ],
  },
  {
    garment: "Pant & Trouser Alteration",
    items: [
      "Pant waist reduce / increase",
      "Pant length shortening (hemming)",
      "Jeans alteration and jeans hemming",
      "Make pant slim fit or tapered",
      "Zip replacement and pant repair",
      "Trouser seat and thigh adjustment",
    ],
  },
  {
    garment: "Skirt & Dress Alteration",
    items: [
      "Skirt waist alteration",
      "Skirt length shortening / lengthening",
      "Dress and gown fitting",
      "Lehenga alteration and fitting",
      "Kurti, kurta and salwar alteration",
    ],
  },
  {
    garment: "Saree Services",
    items: [
      "Saree fall and pico stitching",
      "Saree to ready-to-wear stitched saree",
      "Saree blouse stitching",
      "Petticoat stitching and alteration",
    ],
  },
];

export const faqs = [
  {
    q: "Can you alter a new shirt that I just bought?",
    a: "Yes. We alter brand-new shirts all the time – making them smaller, bigger, shorter, or adjusting sleeves and sides for a perfect fit. Bring the shirt along and we will check it while you wear it.",
  },
  {
    q: "Do you alter old clothes?",
    a: "Yes, old or new, it makes no difference. We can resize, repair and redesign old clothes so you can wear them again.",
  },
  {
    q: "What clothes can you alter?",
    a: "Anything – shirt, blouse, pant, jeans, skirt, saree, kurta, salwar, dress, gown, lehenga, jacket and more.",
  },
  {
    q: "How much does alteration cost?",
    a: "The price depends on the work. Simple jobs like hemming or sleeve shortening cost less; resizing needs more time. Call or WhatsApp us a photo of the cloth and we will tell you the price.",
  },
  {
    q: "How long does an alteration take?",
    a: "Small alterations are often ready the same day or the next day. Bigger jobs and new stitching take a few days. Tell us your deadline and we will try our best.",
  },
  {
    q: "Can you make a tight blouse or shirt bigger?",
    a: "If the cloth has extra margin inside the seams we can let it out. If not, we can often add fabric or panels. We will tell you honestly what is possible.",
  },
  {
    q: "Do you stitch new clothes also?",
    a: "Yes. Besides alterations we stitch new blouses, shirts, pants, skirts, kurtas and more, to your measurements.",
  },
];
