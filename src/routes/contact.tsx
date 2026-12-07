import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type SubmitEvent } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageIntro, SocialLinks } from "@/components/portfolio/core";
import { site } from "@/content/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Akshay Atam" },
      {
        name: "description",
        content:
          "Get in touch with Akshay Atam about software engineering, AI systems, product work, or collaboration.",
      },
      { property: "og:title", content: "Contact — Akshay Atam" },
      {
        property: "og:description",
        content: "Start a conversation about thoughtful software and AI work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/xkjbwzbr";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

function Contact() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const submissionLock = useRef(false);
  const formDisabled = state === "loading" || state === "success";

  const submit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submissionLock.current) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};

    if (!name) {
      next.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }

    if (!subject) {
      next.subject = "Please add a subject.";
    }

    if (message.length < 10) {
      next.message = "Please write at least 10 characters.";
    }

    setErrors(next);

    if (Object.keys(next).length > 0) {
      setState("idle");
      return;
    }

    submissionLock.current = true;
    setState("loading");

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed: ${response.status}`);
      }

      form.reset();
      setState("success");
    } catch (error: unknown) {
      console.error("Contact form submission failed:", error);

      submissionLock.current = false;
      setState("error");
    }
  };

  return (
    <div className="site-container pb-20">
      <PageIntro
        eyebrow="CONTACT_06"
        title="Contact"
        description="Have an interesting idea, a project in mind, or just want to say hello? I'd love to hear from you."
      />
      <div className="grid gap-14 py-16 md:grid-cols-[.8fr_1.2fr]">
        <aside>
          <p className="font-display text-2xl">Let’s start a conversation.</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 block text-sm text-accent-mark underline underline-offset-4"
          >
            {site.email}
          </a>
          <div className="mt-6">
            <SocialLinks showLabels />
          </div>
          <p className="mt-8 max-w-xs text-xs leading-5 text-muted-foreground">
            You can reach me through this form or email me directly. I'll get back to you as soon as
            I can.
          </p>
        </aside>
        <form
          onSubmit={(event) => {
            submit(event).catch((error: unknown) => {
              console.error("Contact form submission failed:", error);
              submissionLock.current = false;
              setState("error");
            });
          }}
          noValidate
          className="space-y-6"
          aria-describedby="form-privacy form-status"
          aria-busy={state === "loading"}
        >
          <fieldset disabled={formDisabled} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" error={errors.name} />

              <Field label="Email" name="email" type="email" error={errors.email} />
            </div>

            <Field label="Subject" name="subject" error={errors.subject} />
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                rows={7}
                className="mt-2"
                required
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p id="message-error" className="mt-2 text-xs text-destructive">
                  {errors.message}
                </p>
              )}
            </div>
          </fieldset>
          <p id="form-privacy" className="text-xs leading-5 text-muted-foreground">
            Your information is processed by Formspree and used to respond to your message. See the{" "}
            <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground">
              privacy notice
            </Link>{" "}
            for more information.
          </p>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                disabled={formDisabled}
                variant={state === "success" ? "outline" : "default"}
                className={state === "success" ? "action-success disabled:opacity-100" : undefined}
              >
                {state === "loading" ? (
                  <>
                    <LoaderCircle
                      className="animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    Sending…
                  </>
                ) : state === "success" ? (
                  <>
                    <Check aria-hidden="true" />
                    Message sent
                  </>
                ) : state === "error" ? (
                  "Try again"
                ) : (
                  "Send message"
                )}
              </Button>

              {state === "success" && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    submissionLock.current = false;
                    setErrors({});
                    setState("idle");
                  }}
                >
                  Send another message
                </Button>
              )}
            </div>

            <p
              id="form-status"
              aria-live="polite"
              className={`body-small max-w-sm ${
                state === "success"
                  ? "text-success"
                  : state === "error"
                    ? "text-destructive"
                    : "text-muted-foreground"
              }`}
            >
              {state === "success" ? (
                "Your message has been sent. Thank you for getting in touch."
              ) : state === "error" ? (
                <>
                  Could not confirm delivery. Please try again or email me directly at{" "}
                  <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                    {site.email}
                  </a>
                  .
                </>
              ) : Object.keys(errors).length ? (
                "Please correct the highlighted fields."
              ) : (
                ""
              )}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string | undefined;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        className="mt-2"
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
