const STAR_PATH =
  "M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z";

/** A row of filled stars, announced to screen readers as "Rated N out of 5". */
export function StarRating({ rating = 5, className = "" }: { rating?: number; className?: string }) {
  return (
    <div role="img" aria-label={`Rated ${rating} out of 5`} className={`flex gap-1.5 ${className}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          aria-hidden
          className={`size-6 ${i < rating ? "fill-highlight" : "fill-white/15"}`}
        >
          <path d={STAR_PATH} />
        </svg>
      ))}
    </div>
  );
}
