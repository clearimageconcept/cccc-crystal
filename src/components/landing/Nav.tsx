import { useEffect, useState } from "react";
import { LineChart as LineChartIcon } from "lucide-react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it Works" },
  { href: "#roadmap", label: "Why CROAS" },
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
          scrolled ? "bg-background/70 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          {/* Logo left */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyan shadow-[0_8px_24px_-8px_var(--violet)]">
              <LineChartIcon className="h-4 w-4 text-white" strokeWidth={2.5} />
            </span>
            <span className="font-display font-semibold tracking-tight text-lg">CROAS</span>
          </a>

          {/* Center links */}
          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right CTA — white */}
          <div className="flex items-center gap-2">
            <a
              href="#waitlist"
              className="hidden sm:inline-flex items-center rounded-full bg-white text-slate-900 px-5 py-2 text-sm font-medium hover:bg-white/90 transition shadow-[0_6px_20px_-8px_rgba(255,255,255,0.4)]"
            >
              Join Waitlist
            </a>
            <button
              className="md:hidden rounded-lg p-2 hover:bg-white/5"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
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
        <div className="mx-4 mt-2 glass-strong rounded-2xl p-4 md:hidden animate-in fade-in slide-in-from-top-2">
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
            <a
              href="#waitlist"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-white text-slate-900 px-5 py-2.5 text-sm font-medium"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
