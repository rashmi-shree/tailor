// ─────────────────────────────────────────────────────────────
//  Edit this file to update everything shown on the website.
// ─────────────────────────────────────────────────────────────

export const shop = {
  name: "City Fashion Tailor",
  nameLocal: "ಸಿಟಿ ಫ್ಯಾಷನ್ ಟೈಲರ್", // name in Kannada (helps local searches)
  tagline: "Alterations & tailoring for every kind of clothing",
  owner: "Ramu",

  // Shop photo lives in /public/shop.jpg
  photo: "/shop.jpg",
  photoAlt:
    "City Fashion Tailors – alteration done here – shop front on Outer Ring Road, Banashankari, Bengaluru",

  // ── SEO / location (VERY important for "near me" searches) ──
  siteUrl: "https://tailor-chi-ten.vercel.app", // change when you buy a custom domain
  city: "Bengaluru",
  cityAlt: "Bangalore", // people also search this spelling
  area: "Banashankari",
  state: "Karnataka",
  postalCode: "560085",
  country: "IN",
  latitude: 12.9248248,
  longitude: 77.550594,
  // other nearby places customers come from
  nearbyAreas: [
    "Outer Ring Road",
    "Banashankari 3rd Stage",
    "Kathriguppe",
    "Hosakerehalli",
    "Padmanabhanagar",
    "Girinagar",
    "Kumaraswamy Layout",
    "Jayanagar",
  ],
  priceRange: "₹₹",

  phone: "+91 99723 17535",
  phoneRaw: "+919972317535",
  whatsapp: "919972317535", // country code + number, digits only
  email: "", // optional – leave "" to hide
  address:
    "322, Outer Ring Rd, Phase 3, Banashankari, Bengaluru, Karnataka 560085",
  mapsLink:
    "https://www.google.com/maps/place/City+Fashion+Tailor/@12.9249141,77.5507017,20z/data=!4m8!3m7!1s0x3bae3e3207af7ddf:0xe2e6766d94fbe223!8m2!3d12.9248248!4d77.550594!9m1!1b1!16s%2Fg%2F12632mx1r",
  hours: [
    { days: "Saturday – Thursday", time: "8:30 AM – 9:00 PM" },
    { days: "Friday", time: "Closed" },
  ],
  // used for Google (machine readable)
  openingSpec: {
    dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "08:30",
    closes: "21:00",
  },
};

// Google Maps rating, checked on 9 Dec 2026: 8 x 5-star + 2 x 4-star = 4.8 from 10 ratings.
// Update these numbers if the rating changes. Only shown in the page text,
// NOT in search-result markup (Google ignores self-added star ratings).
export const googleRating = {
  score: "4.8",
  ratings: 10,
  writtenReviews: 5,
};

// Real reviews from the shop's Google Maps listing – text copied word for word.
export const reviews = [
  {
    name: "VSR",
    badge: "Local Guide",
    stars: 5,
    text: `As a man, one should find a tailor who understands his needs and preferences and Ramu plays that role for me.

Ramu has about 6 tailors working for him. They work on the basement of the building you can see on street view.

I have gotten all sorts of alterations done-
Shirts- length shortening, tapering, cuff shortening.
Pants- tapering, length shortening, waist tapering.
He's great at suggesting the right measurement for the right clothes based on the occassion.

He's 2x more expensive than your usual roadside tailor but he justifies the price fully. Once you wear something he has tailored, you'll not complain about the amount you paid.

He's off on a Friday as opposed to Sunday.
If you have any sort of alterations to be done- formals, casuals, lounge wear and everything else in between, this is the guy to trust.`,
  },
  {
    name: "Chethan Sharma",
    badge: "Local Guide",
    stars: 5,
    text: "They are hands down the best alteration tailors in this part of the City. Very reliable & timely in their work.",
  },
  {
    name: "Krishna Kumar",
    badge: "",
    stars: 5,
    text: "Fantastic work by Ramu & Prasad on the alteration job – very professional and precise!",
  },
  {
    name: "V B",
    badge: "Local Guide",
    stars: 5,
    text: "Extremely professional service. Very skilled tailor who understood the requirements and did a super perfect job.",
  },
  {
    name: "K G K MURTHY",
    badge: "Local Guide",
    stars: 5,
    text: "Good place for alteration of clothes.",
  },
];

// Photos shared by customers on Google Maps (Krishna Kumar's review).
export const customerPhotos = [
  { src: "/images/customer-1.jpg", alt: "Black Levi's jeans after alteration at City Fashion Tailor" },
  { src: "/images/customer-2.jpg", alt: "Black slim-fit jeans altered at City Fashion Tailor, Banashankari" },
  { src: "/images/customer-3.jpg", alt: "Grey jeans waist and length alteration by City Fashion Tailor" },
  { src: "/images/customer-4.jpg", alt: "Blue jeans neatly altered at City Fashion Tailor Bengaluru" },
];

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
