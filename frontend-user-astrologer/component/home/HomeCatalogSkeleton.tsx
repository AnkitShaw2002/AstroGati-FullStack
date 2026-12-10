export default function HomeCatalogSkeleton() {
  return (
    <div className="content-section">
      <div className="section-inner grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            className="skeleton"
            key={index}
          />
        ))}
      </div>
    </div>
  );
}
