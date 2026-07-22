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
      { title: "CIROAS. Stop Guessing Your Ad Budget." },
      {
        name: "description",
        content:
          "AI powered ad budget forecasting. Predict ROAS, CPA, revenue and profit before launching campaigns on Google, Meta, TikTok, LinkedIn and more.",
      },
      { property: "og:title", content: "CIROAS. AI Ad Budget Forecasting." },
      {
        property: "og:description",
        content: "Know exactly how much to spend before launching your next campaign.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CIROAS. Stop Guessing Your Ad Budget." },
      {
        name: "twitter:description",
        content: "AI powered advertising budget forecasting for marketers, agencies and e commerce brands.",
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
    <div className="relative min-h-screen overflow-x-clip">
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
