"use client";

import { toast } from "sonner";
import type { Gemstone } from "@/features/typescript/catalog.type";
import { useCart } from "@/features/catalog/hooks/useCart";
import { cartErrorMessage } from "@/features/catalog/utils/cartErrorMessage";

interface GemstonePurchasePanelProps {
  gemstone: Gemstone;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function GemstonePurchasePanel({ gemstone }: GemstonePurchasePanelProps) {
  const { add } = useCart();
  const [overview = "", ...highlights] = (gemstone.description ?? "")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);

  const handleAddToCart = async () => {
    try {
      await add(gemstone);
      toast.success(`${gemstone.name} added to your basket`);
    } catch (error: unknown) {
      toast.error(cartErrorMessage(error));
    }
  };

  return (
    <section
      className="gemstone-detail-copy"
      aria-label={`${gemstone.name} details`}
    >
      <div className="gemstone-detail-kicker">
        <span>{gemstone.category || "Gemstone"}</span>
        {gemstone.planet && <span>{gemstone.planet}</span>}
      </div>

      <h1>{gemstone.name}</h1>
      {gemstone.hindiName && <p className="gemstone-hindi-name">{gemstone.hindiName}</p>}

      {gemstone.rating > 0 && (
        <p className="gemstone-rating">
          <span aria-hidden="true">&#9733;</span>
          <strong>{gemstone.rating.toFixed(1)}</strong>
          <span>Customer rating</span>
        </p>
      )}

      <div className="gemstone-detail-price">
        {gemstone.price > 0 ? (
          <strong>{formatPrice(gemstone.price)}</strong>
        ) : (
          <strong>Contact us for price</strong>
        )}
        {gemstone.mrp > gemstone.price && <del>{formatPrice(gemstone.mrp)}</del>}
      </div>

      {overview && <p className="gemstone-description">{overview}</p>}

      {highlights.length > 0 && (
        <ul
          className="gemstone-highlight-list"
          aria-label="Traditional associations"
        >
          {highlights.map((highlight, index) => (
            <li key={`${index}-${highlight}`}>{highlight}</li>
          ))}
        </ul>
      )}

      <button
        type="button"
        className="gemstone-add-button"
        onClick={() => void handleAddToCart()}
      >
        Add to cart
      </button>
    </section>
  );
}
