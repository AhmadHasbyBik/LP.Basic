import manifest from "@/content/images.generated.json";

type Entry = {
  width: number;
  height: number;
  sources: { w: number; src: string }[];
  fallback: string;
  placeholder: string;
};

const images = manifest as Record<string, Entry>;

export function hasImage(name?: string): name is string {
  return Boolean(name && images[name]);
}

/**
 * <picture> dengan srcset WebP multi-ukuran dari scripts/optimize-images.mjs.
 * `name` = nama file di assets/ tanpa ekstensi (huruf kecil, spasi → "-").
 */
export function ResponsiveImage({
  name,
  alt,
  sizes = "100vw",
  className = "",
  priority = false,
}: {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const img = images[name];
  if (!img) return null;
  return (
    <picture>
      <source type="image/webp" srcSet={img.sources.map((s) => `${s.src} ${s.w}w`).join(", ")} sizes={sizes} />
      <img
        src={img.fallback}
        width={img.width}
        height={img.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
        style={{ backgroundImage: `url(${img.placeholder})`, backgroundSize: "cover" }}
      />
    </picture>
  );
}
