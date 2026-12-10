import { education, profile, site, stack } from "./content";

// schema.org data for search engines: a profile page about one person.
export function profileJsonLd() {
  const pageUrl = `${site.url}/`;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl}#profile`,
    url: pageUrl,
    name: site.title,
    description: site.description,
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      "@id": `${pageUrl}#person`,
      name: profile.name,
      givenName: profile.firstName,
      familyName: profile.lastName,
      alternateName: profile.alternateNames,
      jobTitle: profile.role,
      description: profile.tagline,
      url: pageUrl,
      image: `${site.url}/images/portrait-640.webp`,
      email: `mailto:${profile.links.email}`,
      sameAs: [profile.links.linkedin, profile.links.telegram],
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.city,
        addressCountry: profile.countryCode,
      },
      alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.context })),
      knowsAbout: stack.flatMap((s) => s.items),
    },
  };
}

// Escapes "<" so the JSON can't close the surrounding <script> tag.
export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
