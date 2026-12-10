const ASTROLOGER_SKELETON_COUNT = 8;

export default function Loading() {
  return (
    <main
      className="listing-page"
      aria-busy="true"
    >
      <div className="section-inner">
        <p
          role="status"
          className="sr-only"
        >
          Loading astrologers
        </p>

        <span className="eyebrow">Verified guidance</span>
        <h1 className="listing-title">Find your astrologer</h1>
        <p className="hero-copy">
          Connect with experienced astrologers for thoughtful guidance on your journey.
        </p>

        <div
          className="listing-tools"
          aria-hidden="true"
        >
          <div className="h-[46px] animate-pulse rounded-xl bg-black/5 dark:bg-white/10" />
          <div className="h-[46px] animate-pulse rounded-xl bg-black/5 dark:bg-white/10" />
          <div className="h-[46px] animate-pulse rounded-xl bg-black/5 dark:bg-white/10" />
        </div>

        <div
          className="cards-grid"
          aria-hidden="true"
        >
          {Array.from({ length: ASTROLOGER_SKELETON_COUNT }, (_, index) => (
            <div
              className="skeleton"
              key={index}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
