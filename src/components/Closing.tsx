import { getHome } from "@/lib/content";
import { Arrow, Button, Container } from "./ui";

/** The one closing invitation, shared by Home and About. */
export function Closing() {
  const h = getHome();
  return (
    <section aria-labelledby="closing" className="pb-14 sm:pb-16">
      <Container>
        <div className="on-dark grid gap-6 rounded-2xl bg-ink px-6 py-10 text-ivory sm:px-10 sm:py-12 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-10">
          <h2 id="closing" className="text-3xl font-medium sm:text-4xl">{h.closing_title}</h2>
          <div>
            <p className="text-base text-ivory/90 sm:text-lg">{h.closing_body}</p>
            <div className="mt-7">
              <Button href="/contact/" variant="gold">Get in touch <Arrow /></Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
