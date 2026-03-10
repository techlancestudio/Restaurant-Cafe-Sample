"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  MapPin,
  Phone,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import { Navbar } from "@/components/nav/Navbar";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

const heroImage =
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=2400&q=80";

const featured = [
  {
    name: "Truffle Tagliatelle",
    desc: "Silky pasta, black truffle, aged parmesan, brown butter.",
    price: "$24",
    image:
      "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=1400&q=80",
  },
  {
    name: "Seared Salmon",
    desc: "Citrus glaze, fennel salad, roasted baby potatoes.",
    price: "$28",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1400&q=80",
  },
  {
    name: "Aurora Wagyu Bite",
    desc: "Charcoal sear, miso demi, smoked sea salt.",
    price: "$34",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80",
  },
  {
    name: "Gold Crème Brûlée",
    desc: "Madagascar vanilla, caramel glass, citrus zest.",
    price: "$12",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1400&q=80",
  },
];

const menu = {
  Starters: [
    {
      name: "Burrata & Heirloom Tomatoes",
      desc: "Basil oil, aged balsamic, toasted sourdough.",
      price: "$14",
      image:
        "https://images.unsplash.com/photo-1529059997568-3d847b1154f0?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Crispy Calamari",
      desc: "Lemon aioli, chili, parsley.",
      price: "$16",
      image:
        "https://images.unsplash.com/photo-1604909053196-15c8f5c8e0a0?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Forest Mushroom Velouté",
      desc: "Thyme foam, truffle drizzle.",
      price: "$12",
      image:
        "https://images.unsplash.com/photo-1543353071-087092ec393a?auto=format&fit=crop&w=1200&q=80",
    },
  ],
  "Main Course": [
    {
      name: "Charred Ribeye",
      desc: "Peppercorn jus, glazed carrots, rosemary.",
      price: "$38",
      image:
        "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Saffron Risotto",
      desc: "Roasted squash, parmesan crisp, herbs.",
      price: "$26",
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Cedar Roasted Chicken",
      desc: "Lemon thyme, wild greens, pan sauce.",
      price: "$29",
      image:
        "https://images.unsplash.com/photo-1543353071-0ef2a0c4f2c9?auto=format&fit=crop&w=1200&q=80",
    },
  ],
  Desserts: [
    {
      name: "Chocolate Torte",
      desc: "72% cocoa, hazelnut praline, crème fraîche.",
      price: "$13",
      image:
        "https://images.unsplash.com/photo-1541781286675-4b4c7b7b78f0?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Vanilla Bean Panna Cotta",
      desc: "Seasonal berries, citrus syrup.",
      price: "$11",
      image:
        "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Affogato",
      desc: "Espresso pour, gelato, shaved chocolate.",
      price: "$9",
      image:
        "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80",
    },
  ],
  Drinks: [
    {
      name: "Signature Espresso",
      desc: "Single origin rotation, caramel notes.",
      price: "$4",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Cold Brew Tonic",
      desc: "Citrus, tonic sparkle, rosemary.",
      price: "$7",
      image:
        "https://images.unsplash.com/photo-1528823872057-9c018a7f07a8?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Golden Latte",
      desc: "Turmeric, vanilla, oat milk, cinnamon.",
      price: "$6",
      image:
        "https://images.unsplash.com/photo-1521401292936-0a2129a30b1c?auto=format&fit=crop&w=1200&q=80",
    },
  ],
} as const;

const gallery = [
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1541542684-4bf98d9c1c1d?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1600&q=80",
];

const reviews = [
  {
    name: "Sofia M.",
    title: "A five-star experience",
    text: "Every detail felt intentional — from the welcome espresso to the final dessert. Truly premium, warm, and unforgettable.",
    rating: 5,
  },
  {
    name: "Daniel K.",
    title: "Elegant, modern, delicious",
    text: "The flavors are clean and bold. Service is effortless. The ambiance makes you want to linger.",
    rating: 5,
  },
  {
    name: "Priya S.",
    title: "Best coffee in the city",
    text: "Smooth, balanced espresso and gorgeous latte art. Pair it with the panna cotta and you’re set.",
    rating: 5,
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={cn(i < rating ? "fill-gold" : "fill-transparent", "opacity-95")}
        />
      ))}
    </div>
  );
}

