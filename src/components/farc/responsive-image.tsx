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
  const variants = [...data.variants].sort((a, b) => a.width - b.width);
  const largest = variants[variants.length - 1];
  if (!largest) return null;
  const srcSet = variants
    .map((variant) => `${imageUrl(variant.file)} ${variant.width}w`)
    .join(", ");

  return (
    <span
      className={`responsive-image${className ? ` ${className}` : ""}`}
      style={{ aspectRatio: data.aspect.replace("/", " / "), backgroundColor: data.placeholder }}
    >
      <img
        src={imageUrl(largest.file)}
        srcSet={srcSet}
        sizes={sizes}
        width={largest.width}
        height={largest.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </span>
  );
}
