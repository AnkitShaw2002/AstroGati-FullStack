interface GemstoneGalleryProps {
  name: string;
  photos: string[];
  activeImage: string;
  onSelectImage: (image: string) => void;
}

export default function GemstoneGallery({
  name,
  photos,
  activeImage,
  onSelectImage,
}: GemstoneGalleryProps) {
  return (
    <section
      className="gemstone-gallery"
      aria-label={`${name} photos`}
    >
      <div className="gemstone-main-image">
        {activeImage ? (
          <img
            src={activeImage}
            alt={name}
          />
        ) : (
          <div className="product-image-placeholder">
            <span aria-hidden="true">&#10022;</span>
            <small>AstroGati gemstone</small>
          </div>
        )}
      </div>

      {photos.length > 1 && (
        <div
          className="gemstone-thumbnails"
          aria-label="Choose a product photo"
        >
          {photos.map((photo, index) => (
            <button
              key={`${photo}-${index}`}
              type="button"
              onClick={() => onSelectImage(photo)}
              aria-label={`Show product image ${index + 1}`}
              aria-pressed={activeImage === photo}
              className={activeImage === photo ? "active" : ""}
            >
              <img
                src={photo}
                alt=""
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
