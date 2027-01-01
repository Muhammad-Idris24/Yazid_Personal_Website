import Image from "next/image";
import Link from "next/link";
import { getAuthor, getSettings } from "@/lib/content";
import { Arrow } from "./ui";

/** Yazid's round photo from Article author in the CMS. Decorative: his name is always beside it. */
function AuthorPhoto({ size, className }: { size: string; className: string }) {
  const a = getAuthor();
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full bg-stone ring-1 ring-ink/10 ${className}`}>
      <Image src={a.photo} alt="" fill sizes={size} quality={85} className="object-cover" style={{ objectPosition: a.photo_position }} />
    </span>
  );
}

/** Under an article's title: the photo beside the byline, with the date and views below it. */
export function ArticleByline({ author, photo, children }: { author: string; photo: boolean; children: React.ReactNode }) {
  return (
    <div className="mt-6 flex items-center gap-3.5">
      {photo && <AuthorPhoto size="3rem" className="size-12" />}
      <div className="min-w-0 text-sm">
        <p className="text-left font-semibold">{author}</p>
        <p className="mt-0.5 text-left text-ink/75">{children}</p>
      </div>
    </div>
  );
}

/** After an article: who wrote it, in a few lines. */
export function AboutTheAuthor() {
  return (
    <section aria-label="About the author" className="flex max-w-[78ch] flex-col gap-4 sm:flex-row sm:gap-5">
      <AuthorPhoto size="5rem" className="size-16 sm:size-20" />
      <div className="min-w-0">
        <p className="text-left font-serif text-xl font-medium">{getSettings().name}</p>
        <p className="mt-1.5 text-ink/80">{getAuthor().bio}</p>
        <Link href="/about/" className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:text-clay">More about me <Arrow /></Link>
      </div>
    </section>
  );
}
