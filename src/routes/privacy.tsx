import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/portfolio/core";
import { site } from "@/content/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Akshay Atam" },
      {
        name: "description",
        content: "A concise privacy notice for the Akshay Atam portfolio website.",
      },
      { property: "og:title", content: "Privacy — Akshay Atam" },
      {
        property: "og:description",
        content: "Privacy information for the Akshay Atam portfolio website.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="site-container pb-20">
      <PageIntro
        eyebrow="Information"
        title="Privacy"
        description="How this website handles your information."
      />

      <article className="prose-custom mx-auto w-full max-w-2xl py-12">
        <h2>Overview</h2>
        <p>
          This is my personal portfolio, where I share my work, projects, and writing. You do not
          need to create an account to browse the website.
        </p>

        <h2>Information you provide</h2>
        <p>
          When you use the contact form, I receive your name, email address, subject, and message. I
          use this information to respond to your enquiry and maintain relevant correspondence.
        </p>
        <p>
          Contact form submissions are processed by Formspree and delivered to my email inbox.
          Formspree may also process technical information to operate its service and prevent abuse.
        </p>
        <p>
          If you contact me directly by email, your correspondence is handled by your email provider
          and mine. Please avoid including passwords, financial information, or other sensitive
          personal information in your messages.
        </p>

        <h2>Technical information</h2>
        <p>
          The website relies on third-party services for hosting, content delivery, and typography.
          These services may process information such as IP addresses, browser details, and request
          metadata to deliver their services, maintain security, and prevent abuse.
        </p>
        <p>
          Technical errors may be logged to help diagnose problems and maintain website reliability.
        </p>

        <h2>Third-party services</h2>
        <p>The website uses the following services:</p>
        <ul>
          <li>
            <a href="https://formspree.io/legal/privacy-policy/">Formspree</a> for contact form
            submissions.
          </li>
          <li>
            <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a> for website hosting,
            delivery, and security.
          </li>
          <li>
            <a href="https://www.sanity.io/legal/privacy">Sanity</a> for content management and
            delivery.
          </li>
          <li>
            <a href="https://policies.google.com/privacy">Google Fonts</a> for website typography.
          </li>
        </ul>
        <p>
          This website uses locally hosted fonts. Font files are served as part of the website
          rather than requested from external font providers.
        </p>
        <p>
          Each provider handles information according to its applicable privacy practices and
          service agreements.
        </p>

        <h2>Browser storage</h2>
        <p>
          This website uses your browser's local storage to remember your light or dark theme
          preference. You can remove this preference by clearing the website's stored data through
          your browser settings.
        </p>

        <h2>Data retention</h2>
        <p>
          Contact messages and related correspondence may be retained for as long as necessary to
          respond to enquiries, maintain relevant records, or meet applicable legal obligations.
          Third-party services may retain information according to their own retention practices.
        </p>

        <h2>External links</h2>
        <p>
          This website contains links to external websites, including GitHub, LinkedIn, and
          Instagram. Their privacy practices are independent of this website.
        </p>

        <h2>Your information</h2>
        <p>
          You may contact me to request access to, correction of, or deletion of personal
          information you have provided through this website, subject to applicable legal
          requirements.
        </p>
        <p>
          For privacy-related questions or requests, email me at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>Changes to this notice</h2>
        <p>
          This notice may be updated when the website's functionality, services, or data handling
          practices change.
        </p>

        <p className="text-sm text-muted-foreground">Last updated December 5, 2026.</p>
      </article>
    </div>
  );
}
