import { Check, Clipboard, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { copyText } from "@/lib/copy-text";

export function ResumeButton() {
  const [started, setStarted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const handleDownload = () => {
    setStarted(true);

    if (timer.current) clearTimeout(timer.current);

    timer.current = setTimeout(() => {
      setStarted(false);
    }, 2400);
  };

  return (
    <>
      <Button variant="outline" asChild className={`min-w-40 ${started ? "action-success" : ""}`}>
        <a href="/resume.pdf" download="Akshay-Atam-Resume.pdf" onClick={handleDownload}>
          {started ? <Check /> : <Download />}
          {started ? "Download started" : "Download resume"}
        </a>
      </Button>

      <span aria-live="polite" className="sr-only">
        {started ? "Resume download started" : ""}
      </span>
    </>
  );
}

export function CopyEmailButton() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle"),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const copy = async () => {
    const ok = await copyText(site.email);
    setState(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  };
  const label = state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy email";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        variant="outline"
        onClick={() => {
          copy().catch((error: unknown) => {
            console.error("Could not copy email:", error);
            setState("failed");
          });
        }}
        className={`min-w-32 ${state === "copied" ? "action-success" : ""}`}
      >
        {state === "copied" ? <Check /> : <Clipboard />}
        {label}
      </Button>
      <span aria-live="polite" className="sr-only">
        {state === "copied"
          ? `${site.email} copied to clipboard`
          : state === "failed"
            ? "Copying failed"
            : ""}
      </span>
      {state === "failed" && (
        <a
          href={`mailto:${site.email}`}
          className="body-small text-foreground underline underline-offset-4"
        >
          {site.email}
        </a>
      )}
    </div>
  );
}

export function AboutActions() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <ResumeButton />
      <CopyEmailButton />
    </div>
  );
}
