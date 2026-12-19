"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Phone,
  Plus,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroVideo from "@/components/HeroVideo";
import OrderBagDrawer, { BagLine } from "@/components/OrderBagDrawer";
import type { CafeLocation, MenuCategoryId, MenuItem } from "@/data/bakery";
import type { SiteContent } from "@/lib/content";

const ALL_TABS: { id: MenuCategoryId; label: string }[] = [
  { id: "bread", label: "Bread" },
  { id: "cakes", label: "Cakes" },
  { id: "pastries", label: "Pastries" },
  { id: "coffee", label: "Coffee & Espresso" },
  { id: "tea", label: "Tea & Signatures" },
  { id: "blended", label: "Blended & Iced" },
];

const CITY_FILTERS = ["All Cities", "Los Angeles", "New York", "San Francisco"] as const;

interface BakeryPageClientProps {
  content: SiteContent;
}

export default function BakeryPageClient({ content }: BakeryPageClientProps) {
  const {
    hero,
    story,
    bakeryCategories,
    beverageCategories,
    menuItems,
    locations,
  } = content;

  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("pastries");
  const [bagOpen, setBagOpen] = useState(false);
  const [bagLines, setBagLines] = useState<BagLine[]>(() => {
    const initial: BagLine[] = [];
    const croissant = menuItems.find((i) => i.id === "butter-croissant") || menuItems[0];
    const milkBread = menuItems.find((i) => i.id === "milk-shokupan");
    if (croissant) initial.push({ item: croissant, qty: 2 });
    if (milkBread) initial.push({ item: milkBread, qty: 1 });
    return initial;
  });
  const [selectedLocation, setSelectedLocation] = useState<CafeLocation>(locations[0]);
  const [cityFilter, setCityFilter] = useState<(typeof CITY_FILTERS)[number]>("All Cities");
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Newsletter state
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "error" | "success">("idle");

  const bagCount = useMemo(
    () => bagLines.reduce((sum, l) => sum + l.qty, 0),
    [bagLines]
  );

  const visibleMenuItems = useMemo(
    () => menuItems.filter((item) => item.category === activeCategory),
    [menuItems, activeCategory]
  );

  const filteredLocations = useMemo(
    () =>
      cityFilter === "All Cities"
        ? locations
        : locations.filter((loc) => loc.city === cityFilter),
    [locations, cityFilter]
  );

  const pastryCat = bakeryCategories.find((c) => c.id === "pastries") || bakeryCategories[2];
  const breadCat = bakeryCategories.find((c) => c.id === "bread") || bakeryCategories[0];
  const cakeCat = bakeryCategories.find((c) => c.id === "cakes") || bakeryCategories[1];

  const handleAddToBag = (item: MenuItem) => {
    setBagLines((prev) => {
      const exists = prev.find((l) => l.item.id === item.id);
      if (exists) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { item, qty: 1 }];
    });
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setBagLines((prev) =>
      prev
        .map((l) => (l.item.id === itemId ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  };

  const jumpToCategory = (id: MenuCategoryId) => {
    setActiveCategory(id);
    const el = document.getElementById("menu");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@") || !agreed) {
      setNewsletterStatus("error");
      return;
    }
    setNewsletterStatus("success");
    setEmail("");
  };

  return (
    <>
      <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        {/* 1. Full-Bleed Brand Video Hero */}
        <HeroVideo hero={hero} onOpenBag={() => setBagOpen(true)} />

        {/* 2. Our Story — Asymmetric Editorial Split + Staggered Collage */}
        <section id="story" className="bg-linen py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Narrative + Numbered Craft Pillars */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.2em] text-crust uppercase">
                  {story.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.08] text-ink sm:text-5xl">
                  {story.headlineLine1}
                  <br />
                  <span className="italic font-normal text-sage">
                    {story.headlineAccent}
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-walnut">
                  {story.body}
                </p>

                <dl className="mt-9 divide-y divide-hairline border-y border-hairline">
                  {story.cards.map((card) => (
                    <div key={card.step} className="flex gap-4 py-4">
                      <dt className="font-serif text-lg font-semibold text-crust">
                        {card.step}
                      </dt>
                      <dd>
                        <p className="font-serif text-xl font-semibold text-ink">
                          {card.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-walnut">
                          {card.caption}
                        </p>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Right Magazine Collage (1 Tall Left + 2 Stacked Right) */}
              <div className="grid grid-cols-12 gap-4 sm:gap-5 lg:col-span-7">
                <div className="col-span-7">
                  <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-hairline bg-cream sm:min-h-[520px]">
                    <img
                      src={story.cards[0].image}
                      alt={story.cards[0].imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full bg-linen/90 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-ink uppercase backdrop-blur-sm">
                      4:00 AM Bench Work
                    </span>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col gap-4 sm:gap-5 lg:pt-8">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-hairline bg-cream">
                    <img
                      src={story.cards[1].image}
                      alt={story.cards[1].imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-hairline bg-cream">
                    <img
                      src={story.cards[2].image}
                      alt={story.cards[2].imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Bakery Showcase — Asymmetric Full-Bleed Editorial Bento (7/5) */}
        <section
          id="bakery"
          className="border-t border-hairline bg-cream py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.2em] text-crust uppercase">
                  Bakery
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
                  From Hearth Loaves to Fresh Cream Cakes.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-walnut sm:text-base">
                Every loaf, pastry, and whole cake is made from scratch in-house with
                unbleached flour, fresh cream, and seasonal fruit.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-12">
              {/* Large Feature Left: Pastries */}
              <button
                type="button"
                onClick={() => jumpToCategory(pastryCat.id)}
                className="group relative min-h-[420px] overflow-hidden rounded-2xl text-left lg:col-span-7 lg:min-h-[580px]"
              >
                <img
                  src={pastryCat.image}
                  alt={pastryCat.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A130E]/85 via-[#1A130E]/20 to-transparent" />
                <div className="relative flex h-full flex-col justify-between p-7 sm:p-9">
                  <span className="self-start rounded-full bg-linen/92 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-ink uppercase backdrop-blur-sm">
                    {pastryCat.countLabel}
                  </span>
                  <div className="max-w-md text-linen">
                    <h3 className="font-serif text-4xl font-medium sm:text-5xl">
                      {pastryCat.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-linen/85 sm:text-base">
                      {pastryCat.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-linen px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors group-hover:bg-sage group-hover:text-linen">
                      {pastryCat.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>

              {/* Stacked Right: Bread + Cakes */}
              <div className="grid gap-5 lg:col-span-5">
                {[breadCat, cakeCat].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => jumpToCategory(cat.id)}
                    className="group relative min-h-[270px] overflow-hidden rounded-2xl text-left"
                  >
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A130E]/85 via-[#1A130E]/25 to-transparent" />
                    <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
                      <span className="self-start rounded-full bg-linen/92 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-ink uppercase backdrop-blur-sm">
                        {cat.countLabel}
                      </span>
                      <div className="flex items-end justify-between gap-4 text-linen">
                        <div>
                          <h3 className="font-serif text-3xl font-medium">
                            {cat.title}
                          </h3>
                          <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-linen/85">
                            {cat.summary}
                          </p>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linen text-ink transition-colors group-hover:bg-sage group-hover:text-linen">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Beverages Showcase — Clean 3-Column Editorial Grid */}
        <section
          id="beverages"
          className="border-t border-hairline bg-linen py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.2em] text-crust uppercase">
                  Beverages
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
                  Poured to Pair with Warm Pastry.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-walnut sm:text-base">
                Medium-roast house espresso, first-harvest Uji matcha whisked to order,
                and Korean yuzu infusions built to balance rich butter dough.
              </p>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-3">
              {beverageCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => jumpToCategory(cat.id)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-parchment text-left transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full bg-linen/92 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-ink uppercase backdrop-blur-sm">
                      {cat.countLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-serif text-3xl font-medium text-ink">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-walnut">
                        {cat.summary}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-sage uppercase">
                      {cat.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Interactive Daily Menu & Pickup Pre-Order */}
        <section
          id="menu"
          className="scroll-mt-20 border-t border-hairline bg-cream py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-crust uppercase">
                  Daily Bake Menu
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
                  Order Ahead for Counter Pickup.
                </h2>
              </div>
              <p className="text-sm text-walnut">
                Pickup Cafe:{" "}
                <strong className="font-semibold text-ink">
                  {selectedLocation.city} · {selectedLocation.neighborhood}
                </strong>
              </p>
            </div>

            {/* Category Tabs */}
            <div
              className="mt-10 flex flex-wrap gap-2.5 border-b border-hairline pb-6"
              role="tablist"
              aria-label="Menu categories"
            >
              {ALL_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                      active
                        ? "bg-sage text-linen"
                        : "border border-hairline bg-parchment text-walnut hover:border-sage/40 hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Menu Items Grid */}
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {visibleMenuItems.map((item) => {
                const isAdded = recentlyAddedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-hairline bg-parchment p-6 transition-colors hover:border-sage/40"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-serif text-2xl font-semibold text-ink">
                            {item.name}
                          </h3>
                          {item.note && (
                            <span className="mt-1.5 inline-block rounded-full bg-sage-soft px-3 py-0.5 text-[11px] font-semibold tracking-wide text-sage">
                              {item.note}
                            </span>
                          )}
                        </div>
                        <span className="font-serif text-2xl font-medium text-ink">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-walnut">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-hairline/80 pt-4">
                      <span className="text-xs text-walnut/80">
                        Contains: {item.allergens}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddToBag(item)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                          isAdded
                            ? "bg-crust text-linen"
                            : "bg-sage text-linen hover:bg-sage-dark"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Find a Bakery Cafe (Signature Deep Bakery Forest Sage Band) */}
        <section
          id="locations"
          className="scroll-mt-20 bg-sage py-20 text-linen sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.2em] text-crust-light uppercase">
                  Visit Us
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-linen sm:text-5xl">
                  Find a Maison Farine Near You.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {CITY_FILTERS.map((city) => {
                  const active = cityFilter === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setCityFilter(city)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                        active
                          ? "bg-linen text-sage"
                          : "border border-linen/25 text-linen/85 hover:bg-linen/10"
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {filteredLocations.map((loc) => {
                const isSelected = selectedLocation.id === loc.id;
                return (
                  <div
                    key={loc.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors sm:p-7 ${
                      isSelected
                        ? "border-crust-light bg-linen/12"
                        : "border-linen/18 bg-linen/5 hover:border-linen/35"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold tracking-[0.16em] text-crust-light uppercase">
                          {loc.city}
                        </span>
                        {isSelected && (
                          <span className="rounded-full bg-crust-light/20 px-3 py-1 text-[11px] font-semibold text-crust-light">
                            Selected Pickup Cafe
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-serif text-3xl font-medium text-linen">
                        {loc.neighborhood}
                      </h3>

                      <div className="mt-4 space-y-2 text-sm text-linen/80">
                        <p className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crust-light" />
                          <span>{loc.address}</span>
                        </p>
                        <p className="flex items-center gap-2.5">
                          <Clock className="h-4 w-4 shrink-0 text-crust-light" />
                          <span>{loc.hours}</span>
                        </p>
                        <p className="flex items-center gap-2.5">
                          <Phone className="h-4 w-4 shrink-0 text-crust-light" />
                          <span>{loc.phone}</span>
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {loc.features.map((feat) => (
                          <span
                            key={feat}
                            className="rounded-full border border-linen/20 px-3 py-1 text-xs text-linen/85"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-linen/15 pt-5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLocation(loc);
                          setBagOpen(true);
                        }}
                        className="rounded-full bg-linen px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-sage uppercase transition-colors hover:bg-cream"
                      >
                        Order Pickup Here
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Newsletter Strip */}
        <section className="border-b border-hairline bg-linen py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-8 rounded-2xl border border-hairline bg-parchment p-8 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.2em] text-crust uppercase">
                  Join Our Bake List
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
                  Seasonal Cakes &amp; New Cafe Openings.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-walnut">
                  One short note each month when seasonal tarts, holiday cake pre-orders,
                  or new neighborhood bakehouses open.
                </p>
              </div>

              <div className="lg:col-span-7">
                {newsletterStatus === "success" ? (
                  <div className="rounded-2xl border border-sage/25 bg-sage-soft px-6 py-5 text-sm text-sage">
                    <p className="font-semibold">You&apos;re on the morning bake list.</p>
                    <p className="mt-1 text-sage/85">
                      Watch your inbox for our next seasonal cake drop and pickup perks.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} noValidate>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (newsletterStatus === "error") setNewsletterStatus("idle");
                        }}
                        placeholder="you@example.com"
                        aria-label="Email address"
                        className="flex-1 rounded-full border border-hairline bg-linen px-5 py-3.5 text-sm text-ink placeholder:text-walnut/60 focus:border-sage focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-full bg-sage px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-linen uppercase transition-colors hover:bg-sage-dark"
                      >
                        Subscribe
                      </button>
                    </div>

                    <label className="mt-3.5 flex cursor-pointer items-center gap-2.5 text-xs text-walnut">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => {
                          setAgreed(e.target.checked);
                          if (newsletterStatus === "error") setNewsletterStatus("idle");
                        }}
                        className="h-4 w-4 rounded border-hairline accent-sage"
                      />
                      <span>
                        I agree to receive occasional bakery updates and accept the Privacy
                        Policy.
                      </span>
                    </label>

                    {newsletterStatus === "error" && (
                      <p className="mt-2 text-xs font-medium text-crust">
                        Please enter a valid email address and check the consent box.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Brand Footer */}
      <footer className="bg-cream py-16 text-ink">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold tracking-[0.14em] uppercase">
                  Maison Farine
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-walnut uppercase">
                  Bakery &amp; Cafe
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-walnut">
                French-Korean artisan bakery and neighborhood cafe baking fresh bread,
                pastries, and cream cakes every morning since 2019.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-crust uppercase">
                Bakery
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-walnut">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("bread")}
                    className="hover:text-sage"
                  >
                    Bread
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("cakes")}
                    className="hover:text-sage"
                  >
                    Cakes
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("pastries")}
                    className="hover:text-sage"
                  >
                    Pastries
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-crust uppercase">
                Beverages
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-walnut">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("coffee")}
                    className="hover:text-sage"
                  >
                    Coffee &amp; Espresso
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("tea")}
                    className="hover:text-sage"
                  >
                    Tea &amp; Signatures
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("blended")}
                    className="hover:text-sage"
                  >
                    Blended &amp; Iced
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-crust uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-walnut">
                <li>
                  <a href="#story" className="hover:text-sage">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-sage">
                    Bakery Cafes
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setBagOpen(true)}
                    className="hover:text-sage"
                  >
                    Order Pickup
                  </button>
                </li>
                <li>
                  <Link href="/studio" className="text-sage underline-offset-4 hover:underline">
                    Content Studio (CMS)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-xs text-walnut sm:flex-row sm:items-center">
            <p>© 2026 Maison Farine Bakery Group. All rights reserved.</p>
            <p>Baked daily from 4:00 AM · Los Angeles · New York · San Francisco</p>
          </div>
        </div>
      </footer>

      <OrderBagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        lines={bagLines}
        selectedLocation={selectedLocation}
        allLocations={locations}
        onSelectLocation={setSelectedLocation}
        onUpdateQty={handleUpdateQty}
        onClearBag={() => setBagLines([])}
      />
    </>
  );
}
