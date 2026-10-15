/**
 * ImageFit — shows the WHOLE image (never cropped) inside any frame, and fills
 * leftover space with a blurred copy of the same image, so banners with
 * different aspect ratios all look clean.
 *
 * Size the frame from outside with `className` (e.g. "aspect-[16/10] w-full").
 * Use `imgClassName` for hover effects on the sharp image.
 */
export default function ImageFit({
  src,
  alt = "",
  width = 1800,
  height = 950,
  priority = false,
  className = "",
  imgClassName = "",
}) {
  const loading = priority ? "eager" : "lazy";

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: "#e4edf9" }}
    >
      {/* Blurred backdrop: fills empty space, hidden from screen readers */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        style={{ filter: "blur(24px)", transform: "scale(1.15)" }}
      />

      {/* Sharp image: always fully visible */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={`relative z-[1] h-full w-full object-contain object-center ${imgClassName}`}
      />
    </div>
  );
}
