"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryPhoto = { id: string; src: string; width: number; height: number; position: string; alt: string; caption: string };

const COLS: Record<2 | 3 | 4, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
};

/**
 * Uniform thumbnail grid (consistent crop for a tidy layout). Selecting a photo opens it
 * uncropped in a viewer with its caption; arrow keys move between photos, Esc closes.
 */
export function Gallery({
  photos,
  cols = 4,
  aspect = "aspect-[3/2]",
  captions = true,
  className = "",
}: {
  photos: GalleryPhoto[];
  cols?: 2 | 3 | 4;
  aspect?: string;
  captions?: boolean;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className={`grid gap-x-5 gap-y-7 ${COLS[cols]} ${className}`}>
        {photos.map((p, i) => (
          <li key={p.id}>
            <figure>
              <button
                type="button"
                onClick={() => show(i)}
                className={`group relative block w-full overflow-hidden rounded-lg bg-stone ring-1 ring-ink/5 ${aspect}`}
                aria-label={`View photo: ${p.caption || p.alt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={cols === 4 ? "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw" : cols === 3 ? "(min-width: 768px) 30vw, 50vw" : "50vw"}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  style={{ objectPosition: p.position }}
                />
              </button>
              {captions && p.caption && (
                <figcaption className="mt-2.5 line-clamp-2 text-xs leading-snug text-ink/65 sm:text-[0.8rem]">{p.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="m-auto h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 backdrop:bg-ink-900/90"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="relative h-full max-h-[78dvh] w-full max-w-6xl">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={85} className="object-contain" />
            </div>
            <div className="flex w-full max-w-6xl items-start justify-between gap-6 text-ivory">
              <p className="text-sm text-ivory/85">{current.caption || current.alt}</p>
              <p className="shrink-0 text-xs tabular-nums text-ivory/60">
                {open! + 1} / {photos.length}
              </p>
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              {photos.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} className="rounded-full bg-ivory/10 px-3 py-2 text-sm text-ivory hover:bg-ivory/20" aria-label="Previous photo">←</button>
                  <button type="button" onClick={() => step(1)} className="rounded-full bg-ivory/10 px-3 py-2 text-sm text-ivory hover:bg-ivory/20" aria-label="Next photo">→</button>
                </>
              )}
              <button type="button" onClick={close} className="rounded-full bg-ivory/10 px-3 py-2 text-sm text-ivory hover:bg-ivory/20" aria-label="Close photo viewer">✕</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
