import manifest from "../../assets/projects/images.manifest.json";

type ImageName = keyof typeof manifest;
type ImageData = (typeof manifest)[ImageName];

const imageUrls = import.meta.glob<string>("../../assets/projects/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

function imageUrl(file: string) {
  const entry = Object.entries(imageUrls).find(([path]) => path.endsWith(`/${file}`));
  if (!entry) throw new Error(`Missing project image asset: ${file}`);
  return entry[1];
}

export function getImageSources(name: ImageName) {
  const data: ImageData = manifest[name];
  const variants = [...data.variants]
    .filter((variant) => variant.width <= data.maxWidth)
    .sort((a, b) => a.width - b.width);
  const largest = variants[variants.length - 1];
  if (!largest) return null;
  return {
    src: imageUrl(largest.file),
    srcSet: variants.map((variant) => `${imageUrl(variant.file)} ${variant.width}w`).join(", "),
    width: largest.width,
    height: largest.height,
  };
}

/** Marks an image as loaded (cached images immediately) so CSS can fade it in. */
function markLoaded(el: HTMLImageElement | null) {
  if (!el) return;
  if (el.complete) {
    el.dataset["loaded"] = "1";
    return;
  }
  const done = () => {
    el.dataset["loaded"] = "1";
  };
  el.addEventListener("load", done, { once: true });
  el.addEventListener("error", done, { once: true });
}

export function ResponsiveImage({
  name,
  alt,
  sizes,
  priority = false,
  eager = false,
  className = "",
}: {
  name: ImageName;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Load now (not lazily) without raising fetch priority: used by slideshows. */
  eager?: boolean;
  className?: string;
}) {
  const data: ImageData = manifest[name];
  const sources = getImageSources(name);
  if (!sources) return null;

  return (
    <span
      className={`responsive-image${className ? ` ${className}` : ""}`}
      data-priority={priority ? "" : undefined}
      style={{ aspectRatio: data.aspect.replace("/", " / "), backgroundColor: data.dominantColor }}
    >
      <img
        ref={markLoaded}
        src={sources.src}
        srcSet={sources.srcSet}
        sizes={sizes}
        width={sources.width}
        height={sources.height}
        alt={alt}
        loading={priority || eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </span>
  );
}
