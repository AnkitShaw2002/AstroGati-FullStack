"use client";

import Link from "next/link";
import { toast } from "sonner";
import type { Gemstone } from "@/features/typescript/catalog.type";
import { useCart } from "@/features/catalog/hooks/useCart";
import { cartErrorMessage } from "@/features/catalog/utils/cartErrorMessage";

export default function GemstoneCard({ gemstone }: { gemstone: Gemstone }) {
  const { add } = useCart();
  const discount =
    gemstone.mrp > gemstone.price && gemstone.price > 0
      ? Math.round((1 - gemstone.price / gemstone.mrp) * 100)
      : 0;
  const detailHref = `/shop/${encodeURIComponent(gemstone.id)}`;
  return (
    <article className="gem-card gem-card-modern">
      <Link
        className="gem-card-image-link"
        href={detailHref}
        aria-label={`View ${gemstone.name}`}
      >
        {gemstone.image?.trim() ? (
          <img
            src={gemstone.image.trim()}
            alt={gemstone.name}
            width={600}
            height={600}
            loading="lazy"
          />
        ) : (
          <div
            className="product-image-placeholder"
            aria-label={`${gemstone.name} image unavailable`}
          >
            <span aria-hidden="true">✦</span>
            <small>AstroGati gemstone</small>
          </div>
        )}
        {discount > 0 && <span className="gem-discount-badge">{discount}% off</span>}
      </Link>
      <div className="gem-card-body">
        <div className="gem-card-labels">
          <small>{gemstone.category}</small>
          {gemstone.planet && <small>{gemstone.planet}</small>}
        </div>
        <h3>
          <Link href={detailHref}>{gemstone.name}</Link>
        </h3>
        {gemstone.description && <p className="gem-card-description">{gemstone.description}</p>}
        <div className="gem-price-row">
          {gemstone.price > 0 ? (
            <span className="price">₹{gemstone.price.toLocaleString("en-IN")}</span>
          ) : (
            <span className="card-meta">Price unavailable</span>
          )}
          {gemstone.mrp > gemstone.price && (
            <span className="old-price">₹{gemstone.mrp.toLocaleString("en-IN")}</span>
          )}
          {discount > 0 && <span className="discount">{discount}% off</span>}
        </div>
        <div className="gem-card-actions">
          <Link
            className="gem-view-button"
            href={detailHref}
          >
            View details
          </Link>
          <button
            className="add-cart"
            type="button"
            onClick={() => {
              void add(gemstone)
                .then(() => toast.success(`${gemstone.name} added to your basket`))
                .catch((error: unknown) => toast.error(cartErrorMessage(error)));
            }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
