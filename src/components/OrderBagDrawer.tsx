"use client";

import { useState } from "react";
import { Check, Clock, MapPin, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { CafeLocation, MenuItem } from "@/data/bakery";

export interface BagLine {
  item: MenuItem;
  qty: number;
}

interface OrderBagDrawerProps {
  open: boolean;
  onClose: () => void;
  lines: BagLine[];
  selectedLocation: CafeLocation;
  allLocations: CafeLocation[];
  onSelectLocation: (loc: CafeLocation) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearBag: () => void;
}

const PICKUP_SLOTS = [
  "ASAP · Ready in 15–20 min",
  "Today · 2:00 PM",
  "Today · 4:30 PM",
  "Tomorrow · 8:00 AM",
];

export default function OrderBagDrawer({
  open,
  onClose,
  lines,
  selectedLocation,
  allLocations,
  onSelectLocation,
  onUpdateQty,
  onClearBag,
}: OrderBagDrawerProps) {
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[0]);
  const [customerName, setCustomerName] = useState("");
  const [submittedOrder, setSubmittedOrder] = useState<{
    code: string;
    total: number;
    store: string;
    slot: string;
  } | null>(null);

  if (!open) return null;

  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const tax = subtotal * 0.0875;
  const total = subtotal + tax;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) return;
    const code = `MF-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedOrder({
      code,
      total,
      store: selectedLocation.neighborhood,
      slot: pickupSlot,
    });
    onClearBag();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A130E]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Pickup Order Bag"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-linen text-ink shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-crust uppercase">
              Pickup Order
            </p>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Your Bakery Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmittedOrder(null);
              onClose();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-walnut transition-colors hover:bg-cream hover:text-ink"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submittedOrder ? (
            <div className="mt-6 rounded-2xl border border-hairline bg-parchment p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage text-linen">
                <Check className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-crust uppercase">
                Order Confirmed · {submittedOrder.code}
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-ink">
                We&apos;re packing your box.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-walnut">
                Pickup at <strong className="text-ink">{submittedOrder.store}</strong>
                <br />
                {submittedOrder.slot}
              </p>
              <p className="mt-4 border-t border-hairline pt-4 text-sm font-semibold text-ink">
                Paid Total: ${submittedOrder.total.toFixed(2)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedOrder(null);
                  onClose();
                }}
                className="mt-6 w-full rounded-full bg-sage py-3 text-xs font-semibold tracking-[0.14em] text-linen uppercase transition-colors hover:bg-sage-dark"
              >
                Back to Bakery
              </button>
            </div>
          ) : (
            <>
              {/* Pickup Cafe Selector */}
              <div className="rounded-2xl border border-hairline bg-parchment p-4">
                <label
                  htmlFor="pickup-store"
                  className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-walnut uppercase"
                >
                  <MapPin className="h-3.5 w-3.5 text-sage" />
                  Pickup Bakery Cafe
                </label>
                <select
                  id="pickup-store"
                  value={selectedLocation.id}
                  onChange={(e) => {
                    const found = allLocations.find((l) => l.id === e.target.value);
                    if (found) onSelectLocation(found);
                  }}
                  className="mt-2 w-full rounded-xl border border-hairline bg-linen px-3 py-2.5 text-sm font-medium text-ink focus:border-sage focus:outline-none"
                >
                  {allLocations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.city} — {loc.neighborhood}
                    </option>
                  ))}
                </select>

                <label
                  htmlFor="pickup-time"
                  className="mt-4 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-walnut uppercase"
                >
                  <Clock className="h-3.5 w-3.5 text-sage" />
                  Pickup Time
                </label>
                <select
                  id="pickup-time"
                  value={pickupSlot}
                  onChange={(e) => setPickupSlot(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-hairline bg-linen px-3 py-2.5 text-sm font-medium text-ink focus:border-sage focus:outline-none"
                >
                  {PICKUP_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              {/* Items List */}
              {lines.length === 0 ? (
                <div className="mt-8 rounded-2xl border border-dashed border-hairline bg-cream/50 px-6 py-10 text-center">
                  <ShoppingBag className="mx-auto h-7 w-7 text-walnut/60" />
                  <p className="mt-3 font-serif text-2xl text-ink">Your bag is empty</p>
                  <p className="mt-1.5 text-sm text-walnut">
                    Add warm croissants, milk bread, or espresso from the Daily Menu to
                    pre-order for counter pickup.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-5 inline-flex rounded-full bg-sage px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-linen uppercase transition-colors hover:bg-sage-dark"
                  >
                    Browse Daily Menu
                  </a>
                </div>
              ) : (
                <ul className="mt-5 divide-y divide-hairline rounded-2xl border border-hairline bg-parchment px-4">
                  {lines.map(({ item, qty }) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-ink">{item.name}</p>
                        <p className="mt-0.5 text-xs text-walnut">
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-walnut transition-colors hover:bg-cream hover:text-ink"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          {qty === 1 ? (
                            <Trash2 className="h-3.5 w-3.5" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-walnut transition-colors hover:bg-cream hover:text-ink"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>

        {/* Footer Checkout */}
        {!submittedOrder && lines.length > 0 && (
          <form
            onSubmit={handleCheckout}
            className="border-t border-hairline bg-parchment px-6 py-5"
          >
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-walnut">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-walnut">
                <span>Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-hairline pt-2 text-base font-semibold text-ink">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your name for pickup"
              className="mt-4 w-full rounded-xl border border-hairline bg-linen px-3.5 py-2.5 text-sm text-ink placeholder:text-walnut/60 focus:border-sage focus:outline-none"
            />

            <button
              type="submit"
              className="mt-3 w-full rounded-full bg-sage py-3.5 text-xs font-semibold tracking-[0.14em] text-linen uppercase transition-colors hover:bg-sage-dark"
            >
              Place Pickup Order · ${total.toFixed(2)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
