import Image from "next/image";
import { getPhoto } from "@/lib/content";

/**
 * A photo from content/photos.json, cropped to the given aspect ratio for display only
 * (the file itself is never altered). Captions come from the CMS and state only what is
 * visible in the photo.
 */
export function Photo({
  id,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  caption = true,
  priority = false,
  className = "",
}: {
  id: string;
  aspect?: string;
  sizes?: string;
  caption?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const p = getPhoto(id);
  if (!p) return null;
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden rounded-2xl bg-stone ${aspect}`}>
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={85}
          className="object-cover"
          style={{ objectPosition: p.position }}
        />
      </div>
      {caption && p.caption && <figcaption className="mt-3 text-sm text-ink/70">{p.caption}</figcaption>}
    </figure>
  );
}

/** A responsive grid of captioned photos. */
export function PhotoGrid({ ids, aspect = "aspect-[4/5]", className = "" }: { ids: string[]; aspect?: string; className?: string }) {
  return (
    <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {ids.map((id) => (
        <Photo key={id} id={id} aspect={aspect} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
      ))}
    </div>
  );
}
