import Link from "next/link";
import CartContents from "@/features/catalog/component/CartContents";

export default function CartPage() {
  return (
    <main className="listing-page">
      <div className="section-inner">
        <span className="eyebrow">Your selection</span>
        <h1 className="listing-title">Your basket</h1>
        <p className="hero-copy">Review the gemstones you have selected.</p>
        <CartContents />
        <Link
          className="view-all"
          href="/shop"
        >
          Continue shopping →
        </Link>
      </div>
    </main>
  );
}
