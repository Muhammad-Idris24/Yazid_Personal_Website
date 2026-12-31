import { getAbout, getOrganisations, getPhoto, getProfile, getSettings } from "@/lib/content";
import { metadataBase, siteUrl } from "@/lib/site";
import { JsonLd } from "./ui";

/** Structured profile for search engines. Every value also appears in the visible profile. */
export function PersonJsonLd() {
  const s = getSettings();
  const images = [s.portrait, getPhoto(getAbout().portrait)?.src].filter((x): x is string => !!x);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${metadataBase.origin}/#person`,
        name: s.name,
        alternateName: ["Yazid S. Mikail", "Yazid Mikail"],
        image: images.map((x) => new URL(x, metadataBase).toString()),
        jobTitle: s.headline,
        description: getProfile().bio_50,
        url: siteUrl,
        sameAs: [s.linkedin_url, s.x_url, s.instagram_url].filter(Boolean),
        nationality: { "@type": "Country", name: "Nigeria" },
        homeLocation: { "@type": "Place", name: s.location },
        knowsAbout: ["Artificial intelligence", "Climate policy", "Sustainable Development Goals", "Organisational strategy", "Facilitation", "Data governance"],
        knowsLanguage: ["en", "ha", "yo"],
        worksFor: getOrganisations().filter((o) => o.role).map((o) => ({ "@type": "Organization", name: o.name, ...(o.website ? { url: o.website } : {}) })),
        alumniOf: { "@type": "CollegeOrUniversity", name: "Ahmadu Bello University, Zaria" },
      }}
    />
  );
}
