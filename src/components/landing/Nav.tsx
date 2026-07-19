import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it Works" },
  { href: "#roadmap", label: "Roadmap" },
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
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
      <nav
        className={`glass-strong flex items-center gap-2 rounded-full px-3 py-2 transition-all duration-500 ${
          scrolled ? "shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] scale-[0.98]" : ""
        }`}
      >
        <a href="#top" className="flex items-center gap-2 pl-2 pr-4">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-cyan">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span className="font-display font-semibold tracking-tight">CROAS</span>
        </a>

        <div className="hidden md:flex items-center gap-1 pr-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#waitlist"
          className="btn-primary rounded-full px-4 py-2 text-sm font-medium"
        >
          Join Waitlist
        </a>

        <button
          className="md:hidden ml-1 rounded-full p-2 hover:bg-white/5"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1">
            <div className="h-0.5 w-4 bg-foreground" />
            <div className="h-0.5 w-4 bg-foreground" />
          </div>
        </button>
      </nav>

      {open && (
        <div className="absolute top-20 left-4 right-4 glass-strong rounded-2xl p-4 md:hidden animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
