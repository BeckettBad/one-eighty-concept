/* Homepage sections, revision pass 2 (2026-07-05).
   Changes: new hero with centered wordmark, continuous paper background (no banded
   blocks), copy cut to the words that matter, designer index added, captions centered.
   Style rules: no em dashes, never "genuine/genuinely". */

import { Reveal, ShoppableRoom, Newsletter, type Spot } from "./interactive";

/* Plain <img> tags don't get the Next basePath automatically, so prefix here */
const img = (f: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${f}`;

/* 1. HERO. The introduction their current site never gives.
   One in-store photograph, the wordmark centered over it, nothing else. */
export function Hero() {
  return (
    <section className="relative h-screen min-h-[620px] overflow-hidden">
      <img
        src={img("hero.jpg")}
        alt="180 the Store, 180 Duane Street, Tribeca"
        className="hero-img absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/25" />
      <div className="grain absolute inset-0" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
        <p className="hero-line label !text-white/75" style={{ animationDelay: "1.1s" }}>
          Tribeca · Amagansett
        </p>
        <h1
          className="hero-line mt-6 font-serif text-[clamp(4.5rem,14vw,10rem)] leading-none tracking-[0.28em]"
          style={{ animationDelay: "0.5s", textShadow: "0 2px 40px rgba(26,24,23,0.45)" }}
        >
          180
        </h1>
        <p
          className="hero-line mt-2 label !text-white/90 !tracking-[0.5em]"
          style={{ animationDelay: "0.8s" }}
        >
          The Store
        </p>
        <p className="hero-line mt-10 max-w-xs font-serif text-lg italic text-white/85 md:max-w-none" style={{ animationDelay: "1.4s" }}>
          A rotating gallery of clothing, objects, and craft.
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-8 flex justify-center">
        <div className="hero-line h-12 w-px bg-white/50" style={{ animationDelay: "2s" }} />
      </div>
    </section>
  );
}

/* 2. DESIGNER INDEX. The roster is the argument; let the names carry it. */
const designers = [
  "Kapital", "Visvim", "Comme des Garçons", "Dries Van Noten", "Junya Watanabe",
  "Guidi", "Evan Kinori", "Jan Jan Van Essche", "John Alexander Skelton",
  "Naoto Fukasawa", "Frama", "Chimala", "Taiga Takahashi", "Suzusan",
];

export function DesignerIndex() {
  return (
    <section id="designers" className="mx-auto max-w-4xl px-6 pt-section text-center">
      <Reveal>
        <p className="label">Under one roof</p>
        <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-2 font-serif text-xl leading-relaxed text-ink md:gap-x-8 md:text-2xl">
          {designers.map((d) => (
            <li key={d} className="whitespace-nowrap">
              {d}
            </li>
          ))}
        </ul>
        <p className="label mt-8">and forty more</p>
      </Reveal>
    </section>
  );
}

/* 3. NOW AT 180. Swapping the residency is a content edit: this object, three images. */
const residency = {
  designer: "Evan Kinori",
  dates: "Through July 26",
  place: "San Francisco",
  story:
    "Pattern-first garments in small runs of naturally dyed cloth. The SS26 collection " +
    "lands at Duane Street fresh from Paris: sumi ink cottons, washi weaves, kakishibu overdyes.",
};

export function NowAt180() {
  return (
    <section id="now-at-180" className="mx-auto max-w-7xl px-6 py-section">
      <Reveal>
        <div className="flex items-baseline justify-between border-b border-hairline pb-4">
          <p className="label">Now installed</p>
          <p className="label">{residency.dates}</p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="group aspect-[4/5] overflow-hidden">
              <img
                src={img("now-wide.jpg")}
                alt={`${residency.designer} at 180 the Store`}
                className="card-img h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col justify-between md:col-span-5 md:pl-6">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl">{residency.designer}</h2>
              <p className="label mt-3">{residency.place}</p>
              <p className="mt-8 max-w-sm text-sm leading-7 text-faint">{residency.story}</p>
              <a href="#" className="label mt-10 inline-block border-b border-ink pb-1 !text-ink">
                Shop the installation
              </a>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4">
              <img src={img("now-detail-1.jpg")} alt="Cloth detail" className="aspect-square w-full object-cover" />
              <img src={img("now-detail-2.jpg")} alt="At the loom" className="aspect-square w-full object-cover" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* 4. RESIDENCY ARCHIVE. Static centered grid, no horizontal scroll anywhere. */
const archive = [
  { img: "archive-1.jpg", name: "POJ Studio", note: "Kintsugi, Fall" },
  { img: "archive-2.jpg", name: "Cadis", note: "Lighting, Summer" },
  { img: "archive-3.jpg", name: "Taiga Takahashi", note: "Winter" },
  { img: "archive-4.jpg", name: "Frama", note: "May" },
  { img: "archive-5.jpg", name: "Horisaki", note: "Spring" },
  { img: "archive-6.jpg", name: "Suzusan", note: "Shibori" },
];

export function Archive() {
  return (
    <section className="py-section">
      <Reveal className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="font-serif text-3xl">The residencies</h2>
        <p className="mt-3 text-sm text-faint">
          Every few weeks a designer rebuilds the front of the store. A partial record.
        </p>
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-6 md:grid-cols-3">
        {archive.map((a) => (
          <figure key={a.name} className="group">
            <div className="aspect-[3/4] overflow-hidden">
              <img src={img(a.img)} alt={a.name} className="card-img h-full w-full object-cover" />
            </div>
            <figcaption className="mt-4 text-center">
              <p className="font-serif text-lg">{a.name}</p>
              <p className="label mt-1">{a.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* 5. COLLECTION FLOOR */
const products = [
  { img: "product-1.jpg", maker: "Evan Kinori", name: "Zip Jacket, Sumi Ink Cotton", price: "$685" },
  { img: "product-2.jpg", maker: "Chez Vidalenc", name: "Harris Tweed Blazer", price: "$1,240" },
  { img: "product-3.jpg", maker: "Boboutic", name: "Cashmere and Silk Polo", price: "$590" },
  { img: "product-4.jpg", maker: "Prounis", name: "Emerald Drop Earrings", price: "$3,800" },
  { img: "product-5.jpg", maker: "Christian Peau", name: "Hand-Sewn Leather Bag", price: "$1,150" },
  { img: "product-6.jpg", maker: "Tarvas", name: "Explorer Low, Brown", price: "$295" },
  { img: "product-7.jpg", maker: "Oliver Gustav", name: "Round Aluminum Vase", price: "$420" },
  { img: "product-8.jpg", maker: "Suzusan", name: "Shibori Dyed Scarf", price: "$385" },
];

export function Collection() {
  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-section">
      <Reveal>
        <div className="flex items-baseline justify-between border-b border-hairline pb-4">
          <h2 className="font-serif text-3xl">On the floor</h2>
          <a href="#" className="label !text-ink">View all</a>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-4">
        {products.map((p) => (
          <a key={p.name} href="#" className="group block text-center">
            <div className="aspect-[4/5] overflow-hidden bg-white">
              <img src={img(p.img)} alt={`${p.maker} ${p.name}`} className="card-img h-full w-full object-cover" />
            </div>
            <p className="label mt-5">{p.maker}</p>
            <p className="mt-1 font-serif text-base leading-snug">{p.name}</p>
            <p className="mt-1 text-xs text-faint">{p.price}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

/* 6. OBJECT STORY. The one dark room in the gallery. */
export function ObjectStory() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl md:grid-cols-2">
        <div className="overflow-hidden">
          <img
            src={img("object.jpg")}
            alt="Kintsugi repair in progress"
            className="h-full w-full object-cover"
          />
        </div>
        <Reveal className="flex flex-col items-center justify-center px-6 py-24 text-center md:px-16">
          <p className="label !text-paper/50">The way things are made</p>
          <blockquote className="mt-8 max-w-md font-serif text-2xl leading-relaxed md:text-3xl">
            "It's not about price point. It's about the story behind it, and the way it was
            designed."
          </blockquote>
          <p className="mt-6 text-sm text-paper/60">Denise Williamson, founder</p>
        </Reveal>
      </div>
    </section>
  );
}

/* 7. SHOPPABLE ROOM */
const spots: Spot[] = [
  { x: 22, y: 62, name: "Screen, Cane and Oak", maker: "Frama", price: "$2,900" },
  { x: 55, y: 78, name: "Daybed, Natural Linen", maker: "Frama", price: "$3,450" },
  { x: 78, y: 55, name: "Stoneware Fruit Bowl", maker: "Kosi Hidama", price: "$260" },
];

export function Room() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-section">
      <Reveal>
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label">Home and furniture</p>
            <h2 className="mt-4 font-serif text-3xl leading-snug">
              If it is in the room, it is for sale.
            </h2>
            <p className="mt-5 text-sm text-faint">Touch a marker.</p>
          </div>
          <div className="md:col-span-8">
            <ShoppableRoom img={img("room.jpg")} spots={spots} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* 8. EVENTS. One slim centered band. */
export function Events() {
  return (
    <section id="events" className="mx-auto max-w-3xl px-6 py-section text-center">
      <Reveal>
        <p className="label">Events</p>
        <h2 className="mt-5 font-serif text-3xl leading-snug">
          Every residency opens with an evening.
        </h2>
        <div className="mt-10 border-y border-hairline py-8">
          <p className="font-serif text-xl">Evan Kinori, closing evening</p>
          <p className="mt-2 text-sm text-faint">Friday July 24, 6 to 8 pm · 180 Duane Street</p>
        </div>
        <div className="mt-8 flex justify-center">
          <Newsletter center />
        </div>
      </Reveal>
    </section>
  );
}

/* 9. VISIT */
export function Visit() {
  const stores = [
    {
      img: "visit-tribeca.jpg",
      name: "Tribeca",
      addr: "180 Duane Street, New York",
      hours: "Tue to Sat 11 to 6 · Sun 12 to 5",
    },
    {
      img: "visit-amagansett.jpg",
      name: "Amagansett",
      addr: "303 Main Street, Amagansett",
      hours: "Daily 10 to 5 in season",
    },
  ];
  return (
    <section id="visit" className="mx-auto max-w-7xl px-6 py-section">
      <Reveal>
        <div className="grid gap-10 md:grid-cols-2">
          {stores.map((s) => (
            <div key={s.name} className="group text-center">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={img(s.img)} alt={`180 the Store, ${s.name}`} className="card-img h-full w-full object-cover" />
              </div>
              <h3 className="mt-6 font-serif text-2xl">{s.name}</h3>
              <p className="mt-2 text-sm text-faint">{s.addr}</p>
              <p className="mt-1 text-sm text-faint">{s.hours}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* 10. ABOUT. One sentence between two photographs. */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 pb-section">
      <div className="grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <img src={img("about-denise.jpg")} alt="Denise Williamson" className="w-full" />
        </div>
        <Reveal className="text-center md:col-span-6">
          <p className="font-serif text-2xl leading-relaxed">
            After twenty years launching designers through her PR firm, Denise Williamson
            built the store she wanted for them: a gallery where the makers hang the show.
          </p>
          <a href="#" className="label mt-8 inline-block border-b border-ink pb-1 !text-ink">
            The full story
          </a>
        </Reveal>
        <div className="hidden md:col-span-3 md:block">
          <img src={img("about-texture.jpg")} alt="Afternoon light at 180" className="w-full" />
        </div>
      </div>
    </section>
  );
}

/* 11. FOOTER */
export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-xl tracking-[0.35em]">1 8 0</p>
            <p className="mt-4 text-sm text-faint">One email when the room changes.</p>
            <div className="mt-5">
              <Newsletter />
            </div>
          </div>
          <div className="md:col-span-2">
            <p className="label">Shop</p>
            <ul className="mt-4 space-y-2 text-sm text-faint">
              <li>New arrivals</li>
              <li>Designers</li>
              <li>Home</li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="label">The store</p>
            <ul className="mt-4 space-y-2 text-sm text-faint">
              <li>Now at 180</li>
              <li>Events</li>
              <li>About</li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="label">Say hello</p>
            <ul className="mt-4 space-y-2 text-sm text-faint">
              <li>@180thestore</li>
              <li>shop@180thestore.com</li>
              <li>(212) 226-5506</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-4 border-t border-hairline pt-6">
          <p className="text-xs text-faint">© 2026 180 the Store</p>
          <p className="text-xs text-faint">Concept by Beckett Badertscher</p>
        </div>
      </div>
    </footer>
  );
}
