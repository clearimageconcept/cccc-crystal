import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";
import { BackNav } from "@/components/landing/BackNav";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service. CIROAS" },
      { name: "description", content: "The terms governing the CIROAS waitlist, beta access and use of the CIROAS advertising decision platform." },
      { property: "og:title", content: "CIROAS Terms of Service" },
      { property: "og:description", content: "Waitlist and beta access terms for CIROAS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="pt-32 pb-24">
        <BackNav />
        <article className="mx-auto max-w-3xl px-6">
          <h1 className="font-sans tracking-normal text-4xl md:text-5xl font-semibold text-[color:var(--ink)]">Terms of Service</h1>
          <p className="mt-6 text-slate-700">Our terms are:</p>
          <ul className="mt-4 space-y-2 text-slate-700 list-disc list-inside">
            <li>Joining the waitlist doesn't guarantee immediate access.</li>
            <li>Beta access will be granted gradually.</li>
            <li>Features may change before launch.</li>
            <li>Users are responsible for information they provide.</li>
            <li>CIROAS may send product updates via email.</li>
          </ul>
        </article>
      </main>
      <Footer />
    </div>
  );
}
