import { Linkedin, Mail } from "lucide-react";
import logo from "@/assets/ciroas-logo.png.asset.json";
import { trackCta } from "@/lib/analytics";
import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="relative border-t border-border pt-16 pb-10 bg-slate-50/50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <img src={logo.url} alt="CIROAS logo" className="h-8 w-8 rounded-lg" width={32} height={32} />
              <span className="font-display font-semibold text-lg text-slate-900">CIROAS</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-sm">
              CIROAS. The Advertising Decision Platform for you to know before
              you spend. Make smarter advertising decisions before you spend.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a href="https://www.linkedin.com/company/ciroas" target="_blank" rel="noreferrer" aria-label="LinkedIn" onClick={() => trackCta("linkedin", "footer")} className="rounded-lg border border-border bg-white p-2 text-slate-600 hover:text-violet-600 hover:border-violet-200 transition">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="mailto:hello@ciroas.com" aria-label="Email" onClick={() => trackCta("email", "footer")} className="rounded-lg border border-border bg-white p-2 text-slate-600 hover:text-violet-600 hover:border-violet-200 transition">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
          <FooterCol title="Product" links={[["Features", "/#features"], ["How it Works", "/#how"], ["Why CIROAS", "/#roadmap"], ["FAQ", "/#faq"]]} />
          <FooterCol
            title="Company"
            links={[
              ["About", "/about"],
              ["Privacy Policy", "/privacy"],
              ["Terms of Service", "/terms"],
              ["Contact", "/contact"],
            ]}
          />
        </div>
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} CIROAS. All rights reserved.</div>
          <div className="flex gap-5"><span>Clearimage Return On Ad Spend</span><Link to="/admin" className="text-primary">Admin</Link></div>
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
            <a href={href} onClick={() => trackCta(label, "footer")} className="hover:text-foreground transition">{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
