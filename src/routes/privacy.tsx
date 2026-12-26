import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";
import { BackNav } from "@/components/landing/BackNav";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy. CIROAS" },
      { name: "description", content: "How CIROAS collects, uses and protects your personal information as part of the waitlist and early access program." },
      { property: "og:title", content: "CIROAS Privacy Policy" },
      { property: "og:description", content: "How we handle your data at CIROAS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="pt-32 pb-24">
        <BackNav />
        <article className="mx-auto max-w-3xl px-6">
          <h1 className="font-sans tracking-normal text-4xl md:text-5xl font-semibold text-[color:var(--ink)]">Privacy Policy</h1>
          <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">Last updated: July 2026</p>

          <p className="mt-6 text-slate-700">
            At <strong>CIROAS</strong>, we value your privacy and are committed to
            protecting your personal information.
          </p>

          <h2 className="mt-8 font-sans tracking-normal text-2xl font-semibold text-slate-900">Information we collect</h2>
          <p className="mt-2 text-slate-700">When you join our waitlist, we may collect:</p>
          <ul className="mt-3 space-y-1.5 text-slate-700 list-disc list-inside">
            <li>Your name</li>
            <li>Your email address</li>
            <li>Your company or business name (if provided)</li>
            <li>Whether you choose to join as an Early Tester</li>
            <li>Basic technical information such as your browser type and device information for security and analytics purposes</li>
          </ul>

          <h2 className="mt-8 font-sans tracking-normal text-2xl font-semibold text-slate-900">Why we collect your information</h2>
          <ul className="mt-3 space-y-1.5 text-slate-700 list-disc list-inside">
            <li>Add you to the CIROAS waitlist</li>
            <li>Send updates about product development and launch progress</li>
            <li>Invite selected users to private beta testing</li>
            <li>Share important announcements and feature releases</li>
            <li>Improve our products and user experience</li>
          </ul>

          <h2 className="mt-8 font-sans tracking-normal text-2xl font-semibold text-slate-900">How we protect your information</h2>
          <p className="mt-2 text-slate-700">
            We use reasonable technical and organizational measures to protect your
            personal information from unauthorized access, loss or misuse.
          </p>

          <h2 className="mt-8 font-sans tracking-normal text-2xl font-semibold text-slate-900">Data sharing</h2>
          <p className="mt-2 text-slate-700">
            We do <strong>not sell, rent or trade your personal information</strong> to
            third parties. We may use trusted service providers to help us operate our
            website and send emails, but only where necessary to provide our services.
          </p>

          <h2 className="mt-8 font-sans tracking-normal text-2xl font-semibold text-slate-900">Your choices</h2>
          <p className="mt-2 text-slate-700">
            You can unsubscribe from our emails at any time using the unsubscribe link
            included in our communications. If you'd like us to delete your information
            from our waitlist, simply contact us at{" "}
            <a href="mailto:hello@ciroas.com" className="text-violet-600 underline">hello@ciroas.com</a>
            {" "}and we'll process your request where applicable.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
