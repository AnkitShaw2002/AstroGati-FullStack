import MyKundaliContent from "@/features/catalog/component/MyKundaliContent";

export default function KundaliPage() {
  return (
    <main className="listing-page">
      <div className="section-inner">
        <span className="eyebrow">Your birth chart</span>
        <h1 className="listing-title">Your Kundali</h1>
        <p className="hero-copy">
          View your saved birth details and Kundali chart, or create another chart.
        </p>
        <MyKundaliContent />
      </div>
    </main>
  );
}
