"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useCart } from "@/features/catalog/hooks/useCart";
import { cartErrorMessage } from "@/features/catalog/utils/cartErrorMessage";

export default function CartContents() {
  const { entries, remove, update, clear } = useCart();
  const total = entries.reduce((sum, entry) => sum + entry.gemstone.price * entry.quantity, 0);
  const showCartError = (error: unknown) => toast.error(cartErrorMessage(error));
  if (!entries.length) {
    return (
      <div className="empty-state mt-8">
        <p>Your basket is waiting for something special.</p>
        <Link
          className="button-primary mt-5"
          href="/shop"
        >
          Explore gemstones &rarr;
        </Link>
      </div>
    );
  }
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="grid content-start gap-4">
        {entries.map(({ gemstone, quantity }) => (
          <article
            className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            key={gemstone.id}
          >
            {gemstone.image ? (
              <img
                src={gemstone.image}
                alt={gemstone.name}
                width={96}
                height={96}
                className="size-24 rounded-xl object-cover"
              />
            ) : (
              <div
                className="size-24 rounded-xl bg-white/5"
                aria-label="No product image available"
              />
            )}
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-semibold">{gemstone.name}</h2>
              <div className="mt-2 flex items-center gap-3">
                <button
                  className="chip"
                  type="button"
                  aria-label={`Decrease ${gemstone.name} quantity`}
                  onClick={() => {
                    void update(gemstone.id, quantity - 1).catch(showCartError);
                  }}
                >
                  −
                </button>
                <span className="card-meta">Qty {quantity}</span>
                <button
                  className="chip"
                  type="button"
                  aria-label={`Increase ${gemstone.name} quantity`}
                  onClick={() => {
                    void update(gemstone.id, quantity + 1).catch(showCartError);
                  }}
                >
                  +
                </button>
              </div>
              <strong>₹{(gemstone.price * quantity).toLocaleString("en-IN")}</strong>
            </div>
            <button
              className="chip"
              type="button"
              onClick={() => {
                void remove(gemstone.id)
                  .then(() => toast.success("Item removed from basket"))
                  .catch(showCartError);
              }}
            >
              Remove
            </button>
          </article>
        ))}
      </div>
      <aside className="h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Order summary</h2>
          <button
            type="button"
            className="text-xs text-rose-400"
            onClick={() => {
              void clear()
                .then(() => toast.success("Basket cleared"))
                .catch(showCartError);
            }}
          >
            Clear basket
          </button>
        </div>
        <p className="mt-4 flex justify-between text-sm text-gray-300">
          <span>Subtotal</span>
          <strong className="text-white">₹{total.toLocaleString("en-IN")}</strong>
        </p>
        <p className="card-meta mt-2">Shipping and taxes are calculated at checkout.</p>
        <button
          className="add-cart"
          type="button"
          onClick={() => toast.info("Checkout will be available soon")}
        >
          Continue to checkout
        </button>
      </aside>
    </div>
  );
}
