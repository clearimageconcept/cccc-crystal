import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";
import { BackNav } from "@/components/landing/BackNav";
import { Mail, Linkedin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact CIROAS" },
      { name: "description", content: "Get in touch with the CIROAS team about the advertising decision platform, early access or partnerships." },
      { property: "og:title", content: "Contact CIROAS" },
      { property: "og:description", content: "Talk to the CIROAS team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="pt-32 pb-24">
        <BackNav />
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-[color:var(--ink)]">Contact</h1>
          <p className="mt-4 text-muted-foreground text-lg">
            If you have questions about our Privacy Policy or how your information is
            handled, or you'd like to talk to the CIROAS team, please reach out.
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <a href="mailto:hello@ciroas.com" className="rounded-2xl border border-border bg-white p-6 flex items-center gap-4 hover:border-violet-300 hover:shadow-[0_20px_40px_-20px_rgba(139,92,246,0.3)] transition">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600"><Mail className="h-5 w-5" /></span>
              <div>
                <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Email</div>
                <div className="mt-1 font-display text-lg font-semibold text-slate-900">hello@ciroas.com</div>
              </div>
            </a>
            <a href="https://www.linkedin.com/company/ciroas" target="_blank" rel="noreferrer" className="rounded-2xl border border-border bg-white p-6 flex items-center gap-4 hover:border-violet-300 hover:shadow-[0_20px_40px_-20px_rgba(139,92,246,0.3)] transition">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Linkedin className="h-5 w-5" /></span>
              <div>
                <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold">LinkedIn</div>
                <div className="mt-1 font-display text-lg font-semibold text-slate-900">CIROAS</div>
              </div>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
