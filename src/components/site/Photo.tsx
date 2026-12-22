import { cn } from "@/lib/utils";
import { photo, type PhotoName } from "@/lib/photos";

interface PhotoProps {
  name: PhotoName;
  alt: string;
  className?: string;
  /** The first image a visitor sees: load it straight away. */
  priority?: boolean;
  sizes?: string;
}

export function Photo({ name, alt, className, priority = false, sizes }: PhotoProps) {
  const info = photo(name);
  return (
    <img
      src={info.src}
      width={info.width}
      height={info.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      {...(sizes ? { sizes } : {})}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