export function HomePage() {
  const [tab, setTab] = useState<keyof typeof menu>("Starters");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 140]);
  const heroOpacity = useTransform(scrollY, [0, 520], [1, 0.55]);

  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const t = window.setInterval(() => {
      setReviewIdx((v) => (v + 1) % reviews.length);
    }, 5200);
    return () => window.clearInterval(t);
  }, [reducedMotion]);

  return (
    <div className="min-h-screen text-cream">
      <Navbar />

      {/* HERO */}
      <section id="home" className="relative isolate min-h-[100svh] overflow-hidden">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 -z-10"
        >
          <Image
            src={heroImage}
            alt="Aurora Café interior and dining"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1100px_circle_at_15%_15%,rgba(216,177,106,0.18),transparent_45%),linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.58)_35%,rgba(7,5,4,1)_100%)]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-black/65 to-transparent" />

        <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pt-28 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs tracking-[0.22em] text-cream/80 ring-1 ring-white/10 backdrop-blur-xl">
                <Sparkles size={14} className="text-gold" />
                PREMIUM RESTAURANT & CAFÉ
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-6 font-[var(--font-display)] text-4xl leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                Experience Fine Dining{" "}
                <span className="text-gold"> & Fresh Flavors</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 max-w-xl text-base leading-7 text-cream/75 sm:text-lg">
                A luxurious, modern space where seasonal ingredients meet
                specialty coffee — crafted with precision, served with warmth.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="#menu">
                  View Menu <ArrowRight size={16} />
                </Button>
                <Button href="#reserve" variant="secondary">
                  Book a Table
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-12 flex items-center gap-4 text-sm text-cream/70">
                <div className="h-px w-10 bg-white/15" />
                <div className="tracking-[0.28em]">SCROLL</div>
                <motion.div
                  initial={{ y: 0 }}
                  animate={reducedMotion ? { y: 0 } : { y: [0, 10, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-6 w-px bg-gradient-to-b from-gold/80 to-transparent"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="text-xs tracking-[0.24em] text-cream/65">
                FEATURED DISHES
              </div>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl tracking-tight sm:text-4xl">
                Signature selections,{" "}
                <span className="text-gold">beautifully plated</span>
              </h2>
              <p className="mt-3 text-cream/70">
                A curated taste of Aurora — premium ingredients, modern technique,
                and unforgettable aroma.
              </p>
            </div>
            <Button href="#reserve" variant="ghost" className="px-4 py-2.5">
              Reserve for tonight <ArrowRight size={16} />
            </Button>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((d, i) => (
            <Reveal key={d.name} delay={0.04 * i}>
              <GlassCard className="h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.05]"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 text-xs text-cream/85 ring-1 ring-white/10 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    Chef’s pick
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-[var(--font-display)] text-lg tracking-tight">
                        {d.name}
                      </div>
                      <div className="mt-1 text-sm leading-6 text-cream/70">
                        {d.desc}
                      </div>
                    </div>
                    <div className="shrink-0 rounded-full bg-white/5 px-3 py-1 text-sm text-gold ring-1 ring-white/10">
                      {d.price}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-surface ring-1 ring-stroke">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=2000&q=80"
                  alt="Chef preparing a dish"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.10)_55%,rgba(0,0,0,0.50)_100%)]" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-black/25 p-5 ring-1 ring-white/10 backdrop-blur-xl">
                <div className="text-xs tracking-[0.24em] text-cream/70">
                  OUR PHILOSOPHY
                </div>
                <div className="mt-2 font-[var(--font-display)] text-xl">
                  Seasonal. Elegant. Uncompromising.
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div>
              <div className="text-xs tracking-[0.24em] text-cream/65">
                ABOUT AURORA
              </div>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl tracking-tight sm:text-4xl">
                A modern restaurant & café designed for{" "}
                <span className="text-gold">unhurried moments</span>
              </h2>
              <p className="mt-4 text-cream/75 leading-7">
                Aurora Café blends fine dining with specialty coffee culture.
                Expect warm lighting, refined textures, and a menu built around
                freshness, technique, and bold flavor.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { title: "Fresh Ingredients", desc: "Seasonal produce, daily prep." },
                  { title: "Experienced Chef", desc: "Modern technique, classic soul." },
                  { title: "Cozy Atmosphere", desc: "Soft light, calm music, comfort." },
                ].map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl bg-surface p-4 ring-1 ring-stroke"
                  >
                    <div className="font-medium text-cream">{p.title}</div>
                    <div className="mt-1 text-sm text-cream/65">{p.desc}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#menu" variant="secondary">
                  Explore our menu
                </Button>
                <Button href="#gallery" variant="ghost">
                  See the gallery <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="text-xs tracking-[0.24em] text-cream/65">
                OUR MENU
              </div>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl tracking-tight sm:text-4xl">
                Crafted for depth, balance, and{" "}
                <span className="text-gold">pure flavor</span>
              </h2>
              <p className="mt-3 text-cream/70">
                Filter by course to explore our signature plates and café classics.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {(Object.keys(menu) as Array<keyof typeof menu>).map((k) => {
            const active = tab === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm ring-1 backdrop-blur-xl transition",
                  active
                    ? "bg-gold/90 text-espresso ring-gold/30"
                    : "bg-surface text-cream/80 ring-stroke hover:ring-stroke-strong hover:bg-surface-strong",
                )}
              >
                {k}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {menu[tab].map((item, i) => (
            <Reveal key={item.name} delay={0.04 * i}>
              <GlassCard className="h-full">
                <div className="flex gap-4 p-5">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/10">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-[1.06]"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="font-[var(--font-display)] text-lg leading-6">
                        {item.name}
                      </div>
                      <div className="shrink-0 text-sm text-gold">{item.price}</div>
                    </div>
                    <div className="mt-1 text-sm leading-6 text-cream/70">
                      {item.desc}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="text-xs tracking-[0.24em] text-cream/65">
              RESTAURANT GALLERY
            </div>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl tracking-tight sm:text-4xl">
              Atmosphere, aroma, and{" "}
              <span className="text-gold">artful plating</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 columns-2 gap-4 sm:columns-3">
          {gallery.map((src, i) => (
            <Reveal key={src} delay={0.02 * i} className="mb-4 break-inside-avoid">
              <div className="group relative overflow-hidden rounded-3xl bg-surface ring-1 ring-stroke">
                <div className={cn("relative", i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]")}>
                  <Image
                    src={src}
                    alt="Aurora Café gallery"
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(600px_circle_at_30%_25%,rgba(216,177,106,0.18),transparent_45%),linear-gradient(180deg,transparent_20%,rgba(0,0,0,0.55)_100%)]" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="text-xs tracking-[0.24em] text-cream/65">
                TESTIMONIALS
              </div>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl tracking-tight sm:text-4xl">
                Loved by guests who value{" "}
                <span className="text-gold">detail</span>
              </h2>
              <p className="mt-3 text-cream/70">
                A few words from customers who visited Aurora Café.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setReviewIdx((v) => (v - 1 + reviews.length) % reviews.length)
                }
                className="rounded-full bg-surface px-4 py-2 text-sm text-cream/85 ring-1 ring-stroke transition hover:bg-surface-strong"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setReviewIdx((v) => (v + 1) % reviews.length)}
                className="rounded-full bg-surface px-4 py-2 text-sm text-cream/85 ring-1 ring-stroke transition hover:bg-surface-strong"
              >
                Next
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10">
          <GlassCard className="overflow-hidden">
            <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10">
              <div>
                <div className="flex items-center gap-2 text-gold">
                  <Quote size={18} />
                  <div className="text-xs tracking-[0.24em] text-cream/65">
                    CUSTOMER STORY
                  </div>
                </div>
                <div className="mt-4 min-h-[168px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={reviewIdx}
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <div className="font-[var(--font-display)] text-2xl tracking-tight">
                        {reviews[reviewIdx].title}
                      </div>
                      <p className="mt-3 max-w-xl text-cream/75 leading-7">
                        {reviews[reviewIdx].text}
                      </p>
                      <div className="mt-5 flex items-center gap-3">
                        <Stars rating={reviews[reviewIdx].rating} />
                        <div className="text-sm text-cream/70">
                          — {reviews[reviewIdx].name}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="rounded-3xl bg-black/20 p-6 ring-1 ring-white/10 backdrop-blur-xl">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gold/15 ring-1 ring-gold/20">
                    <Sparkles size={18} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-medium text-cream">
                      Premium dining, relaxed café energy
                    </div>
                    <div className="mt-1 text-sm text-cream/70">
                      Ideal for date nights, meetings, and weekend brunch.
                    </div>
                  </div>
                </div>
                <div className="mt-6 grid gap-3">
                  {[
                    "Handcrafted espresso & pastries",
                    "Seasonal tasting highlights",
                    "Warm ambience, modern design",
                  ].map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      <div className="text-sm text-cream/80">{t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* RESERVATION */}
      <section id="reserve" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="text-xs tracking-[0.24em] text-cream/65">
                RESERVATIONS
              </div>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl tracking-tight sm:text-4xl">
                Reserve a table —{" "}
                <span className="text-gold">effortlessly</span>
              </h2>
              <p className="mt-3 max-w-xl text-cream/70 leading-7">
                This is a frontend-only demo form. In a real build, we can connect
                it to email, WhatsApp, a reservation system, or a CRM.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Clock3, label: "Open daily", value: "9:00 AM – 11:00 PM" },
                  { icon: MapPin, label: "Location", value: "Downtown • Aurora District" },
                ].map((i) => (
                  <div
                    key={i.label}
                    className="rounded-2xl bg-surface p-5 ring-1 ring-stroke"
                  >
                    <div className="flex items-center gap-2 text-cream/80">
                      <i.icon size={16} className="text-gold" />
                      <div className="text-sm font-medium">{i.label}</div>
                    </div>
                    <div className="mt-2 text-sm text-cream/70">{i.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <GlassCard>
              <form
                className="p-6 sm:p-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                  window.setTimeout(() => setSubmitted(false), 4500);
                }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="font-[var(--font-display)] text-2xl tracking-tight">
                    Book your table
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs text-gold ring-1 ring-gold/20">
                    <Sparkles size={14} />
                    VIP Feel
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Name" placeholder="Your full name" />
                  <Field label="Phone" placeholder="+1 (555) 012-3456" />
                  <Field label="Guests" placeholder="2" />
                  <Field label="Date" placeholder="2026-03-21" />
                  <Field label="Time" placeholder="7:30 PM" />
                  <div className="sm:col-span-2">
                    <Button className="w-full justify-center">
                      Submit Reservation <ArrowRight size={16} />
                    </Button>
                  </div>
                </div>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 rounded-2xl bg-white/5 px-4 py-3 text-sm text-cream/80 ring-1 ring-white/10"
                    >
                      Reservation received (demo). We’ll follow up shortly.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </GlassCard>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="text-xs tracking-[0.24em] text-cream/65">
                CONTACT
              </div>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl tracking-tight sm:text-4xl">
                Visit Aurora Café —{" "}
                <span className="text-gold">we’ll be ready</span>
              </h2>
              <p className="mt-3 text-cream/70">
                Replace these placeholders with the client’s real address, phone,
                and map embed.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-2 text-cream/80">
                <MapPin size={16} className="text-gold" />
                <div className="text-sm font-medium">Address</div>
              </div>
              <div className="mt-2 text-sm text-cream/70">
                120 Aurora Avenue, Downtown District, City
              </div>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-2 text-cream/80">
                <Phone size={16} className="text-gold" />
                <div className="text-sm font-medium">Phone</div>
              </div>
              <div className="mt-2 text-sm text-cream/70">+1 (555) 019-2026</div>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-2 text-cream/80">
                <Clock3 size={16} className="text-gold" />
                <div className="text-sm font-medium">Opening Hours</div>
              </div>
              <div className="mt-2 text-sm text-cream/70">
                Mon–Sun: 9:00 AM – 11:00 PM
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl bg-surface ring-1 ring-stroke">
          <div className="relative aspect-[16/8] md:aspect-[16/6]">
            <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(900px_circle_at_20%_25%,rgba(216,177,106,0.14),transparent_50%),linear-gradient(135deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]">
              <div className="max-w-md px-6 text-center">
                <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-black/25 px-4 py-2 text-xs tracking-[0.22em] text-cream/75 ring-1 ring-white/10 backdrop-blur-xl">
                  <MapPin size={14} className="text-gold" />
                  GOOGLE MAPS PLACEHOLDER
                </div>
                <div className="mt-4 font-[var(--font-display)] text-2xl tracking-tight">
                  Embed map here
                </div>
                <div className="mt-2 text-sm text-cream/65">
                  In production we’ll embed Google Maps, Apple Maps, or a custom map.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <span className="h-3.5 w-3.5 rounded-full bg-gold shadow-[0_0_0_7px_rgba(216,177,106,0.16)]" />
                </span>
                <div>
                  <div className="font-[var(--font-display)] text-lg tracking-wide">
                    Aurora Café
                  </div>
                  <div className="text-xs tracking-[0.22em] text-cream/60">
                    RESTAURANT • COFFEE
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-6 text-cream/70">
                A premium demo site built to impress restaurant owners: modern
                design, smooth animation, and conversion-focused sections.
              </p>
            </div>

            <div>
              <div className="text-sm font-medium text-cream">Quick links</div>
              <div className="mt-4 grid gap-2 text-sm text-cream/70">
                {[
                  ["Menu", "#menu"],
                  ["Gallery", "#gallery"],
                  ["Reviews", "#reviews"],
                  ["Reserve", "#reserve"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="transition hover:text-cream"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium text-cream">Newsletter</div>
              <p className="mt-3 text-sm text-cream/70">
                Subscribe for seasonal drops and special tastings.
              </p>
              <div className="mt-4 flex gap-2">
                <input
                  placeholder="Email address"
                  className="h-11 w-full rounded-2xl bg-white/5 px-4 text-sm text-cream placeholder:text-cream/45 ring-1 ring-white/10 backdrop-blur-xl outline-none transition focus:ring-gold/40"
                />
                <button
                  type="button"
                  className="inline-flex h-11 items-center justify-center rounded-2xl bg-gold/90 px-4 text-sm font-medium text-espresso ring-1 ring-gold/30 transition hover:bg-gold"
                >
                  Join
                </button>
              </div>
              <div className="mt-4 flex items-center gap-3 text-xs text-cream/55">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                Social icons placeholder
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} Aurora Café. All rights reserved.</div>
            <div className="flex items-center gap-2">
              <span className="text-cream/45">Built for demo purposes.</span>
              <span className="inline-flex items-center gap-1 text-gold/90">
                <Sparkles size={12} />
                Premium UI
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Field({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-xs tracking-[0.22em] text-cream/60">{label}</span>
      <input
        placeholder={placeholder}
        className="h-11 rounded-2xl bg-white/5 px-4 text-sm text-cream placeholder:text-cream/40 ring-1 ring-white/10 backdrop-blur-xl outline-none transition focus:ring-gold/40"
      />
    </label>
  );
}

