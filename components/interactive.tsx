"use client";

/* Client-side pieces only: scroll reveal, nav scroll state, room hotspots.
   Everything else stays server-rendered. */

import { useEffect, useRef, useState } from "react";

/* Wraps a section child; adds .is-in when it enters the viewport */
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

/* Nav: transparent over the hero, solid paper after scroll */
export function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["Shop", "Designers", "Now at 180", "Events", "About", "Visit"];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "bg-paper/95 text-ink border-b border-hairline backdrop-blur" : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* The hero carries the centered wordmark; the nav one appears only after scroll */}
        <a
          href="#"
          className={`font-serif text-xl tracking-[0.35em] transition-opacity duration-500 ${
            solid ? "opacity-100" : "opacity-0"
          }`}
        >
          1 8 0
          <span className="ml-3 align-middle text-[0.65rem] font-sans tracking-[0.22em] uppercase opacity-70">
            the store
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/\s/g, "-")}`}
              className="text-[0.7rem] tracking-[0.18em] uppercase opacity-80 transition-opacity hover:opacity-100"
            >
              {l}
            </a>
          ))}
          <a href="#" aria-label="Cart" className="text-[0.7rem] tracking-[0.18em] uppercase opacity-80">
            Cart (0)
          </a>
        </nav>
      </div>
    </header>
  );
}

/* Shoppable room: hotspot dots that open a small product card */
export type Spot = { x: number; y: number; name: string; maker: string; price: string };

export function ShoppableRoom({ img, spots }: { img: string; spots: Spot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="relative overflow-hidden">
      <img src={img} alt="A composed room at 180 the Store" className="w-full" />
      {spots.map((s, i) => (
        <div key={i} className="absolute" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
          <button
            aria-label={`View ${s.name}`}
            onClick={() => setOpen(open === i ? null : i)}
            className="flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-ink shadow-md transition-transform duration-300 hover:scale-110"
          >
            <span className="text-xs leading-none">{open === i ? "×" : "+"}</span>
          </button>
          {open === i && (
            <div className="absolute left-1/2 top-4 z-10 w-44 -translate-x-1/2 border border-hairline bg-paper p-3 text-left shadow-lg">
              <p className="label">{s.maker}</p>
              <p className="mt-1 font-serif text-sm">{s.name}</p>
              <p className="mt-1 text-xs text-faint">{s.price}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* Newsletter field, front-end only for the mockup */
export function Newsletter({ center = false }: { center?: boolean }) {
  const [done, setDone] = useState(false);
  return done ? (
    <p className="text-sm text-faint">Thank you. You will hear first.</p>
  ) : (
    <form
      className={`flex w-full max-w-md border-b border-ink/40 ${center ? "mx-auto" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <input
        type="email"
        required
        placeholder="Email address"
        className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-faint"
      />
      <button type="submit" className="label whitespace-nowrap pl-4 text-ink">
        Sign up
      </button>
    </form>
  );
}
