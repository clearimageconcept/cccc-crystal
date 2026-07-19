import { Sparkles, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-cyan">
                <Sparkles className="h-4 w-4 text-white" />
              </span>
              <span className="font-display font-semibold text-lg">CROAS</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-sm">
              AI-powered advertising budget forecasting. Know before you spend.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a href="#" aria-label="LinkedIn" className="glass rounded-lg p-2 hover:text-cyan transition">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" aria-label="X" className="glass rounded-lg p-2 hover:text-cyan transition">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="mailto:hello@croas.app" aria-label="Email" className="glass rounded-lg p-2 hover:text-cyan transition">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
          <FooterCol title="Product" links={[["Features", "#features"], ["How it Works", "#how"], ["Roadmap", "#roadmap"], ["FAQ", "#faq"]]} />
          <FooterCol title="Company" links={[["About", "#"], ["Privacy", "#"], ["Terms", "#"], ["Contact", "mailto:hello@croas.app"]]} />
        </div>
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} CROAS. All rights reserved.</div>
          <div>Clearimage Return On Ad Spend</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="text-sm font-medium">{title}</div>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} className="hover:text-foreground transition">{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
