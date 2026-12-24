import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Problem, Features, Platforms, HowItWorks, Testimonials } from "@/components/landing/Sections";
import { Solution } from "@/components/landing/Solution";
import { WhyCroas } from "@/components/landing/WhyCroas";
import { Faq } from "@/components/landing/Faq";
import { Waitlist } from "@/components/landing/Waitlist";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "CIROAS | Smarter Ads,  Better Returns | Predict Before Spend" },
      {
        name: "description",
        content:
          "Calculate Ads Budget & Predict ROAS, CPA, Revenue & Profit before launching campaigns on Google, Meta (FB, IG), TikTok, LinkedIn etc. AI powered recommendations",
      },
      { property: "og:title", content: "CIROAS | Smarter Ads,  Better Returns | Predict Before Spend" },
      {
        property: "og:description",
        content: "Calculate Ads Budget & Predict ROAS, CPA, Revenue & Profit before launching campaigns on Google, Meta (FB, IG), TikTok, LinkedIn etc. AI powered recommendations",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CIROAS | Smarter Ads,  Better Returns | Predict Before Spend" },
      {
        name: "twitter:description",
        content: "Calculate Ads Budget & Predict ROAS, CPA, Revenue & Profit before launching campaigns on Google, Meta (FB, IG), TikTok, LinkedIn etc. AI powered recommendations",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "CIROAS",
          applicationCategory: "BusinessApplication",
          description:
            "AI powered advertising budget forecasting platform. Predict ROAS, CPA, revenue and profit before launching ad campaigns.",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="landing-page relative min-h-screen overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <Platforms />
        <HowItWorks />
        <WhyCroas />
        <Testimonials />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
