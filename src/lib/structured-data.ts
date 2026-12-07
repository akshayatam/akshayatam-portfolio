import { site } from "@/content/site";
import { canonicalUrl, SITE_URL } from "@/lib/seo";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.name,
  jobTitle: site.role,
  url: SITE_URL,
  sameAs: [site.socials.github, site.socials.linkedin, site.socials.instagram],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: site.name,
  url: canonicalUrl("/"),
  description: site.intro,
  inLanguage: "en",
  author: personSchema,
};

export const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: canonicalUrl("/about"),
  name: `About - ${site.name}`,
  mainEntity: personSchema,
};

export function jsonLd(data: Record<string, unknown>) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
