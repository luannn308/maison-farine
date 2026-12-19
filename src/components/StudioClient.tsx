"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  FileText,
  MapPin,
  Plus,
  Save,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";
import type { MenuCategoryId, MenuItem } from "@/data/bakery";
import type { SiteContent } from "@/lib/content";

type StudioTab = "hero" | "story" | "menu" | "locations";

const CATEGORY_OPTIONS: { id: MenuCategoryId; label: string }[] = [
  { id: "bread", label: "Bread" },
  { id: "cakes", label: "Cakes" },
  { id: "pastries", label: "Pastries" },
  { id: "coffee", label: "Coffee & Espresso" },
  { id: "tea", label: "Tea & Signatures" },
  { id: "blended", label: "Blended & Iced" },
];

export default function StudioClient({
  initialContent,
}: {
  initialContent: SiteContent;
}) {
  const [draft, setDraft] = useState<SiteContent>(initialContent);
  const [activeTab, setActiveTab] = useState<StudioTab>("hero");
  const [menuFilter, setMenuFilter] = useState<MenuCategoryId>("pastries");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const handlePublish = async () => {
    setSaveState("saving");
    setErrorMsg("");
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Save failed");
      }
      setSaveState("saved");
      setLastSavedAt(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
      window.setTimeout(() => setSaveState("idle"), 2500);
    } catch (err) {
      setSaveState("error");
      setErrorMsg(err instanceof Error ? err.message : "Could not publish changes");
    }
  };

  const updateMenuItem = (id: string, patch: Partial<MenuItem>) => {
    setDraft((prev) => ({
      ...prev,
      menuItems: prev.menuItems.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const addMenuItem = () => {
    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      category: menuFilter,
      name: "New Seasonal Bake",
      price: 6.5,
      description: "Freshly baked in small batches every morning.",
      note: "New",
      allergens: "Wheat, Dairy",
    };
    setDraft((prev) => ({
      ...prev,
      menuItems: [newItem, ...prev.menuItems],
    }));
  };

  const deleteMenuItem = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      menuItems: prev.menuItems.filter((item) => item.id !== id),
    }));
  };

  const filteredItems = draft.menuItems.filter((i) => i.category === menuFilter);

  return (
    <div className="min-h-screen bg-linen text-ink">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-linen/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-serif text-xl font-semibold tracking-[0.14em] uppercase">
              Maison Farine
            </span>
            <span className="rounded-full bg-sage-soft px-3 py-0.5 text-[11px] font-semibold tracking-wider text-sage uppercase">
              Content Studio
            </span>
          </div>

          <div className="flex items-center gap-3">
            {lastSavedAt && (
              <span className="hidden text-xs text-walnut sm:inline">
                Published at {lastSavedAt}
              </span>
            )}

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-parchment px-4 py-2 text-xs font-semibold tracking-[0.1em] text-ink uppercase transition-colors hover:border-sage/40"
            >
              <span>View Live Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handlePublish}
              disabled={saveState === "saving"}
              className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2 text-xs font-semibold tracking-[0.12em] text-linen uppercase transition-colors hover:bg-sage-dark disabled:opacity-60"
            >
              {saveState === "saved" ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Published</span>
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5" />
                  <span>{saveState === "saving" ? "Publishing..." : "Publish Changes"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1.5 rounded-2xl border border-hairline bg-parchment p-3">
            {[
              { id: "hero" as StudioTab, label: "Hero & SEO", icon: FileText },
              { id: "story" as StudioTab, label: "Our Story", icon: BookOpen },
              { id: "menu" as StudioTab, label: "Daily Menu", icon: UtensilsCrossed },
              { id: "locations" as StudioTab, label: "Locations", icon: MapPin },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-sage text-linen"
                      : "text-walnut hover:bg-cream hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Architecture Note for Client Handover */}
          <div className="mt-5 rounded-2xl border border-hairline bg-cream p-4 text-xs leading-relaxed text-walnut">
            <p className="font-semibold tracking-wider text-ink uppercase">
              CMS Architecture
            </p>
            <p className="mt-2">
              Changes save to <code className="rounded bg-parchment px-1.5 py-0.5 text-ink">content/site-content.json</code> and call{" "}
              <code className="rounded bg-parchment px-1.5 py-0.5 text-ink">revalidatePath(&quot;/&quot;)</code> so the live page updates right away.
            </p>
            <p className="mt-2">
              On Vercel production, swap <code className="rounded bg-parchment px-1.5 py-0.5 text-ink">getSiteContent()</code> in{" "}
              <code className="rounded bg-parchment px-1.5 py-0.5 text-ink">src/lib/content.ts</code> to Sanity CMS and trigger{" "}
              <code className="rounded bg-parchment px-1.5 py-0.5 text-ink">POST /api/revalidate</code>.
            </p>
          </div>
        </aside>

        {/* Main Editor Panel */}
        <main className="lg:col-span-9">
          {saveState === "error" && (
            <div className="mb-6 rounded-2xl border border-crust/40 bg-crust/10 px-5 py-4 text-sm text-ink">
              {errorMsg}
            </div>
          )}

          {/* TAB 1: HERO & SEO */}
          {activeTab === "hero" && (
            <div className="space-y-6">
              <section className="rounded-2xl border border-hairline bg-parchment p-6 sm:p-7">
                <h1 className="font-serif text-3xl font-medium text-ink">
                  Hero Brand Video Copy
                </h1>
                <p className="mt-1 text-sm text-walnut">
                  Edit the headline, subline, and morning bake badge overlaid on the hero film.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Eyebrow Label
                    </label>
                    <input
                      type="text"
                      value={draft.hero.eyebrow}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, eyebrow: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Headline Line 1
                    </label>
                    <input
                      type="text"
                      value={draft.hero.headlineLine1}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, headlineLine1: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Headline Line 2 (Italic)
                    </label>
                    <input
                      type="text"
                      value={draft.hero.headlineAccent}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, headlineAccent: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Subheadline
                    </label>
                    <textarea
                      rows={3}
                      value={draft.hero.subline}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, subline: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Morning Bake Status Pill
                    </label>
                    <input
                      type="text"
                      value={draft.hero.bakeStatus}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, bakeStatus: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-hairline bg-parchment p-6 sm:p-7">
                <h2 className="font-serif text-3xl font-medium text-ink">
                  SEO &amp; Social Share (OpenGraph)
                </h2>
                <p className="mt-1 text-sm text-walnut">
                  Controls browser tab title, Google snippet, and Facebook/iMessage link preview.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Page Title (&lt;title&gt;)
                    </label>
                    <input
                      type="text"
                      value={draft.seo.title}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          seo: { ...draft.seo, title: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Meta Description
                    </label>
                    <textarea
                      rows={2}
                      value={draft.seo.description}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          seo: { ...draft.seo, description: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: STORY */}
          {activeTab === "story" && (
            <section className="rounded-2xl border border-hairline bg-parchment p-6 sm:p-7">
              <h1 className="font-serif text-3xl font-medium text-ink">
                Our Story &amp; Craft Pillars
              </h1>
              <div className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Heading Line 1
                    </label>
                    <input
                      type="text"
                      value={draft.story.headlineLine1}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          story: { ...draft.story, headlineLine1: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                      Heading Accent
                    </label>
                    <input
                      type="text"
                      value={draft.story.headlineAccent}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          story: { ...draft.story, headlineAccent: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider text-walnut uppercase">
                    Brand Narrative
                  </label>
                  <textarea
                    rows={3}
                    value={draft.story.body}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        story: { ...draft.story, body: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-linen px-4 py-2.5 text-sm focus:border-sage focus:outline-none"
                  />
                </div>

                <div className="space-y-4 border-t border-hairline pt-5">
                  {draft.story.cards.map((card, idx) => (
                    <div
                      key={card.step}
                      className="rounded-xl border border-hairline bg-linen p-4"
                    >
                      <p className="text-xs font-semibold tracking-wider text-crust uppercase">
                        Step {card.step}
                      </p>
                      <input
                        type="text"
                        value={card.title}
                        onChange={(e) => {
                          const next = [...draft.story.cards];
                          next[idx] = { ...card, title: e.target.value };
                          setDraft({ ...draft, story: { ...draft.story, cards: next } });
                        }}
                        className="mt-2 w-full rounded-lg border border-hairline bg-parchment px-3.5 py-2 text-sm font-medium focus:border-sage focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        value={card.caption}
                        onChange={(e) => {
                          const next = [...draft.story.cards];
                          next[idx] = { ...card, caption: e.target.value };
                          setDraft({ ...draft, story: { ...draft.story, cards: next } });
                        }}
                        className="mt-2 w-full rounded-lg border border-hairline bg-parchment px-3.5 py-2 text-sm focus:border-sage focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* TAB 3: DAILY MENU CRUD */}
          {activeTab === "menu" && (
            <section className="rounded-2xl border border-hairline bg-parchment p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-medium text-ink">
                    Daily Bake Menu
                  </h1>
                  <p className="mt-1 text-sm text-walnut">
                    Add, edit prices, or remove items. Changes reflect live on the menu &amp; pickup bag.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addMenuItem}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sage px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-linen uppercase transition-colors hover:bg-sage-dark"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Item</span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-b border-hairline pb-4">
                {CATEGORY_OPTIONS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setMenuFilter(cat.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                      menuFilter === cat.id
                        ? "bg-sage text-linen"
                        : "border border-hairline bg-linen text-walnut hover:text-ink"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-hairline bg-linen p-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-6">
                        <label className="block text-[11px] font-semibold tracking-wider text-walnut uppercase">
                          Item Name
                        </label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) =>
                            updateMenuItem(item.id, { name: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-hairline bg-parchment px-3 py-2 text-sm font-medium focus:border-sage focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold tracking-wider text-walnut uppercase">
                          Price ($)
                        </label>
                        <input
                          type="number"
                          step="0.25"
                          min="0"
                          value={item.price}
                          onChange={(e) =>
                            updateMenuItem(item.id, {
                              price: parseFloat(e.target.value) || 0,
                            })
                          }
                          className="mt-1 w-full rounded-lg border border-hairline bg-parchment px-3 py-2 text-sm focus:border-sage focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-semibold tracking-wider text-walnut uppercase">
                          Badge Note
                        </label>
                        <input
                          type="text"
                          value={item.note || ""}
                          placeholder="e.g. Warm at 7 AM"
                          onChange={(e) =>
                            updateMenuItem(item.id, { note: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-hairline bg-parchment px-3 py-2 text-sm focus:border-sage focus:outline-none"
                        />
                      </div>

                      <div className="flex items-end justify-end sm:col-span-1">
                        <button
                          type="button"
                          onClick={() => deleteMenuItem(item.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-parchment text-walnut transition-colors hover:border-crust hover:text-crust"
                          aria-label={`Delete ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="sm:col-span-12">
                        <label className="block text-[11px] font-semibold tracking-wider text-walnut uppercase">
                          Description
                        </label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) =>
                            updateMenuItem(item.id, { description: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-hairline bg-parchment px-3 py-2 text-sm focus:border-sage focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* TAB 4: LOCATIONS */}
          {activeTab === "locations" && (
            <section className="rounded-2xl border border-hairline bg-parchment p-6 sm:p-7">
              <h1 className="font-serif text-3xl font-medium text-ink">
                Bakery Cafe Locations
              </h1>
              <p className="mt-1 text-sm text-walnut">
                Update street addresses, opening hours, and phone numbers.
              </p>

              <div className="mt-6 space-y-4">
                {draft.locations.map((loc, idx) => (
                  <div
                    key={loc.id}
                    className="grid gap-3 rounded-xl border border-hairline bg-linen p-4 sm:grid-cols-2"
                  >
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-walnut uppercase">
                        Neighborhood ({loc.city})
                      </label>
                      <input
                        type="text"
                        value={loc.neighborhood}
                        onChange={(e) => {
                          const next = [...draft.locations];
                          next[idx] = { ...loc, neighborhood: e.target.value };
                          setDraft({ ...draft, locations: next });
                        }}
                        className="mt-1 w-full rounded-lg border border-hairline bg-parchment px-3 py-2 text-sm font-medium focus:border-sage focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-walnut uppercase">
                        Opening Hours
                      </label>
                      <input
                        type="text"
                        value={loc.hours}
                        onChange={(e) => {
                          const next = [...draft.locations];
                          next[idx] = { ...loc, hours: e.target.value };
                          setDraft({ ...draft, locations: next });
                        }}
                        className="mt-1 w-full rounded-lg border border-hairline bg-parchment px-3 py-2 text-sm focus:border-sage focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-walnut uppercase">
                        Address
                      </label>
                      <input
                        type="text"
                        value={loc.address}
                        onChange={(e) => {
                          const next = [...draft.locations];
                          next[idx] = { ...loc, address: e.target.value };
                          setDraft({ ...draft, locations: next });
                        }}
                        className="mt-1 w-full rounded-lg border border-hairline bg-parchment px-3 py-2 text-sm focus:border-sage focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-walnut uppercase">
                        Phone
                      </label>
                      <input
                        type="text"
                        value={loc.phone}
                        onChange={(e) => {
                          const next = [...draft.locations];
                          next[idx] = { ...loc, phone: e.target.value };
                          setDraft({ ...draft, locations: next });
                        }}
                        className="mt-1 w-full rounded-lg border border-hairline bg-parchment px-3 py-2 text-sm focus:border-sage focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
