import Image from "next/image";
import {
  alterationGroups,
  customerPhotos,
  faqs,
  garments,
  googleRating,
  reviews,
  services,
  shop,
} from "./shop";

const telHref = `tel:${shop.phoneRaw}`;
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
      description: `Tailor shop in ${shop.area}, ${shop.city} (${shop.cityAlt}) for alteration and stitching of new and old clothes – shirt, blouse, pant, skirt, saree, kurti, dress.`,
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
      areaServed: [shop.city, shop.cityAlt, shop.area, ...shop.nearbyAreas],
      ...(shop.mapsLink ? { hasMap: shop.mapsLink } : {}),
      alternateName: [shop.nameLocal, `City Fashion Tailors ${shop.cityAlt}`],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: shop.openingSpec.dayOfWeek,
          opens: shop.openingSpec.opens,
          closes: shop.openingSpec.closes,
        },
      ],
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
            <a href="#shop" className="hover:text-accent">Shop</a>
            <a href="#reviews" className="hover:text-accent">Reviews</a>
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
        <section id="services" className="scroll-mt-16 bg-soft">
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
        <section id="alterations" className="scroll-mt-16 mx-auto max-w-5xl px-5 py-16">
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
        <section id="faq" className="scroll-mt-16 bg-soft">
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

        {/* Shop + photo */}
        <section id="shop" className="scroll-mt-16 mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-center font-serif text-3xl font-bold">
            Visit our tailor shop in {shop.area}, {shop.city}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/70">
            On Outer Ring Road, {shop.area} – serving {shop.nearbyAreas.join(", ")} and
            all of {shop.city} ({shop.cityAlt}).
          </p>
          <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
            <div className="relative mx-auto aspect-[762/915] w-full max-w-sm overflow-hidden rounded-2xl shadow-md md:max-w-none">
              <Image
                src={shop.photo}
                alt={shop.photoAlt}
                fill
                sizes="(min-width: 768px) 480px, 90vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-accent">
                {shop.name}
                <span className="block text-lg font-normal text-foreground/70">
                  {shop.nameLocal}
                </span>
              </h3>
              <p className="text-foreground/80">
                &ldquo;Alteration done here&rdquo; – look for the red{" "}
                <strong>City Fashion Tailors</strong> board on Outer Ring Road,
                just below the Unisex Salon &amp; Spa, above Awesome Fashion.
              </p>
              <address className="not-italic text-foreground/80">{shop.address}</address>
              <ul className="space-y-1 text-foreground/80">
                {shop.hours.map((h) => (
                  <li key={h.days}>
                    <strong>{h.days}:</strong> {h.time}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={telHref}
                  className="rounded-full bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark"
                >
                  📞 Call {shop.phone}
                </a>
                {shop.mapsLink && (
                  <a
                    href={shop.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border-2 border-accent px-6 py-3 font-semibold text-accent hover:bg-accent hover:text-white"
                  >
                    📍 Get directions
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="scroll-mt-16 bg-soft">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className="text-center font-serif text-3xl font-bold">
              What our customers say
            </h2>
            <div className="mt-4 flex flex-col items-center gap-1">
              <div className="flex items-center gap-2">
                <span className="font-serif text-5xl font-bold text-accent">
                  {googleRating.score}
                </span>
                <span aria-hidden className="text-2xl tracking-wider text-amber-500">
                  ★★★★★
                </span>
              </div>
              <p className="text-foreground/70">
                {googleRating.ratings} ratings on Google Maps &middot;{" "}
                {googleRating.writtenReviews} written reviews, all 5-star
              </p>
            </div>

            {/* Featured (longest) review */}
            <div className="mt-10 space-y-5">
              {reviews.slice(0, 1).map((r) => (
                <figure key={r.name} className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
                  <div aria-label={`${r.stars} out of 5 stars`} className="text-xl tracking-wider text-amber-500">
                    {"★".repeat(r.stars)}
                  </div>
                  <blockquote className="mt-3 whitespace-pre-line text-foreground/80">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold">{r.name}</span>
                    <span className="text-foreground/60">
                      {r.badge ? ` · ${r.badge}` : ""} · Google review
                    </span>
                  </figcaption>
                </figure>
              ))}
              <div className="grid gap-5 md:grid-cols-2">
                {reviews.slice(1).map((r) => (
                  <figure key={r.name} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
                    <div aria-label={`${r.stars} out of 5 stars`} className="text-xl tracking-wider text-amber-500">
                      {"★".repeat(r.stars)}
                    </div>
                    <blockquote className="mt-3 flex-1 text-foreground/80">
                      &ldquo;{r.text}&rdquo;
                    </blockquote>
                    <figcaption className="mt-4 text-sm">
                      <span className="font-semibold">{r.name}</span>
                      <span className="text-foreground/60">
                        {r.badge ? ` · ${r.badge}` : ""} · Google review
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
            {shop.mapsLink && (
              <p className="mt-8 text-center">
                <a
                  href={shop.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent underline underline-offset-4"
                >
                  Read all reviews on Google Maps →
                </a>
              </p>
            )}

            <h3 className="mt-14 text-center font-serif text-2xl font-bold">
              Photos shared by a customer
            </h3>
            <p className="mt-1 text-center text-sm text-foreground/60">
              Posted by Krishna Kumar on Google Maps
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {customerPhotos.map((p) => (
                <div key={p.src} className="relative aspect-square overflow-hidden rounded-xl shadow-sm">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 bg-accent text-white">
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
