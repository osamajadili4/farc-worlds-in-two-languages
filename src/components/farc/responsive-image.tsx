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

export function ResponsiveImage({
  name,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  name: ImageName;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const data: ImageData = manifest[name];
  const sources = getImageSources(name);
  if (!sources) return null;

  return (
    <span
      className={`responsive-image${className ? ` ${className}` : ""}`}
      style={{ aspectRatio: data.aspect.replace("/", " / "), backgroundColor: data.dominantColor }}
    >
      <img
        src={sources.src}
        srcSet={sources.srcSet}
        sizes={sizes}
        width={sources.width}
        height={sources.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </span>
  );
}
