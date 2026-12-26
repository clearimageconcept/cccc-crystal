import { createFileRoute } from "@tanstack/react-router";
import { BackNav } from "@/components/landing/BackNav";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About CIROAS. The Advertising Decision Platform" },
      { name: "description", content: "Learn about CIROAS (Clearimage Return on Ad Spend), our mission, vision and the story behind an AI powered advertising decision platform." },
      { property: "og:title", content: "About CIROAS" },
      { property: "og:description", content: "The mission, vision and founder story behind CIROAS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="pt-32 pb-24">
        <BackNav />
        <article className="mx-auto max-w-3xl px-6 prose prose-slate">
          <h1 className="font-sans tracking-normal text-4xl md:text-5xl font-semibold text-[color:var(--ink)]">About CIROAS</h1>
          <p className="mt-4 text-muted-foreground text-lg">
            CIROAS is an AI powered advertising decision platform that helps businesses
            estimate campaign performance before launching ads. Instead of guessing
            budgets and platforms, marketers can make data informed decisions backed
            by predictive insights.
          </p>

          <h2 className="mt-10 font-sans tracking-normal text-2xl font-semibold text-slate-900">Mission</h2>
          <p className="mt-2 text-slate-700">
            Help businesses eliminate guesswork by providing the tools, data and AI
            recommendations needed to confidently plan, launch, optimize and measure
            profitable advertising campaigns across every major advertising platform.
          </p>

          <h2 className="mt-8 font-sans tracking-normal text-2xl font-semibold text-slate-900">Vision</h2>
          <p className="mt-2 text-slate-700">
            Empower every business, marketer and agency to make smarter advertising
            decisions using AI, predictive analytics and real time marketing intelligence.
          </p>

          <h2 className="mt-8 font-sans tracking-normal text-2xl font-semibold text-slate-900">Why we're building CIROAS</h2>
          <p className="mt-2 text-slate-700">
            Digital advertising has become more powerful than ever, but it has also
            become more complex and expensive. Every day, businesses spend significant
            amounts on Meta, Google, TikTok and LinkedIn without knowing whether their
            campaigns are likely to deliver the results they expect.
          </p>
          <p className="mt-3 text-slate-700">
            Many marketers rely on guesswork, scattered spreadsheets or trial and error
            to make advertising decisions. This often leads to wasted budgets, missed
            opportunities and uncertainty.
          </p>
          <p className="mt-3 text-slate-700">
            We built <strong>CIROAS (Clearimage Return on Ad Spend)</strong> to change that.
            Our mission is to help businesses, marketers, agencies and entrepreneurs
            make smarter advertising decisions before they spend their money. CIROAS
            combines advertising metrics, predictive insights and AI powered analysis
            to help users estimate campaign performance, compare advertising platforms
            and plan budgets with greater confidence.
          </p>
          <p className="mt-3 text-slate-700">
            We're starting with a simple goal: make advertising decisions more data driven,
            accessible and easier for everyone. As we grow, we'll continue building tools
            that help marketers maximize returns, reduce wasted ad spend and make every
            advertising penny work harder.
          </p>

          <h2 className="mt-8 font-sans tracking-normal text-2xl font-semibold text-slate-900">Founder</h2>
          <p className="mt-2 text-slate-700">
            CIROAS was created by <strong>Ayodeji Oshinowo</strong>, founder of
            <strong> Clearimage Concept</strong>, a creative and digital agency focused
            on helping businesses grow through branding, web development, SEO and
            performance marketing.
          </p>
          <p className="mt-3 text-slate-700">
            After managing advertising campaigns for businesses across different
            industries, Ayodeji saw a recurring challenge: companies were investing in
            ads without a reliable way to predict outcomes or compare advertising
            strategies before launching campaigns. CIROAS was born from that experience,
            with the vision of giving marketers and business owners a smarter way to
            plan, analyze and optimize their advertising investments.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
