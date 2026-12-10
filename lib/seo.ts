import { education, profile, projectById, roles, site, stackGroups } from "@/content";
import { isOngoing } from "./period";
import { portraitImage } from "./images";

// schema.org data for search engines: a profile page about one person.
export function profileJsonLd() {
  const pageUrl = `${site.url}/`;
  // The employer of the current role (a role at one of the listed projects), if there is one.
  const current = roles.find((role) => role.org && isOngoing(role.period));
  const employer = current?.org ? projectById(current.org) : undefined;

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
      ...(employer && { worksFor: { "@type": "Organization", name: employer.name, url: employer.url } }),
      description: profile.tagline,
      url: pageUrl,
      image: `${site.url}${portraitImage().src}`,
      email: `mailto:${profile.links.email}`,
      sameAs: [profile.links.linkedin, profile.links.telegram],
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.city,
        addressCountry: profile.countryCode,
      },
      alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.school, url: e.url })),
      knowsAbout: stackGroups.flatMap((group) => group.items),
    },
  };
}

// Escapes "<" so the JSON can't close the surrounding <script> tag.
export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
