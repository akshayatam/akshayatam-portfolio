import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Journal", to: "/journal" },
  { label: "Blog", to: "/blog" },
  { label: "Tech Stack", to: "/tech-stack" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t==='dark'||(!t&&matchMedia('(prefers-color-scheme:dark)').matches))}catch(e){}`,
      }}
    />
  );
}

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const toggle = () => {
    const next = !getThemeSnapshot();
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      title={`Switch to ${dark ? "light" : "dark"} mode`}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}

function NavLinks({ mobile = false, onItemClick }: { mobile?: boolean; onItemClick?: () => void }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      {nav.map((item) => {
        const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
        const className = cn("nav-link", active && "nav-link-active", mobile && "py-2 text-2xl");
        const common = { className, ...(onItemClick ? { onClick: onItemClick } : {}) };
        if (item.to === "/projects")
          return (
            <Link key={item.to} to="/projects" search={{ page: 1, q: "", tag: "" }} {...common}>
              {item.label}
            </Link>
          );
        if (item.to === "/journal")
          return (
            <Link key={item.to} to="/journal" search={{ page: 1, q: "", type: "" }} {...common}>
              {item.label}
            </Link>
          );
        if (item.to === "/blog")
          return (
            <Link key={item.to} to="/blog" search={{ page: 1, q: "", tag: "" }} {...common}>
              {item.label}
            </Link>
          );
        if (item.to === "/")
          return (
            <Link key={item.to} to="/" {...common}>
              {item.label}
            </Link>
          );
        if (item.to === "/tech-stack")
          return (
            <Link key={item.to} to="/tech-stack" {...common}>
              {item.label}
            </Link>
          );
        if (item.to === "/about")
          return (
            <Link key={item.to} to="/about" {...common}>
              {item.label}
            </Link>
          );
        return (
          <Link key={item.to} to="/contact" {...common}>
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="site-container grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <Link to="/" className="truncate font-display text-lg font-semibold tracking-normal">
          Akshay Atam<span className="text-accent-mark">.</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          <NavLinks />
          <ThemeToggle />
        </nav>
        <div className="xl:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-sm">
              <SheetTitle className="font-display">
                Akshay Atam<span className="text-accent-mark">.</span>
              </SheetTitle>
              <SheetDescription className="sr-only">Portfolio navigation</SheetDescription>
              <nav aria-label="Mobile navigation" className="mt-12 flex flex-col gap-3">
                <NavLinks mobile onItemClick={() => setOpen(false)} />
              </nav>
              <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                <span className="text-sm text-muted-foreground">Theme</span>
                <ThemeToggle />
              </div>
              <div className="mt-5">
                <SocialLinks />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="site-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Akshay Atam</p>
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
          >
            Instagram
          </a>
          <Link to="/privacy" className="text-muted-foreground hover:text-foreground">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function SocialLinks({ showLabels = false }: { showLabels?: boolean }) {
  const items = [
    { label: "GitHub", href: site.socials.github, icon: Github },
    { label: "LinkedIn", href: site.socials.linkedin, icon: Linkedin },
    { label: "Instagram", href: site.socials.instagram, icon: Instagram },
    { label: "Email", href: `mailto:${site.email}`, icon: Mail },
  ];
  return (
    <div className={cn("flex flex-wrap items-center gap-1", !showLabels && "sm:justify-end")}>
      {items.map(({ label, href, icon: Icon }) => (
        <Button key={label} variant="ghost" size={showLabels ? "sm" : "icon"} asChild>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={label}
          >
            <Icon />
            {showLabels && label}
          </a>
        </Button>
      ))}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <header className="grid gap-6 py-12 md:grid-cols-2 md:items-end md:py-16">
      <div>
        {eyebrow && <p className="section-identifier mb-4">{eyebrow}</p>}
        <h1 className="heading-page">{title}</h1>
      </div>
      <p className="body-default max-w-xl text-muted-foreground">{description}</p>
    </header>
  );
}

export function SectionHeading({
  title,
  link,
  label,
}: {
  title: string;
  link?: "/projects" | "/journal" | "/blog";
  label?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <h2 className="heading-section">{title}</h2>
      {link && (
        <Link
          to={link}
          search={link === "/journal" ? { page: 1, q: "", type: "" } : { page: 1, q: "", tag: "" }}
          className="text-link"
        >
          {label}
          <ArrowRight />
        </Link>
      )}
    </div>
  );
}

export function Tag({
  children,
  active = false,
  onClick,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const cls = cn("tag", active && "tag-active");

  return onClick ? (
    <button type="button" onClick={onClick} aria-pressed={Boolean(active)} className={cls}>
      {children}
    </button>
  ) : (
    <span className="body-small text-muted-foreground">{children}</span>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="relative block max-w-sm">
      <span className="sr-only">{placeholder}</span>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 pl-9"
      />
    </label>
  );
}

export function ArchiveTools({
  search,
  onSearch,
  tags,
  activeTag,
  onTag,
}: {
  search: string;
  onSearch: (v: string) => void;
  tags: readonly string[];
  activeTag: string;
  onTag: (v: string) => void;
}) {
  return (
    <div className="archive-tools">
      <SearchInput value={search} onChange={onSearch} placeholder="Search entries" />

      {(tags.length > 0 || activeTag) && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filters">
          <Tag active={!activeTag} onClick={() => onTag("")}>
            All
          </Tag>

          {tags.map((tag) => (
            <Tag key={tag} active={activeTag === tag} onClick={() => onTag(tag)}>
              {tag}
            </Tag>
          ))}
        </div>
      )}
    </div>
  );
}

export function Pagination({
  page,
  total,
  onPage,
}: {
  page: number;
  total: number;
  onPage: (p: number) => void;
}) {
  if (total <= 1) return null;
  return (
    <nav
      aria-label="Pagination"
      className="mt-12 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-t border-border pt-6"
    >
      <Button
        variant="ghost"
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
        aria-label="Previous page"
      >
        <ArrowLeft />
        <span className="hidden sm:inline">Previous</span>
      </Button>
      <span className="text-center text-xs text-muted-foreground sm:text-sm">
        Page {page} of {total}
      </span>
      <Button
        variant="ghost"
        disabled={page >= total}
        onClick={() => onPage(page + 1)}
        aria-label="Next page"
      >
        <span className="hidden sm:inline">Next</span>
        <ArrowRight />
      </Button>
    </nav>
  );
}

export function EmptyState() {
  return (
    <div className="border-y border-border py-14 text-center">
      <p className="font-display text-xl">Nothing matched that search.</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Try a broader term or clear the active filter.
      </p>
    </div>
  );
}

export function BackLink({ to, label }: { to: "/projects" | "/journal" | "/blog"; label: string }) {
  return (
    <Link
      to={to}
      search={to === "/journal" ? { page: 1, q: "", type: "" } : { page: 1, q: "", tag: "" }}
      className="text-link mb-8"
    >
      <ArrowLeft />
      {label}
    </Link>
  );
}
