import Image from "next/image";
import { alterationGroups, faqs, garments, services, shop } from "./shop";

const telHref = `tel:${shop.phone.replace(/[^+\d]/g, "")}`;
const waHref = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(
  "Hello, I would like to get a cloth altered."
)}`;

const photoUrl = `${shop.siteUrl}${shop.photo}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "ClothingStore"],
      "@id": `${shop.siteUrl}/#business`,
      name: shop.name,
      description: `Tailor shop in ${shop.area}, ${shop.city} for alteration and stitching of new and old clothes – shirt, blouse, pant, skirt, saree, kurti, dress.`,
      url: shop.siteUrl,
      image: photoUrl,
      telephone: shop.phone,
      ...(shop.email ? { email: shop.email } : {}),
      priceRange: shop.priceRange,
      address: {
        "@type": "PostalAddress",
        streetAddress: shop.address,
        addressLocality: shop.city,
        addressRegion: shop.state,
        postalCode: shop.postalCode,
        addressCountry: shop.country,
      },
      ...(shop.latitude
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: shop.latitude,
              longitude: shop.longitude,
            },
          }
        : {}),
      areaServed: [shop.city, shop.area, ...shop.nearbyAreas],
      ...(shop.mapsLink ? { hasMap: shop.mapsLink } : {}),
      openingHours: ["Mo-Sa 10:00-20:00"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Tailoring and alteration services",
        itemListElement: alterationGroups.map((g) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: g.garment },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-soft bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-serif text-xl font-bold text-accent">
            {shop.name}
          </a>
          <nav className="hidden gap-6 text-sm font-medium sm:flex">
            <a href="#services" className="hover:text-accent">Services</a>
            <a href="#alterations" className="hover:text-accent">Alterations</a>
            <a href="#faq" className="hover:text-accent">FAQ</a>
            <a href="#shop" className="hover:text-accent">Our Shop</a>
            <a href="#contact" className="hover:text-accent">Contact</a>
          </nav>
          <a
            href={telHref}
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            Call Now
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="bg-soft">
          <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-24">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Tailor in {shop.area}, {shop.city}
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">
              We alter anything.
              <br />
              <span className="text-accent">Old or new.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-foreground/80">
              Shirt, blouse, pant, skirt, saree, kurti, dress – new or old
              clothes, bring any cloth and we will alter it to fit you
              perfectly. Size too big? Too tight? Too long? We fix it.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={telHref}
                className="w-full rounded-full bg-accent px-7 py-3 font-semibold text-white hover:bg-accent-dark sm:w-auto"
              >
                📞 Call {shop.phone}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border-2 border-accent px-7 py-3 font-semibold text-accent hover:bg-accent hover:text-white sm:w-auto"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        {/* Garments */}
        <section className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-center font-serif text-3xl font-bold">
            What we tailor
          </h2>
          <p className="mt-2 text-center text-foreground/70">
            If you can wear it, we can alter it.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {garments.map((g) => (
              <li
                key={g.name}
                className="rounded-2xl border border-soft bg-white p-5 text-center shadow-sm"
              >
                <div className="text-4xl">{g.icon}</div>
                <h3 className="mt-2 font-semibold">{g.name}</h3>
              </li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section id="services" className="bg-soft">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className="text-center font-serif text-3xl font-bold">
              Our services
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {services.map((s) => (
                <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-xl font-bold text-accent">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-foreground/80">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular alterations */}
        <section id="alterations" className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-center font-serif text-3xl font-bold">
            Clothes alteration in {shop.city} – shirt, blouse, pant &amp; more
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/70">
            Bought a new shirt that doesn&apos;t fit? Have an old blouse that is
            loose? We do all types of alteration and stitching work.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {alterationGroups.map((g) => (
              <div key={g.garment} className="rounded-2xl border border-soft bg-white p-6 shadow-sm">
                <h3 className="font-serif text-xl font-bold text-accent">{g.garment}</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-foreground/80">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-soft">
          <div className="mx-auto max-w-3xl px-5 py-16">
            <h2 className="text-center font-serif text-3xl font-bold">
              Frequently asked questions
            </h2>
            <div className="mt-8 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-xl bg-white p-5 shadow-sm">
                  <summary className="cursor-pointer list-none font-semibold marker:hidden">
                    <h3 className="inline">{f.q}</h3>
                  </summary>
                  <p className="mt-3 text-foreground/80">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Shop photo */}
        <section id="shop" className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-center font-serif text-3xl font-bold">
            Visit our tailor shop in {shop.area}, {shop.city}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/70">
            Serving {shop.area}, {shop.nearbyAreas.join(", ")} and all of{" "}
            {shop.city}.
          </p>
          <div className="relative mt-8 aspect-[3/2] w-full overflow-hidden rounded-2xl shadow-md">
            <Image
              src={shop.photo}
              alt={shop.photoAlt}
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
              unoptimized={shop.photo.endsWith(".svg")}
              priority={false}
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-accent text-white">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className="text-center font-serif text-3xl font-bold">
              Contact us
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="space-y-4">
                <p>
                  <span className="block text-sm uppercase tracking-wider text-white/70">
                    Phone
                  </span>
                  <a href={telHref} className="text-2xl font-semibold underline-offset-4 hover:underline">
                    {shop.phone}
                  </a>
                </p>
                <p>
                  <span className="block text-sm uppercase tracking-wider text-white/70">
                    WhatsApp
                  </span>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    Chat with us
                  </a>
                </p>
                {shop.email && (
                  <p>
                    <span className="block text-sm uppercase tracking-wider text-white/70">
                      Email
                    </span>
                    <a href={`mailto:${shop.email}`} className="font-semibold underline-offset-4 hover:underline">
                      {shop.email}
                    </a>
                  </p>
                )}
                <p>
                  <span className="block text-sm uppercase tracking-wider text-white/70">
                    Address
                  </span>
                  <address className="font-semibold not-italic">{shop.address}</address>
                </p>
                {shop.mapsLink && (
                  <a
                    href={shop.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full bg-white px-5 py-2 font-semibold text-accent hover:bg-soft"
                  >
                    📍 Open in Google Maps
                  </a>
                )}
              </div>
              <div>
                <span className="block text-sm uppercase tracking-wider text-white/70">
                  Opening hours
                </span>
                <ul className="mt-2 space-y-2">
                  {shop.hours.map((h) => (
                    <li key={h.days} className="flex justify-between border-b border-white/20 pb-2">
                      <span>{h.days}</span>
                      <span className="font-semibold">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground py-6 text-center text-sm text-white/70">
        © {shop.name}. All rights reserved.
      </footer>
    </>
  );
}
