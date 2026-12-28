import { useEffect, useState } from "react";
import logo from "@/assets/ciroas-logo.png.asset.json";
import { trackCta } from "@/lib/analytics";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it Works" },
  { href: "#roadmap", label: "Why CIROAS" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group" onClick={() => trackCta("logo", "nav")}>
            <img src={logo.url} alt="CIROAS logo" className="h-9 w-9 rounded-xl" width={36} height={36} />
            <span className="font-display font-semibold tracking-tight text-lg text-[color:var(--ink)]">
              CIROAS
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => trackCta(l.label, "nav")}
                className="rounded-full px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#how"
              onClick={() => trackCta("see_how", "nav")}
              className="btn-primary hidden sm:inline-flex items-center rounded-full px-5 py-2 text-sm font-medium transition"
            >
              See how it works
            </a>
            <a
              href="#waitlist"
              onClick={() => trackCta("join_waitlist", "nav")}
              className="btn-primary hidden sm:inline-flex items-center rounded-full px-5 py-2 text-sm font-medium transition"
            >
              Join Waitlist
            </a>
            <button
              className="lg:hidden rounded-lg p-2 hover:bg-accent"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <div className="space-y-1.5">
                <div className="h-0.5 w-5 bg-foreground" />
                <div className="h-0.5 w-5 bg-foreground" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="mx-4 mt-2 glass-strong rounded-2xl p-4 lg:hidden animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => { setOpen(false); trackCta(l.label, "nav_mobile"); }}
                className="rounded-lg px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-accent"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#how"
              onClick={() => { setOpen(false); trackCta("see_how", "nav_mobile"); }}
              className="btn-primary mt-2 inline-flex justify-center rounded-full px-5 py-2.5 text-sm font-medium"
            >
              See how it works
            </a>
            <a
              href="#waitlist"
              onClick={() => { setOpen(false); trackCta("join_waitlist", "nav_mobile"); }}
              className="btn-primary mt-2 inline-flex justify-center rounded-full px-5 py-2.5 text-sm font-medium"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
