import { Sparkles, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border pt-16 pb-10 bg-slate-50/50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600">
                <Sparkles className="h-4 w-4 text-white" />
              </span>
              <span className="font-display font-semibold text-lg text-slate-900">CROAS</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-sm">
              AI-powered advertising budget forecasting. Know before you spend.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a href="#" aria-label="LinkedIn" className="rounded-lg border border-border bg-white p-2 text-slate-600 hover:text-violet-600 hover:border-violet-200 transition">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" aria-label="X" className="rounded-lg border border-border bg-white p-2 text-slate-600 hover:text-violet-600 hover:border-violet-200 transition">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="mailto:hello@croas.app" aria-label="Email" className="rounded-lg border border-border bg-white p-2 text-slate-600 hover:text-violet-600 hover:border-violet-200 transition">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
          <FooterCol title="Product" links={[["Features", "#features"], ["How it Works", "#how"], ["Why CROAS", "#roadmap"], ["FAQ", "#faq"]]} />
          <FooterCol title="Company" links={[["About", "#"], ["Privacy", "#"], ["Terms", "#"], ["Contact", "mailto:hello@croas.app"]]} />
        </div>
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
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
      <div className="text-sm font-medium text-slate-900">{title}</div>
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
