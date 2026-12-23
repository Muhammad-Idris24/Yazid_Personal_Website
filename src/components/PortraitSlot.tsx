import Image from "next/image";

/**
 * Shows the owner-approved portrait when one is set in Site settings.
 * Otherwise a neutral designed slot — never a generated or stock face.
 */
export function PortraitSlot({ src, alt, initials }: { src: string; alt: string; initials: string }) {
  return (
    <div className="relative aspect-square w-full max-w-[26rem]">
      <div className="absolute inset-0 rounded-full bg-clay" />
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 26rem, 80vw" className="rounded-full object-cover" priority />
      ) : (
        <div aria-hidden className="absolute inset-0 grid place-items-center">
          <div className="absolute inset-[12%] rounded-full border border-ivory/30" />
          <div className="absolute inset-[26%] rounded-full border border-ivory/20" />
          <span className="font-serif text-6xl font-medium tracking-tight text-ivory sm:text-6xl">{initials}</span>
        </div>
      )}
    </div>
  );
}
