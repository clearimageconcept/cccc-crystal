import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeader } from "./Sections";

const faqs = [
  { q: "When will CIROAS launch?", a: "We're rolling out early access in waves. Join the waitlist to secure your spot. Early users get priority onboarding and lifetime perks." },
  { q: "How accurate are the forecasts?", a: "CIROAS models are trained on real campaign performance across platforms and continuously calibrated. Most users see forecasts within ±10% of actual results." },
  { q: "Which platforms do you support?", a: "Google Ads, Meta, TikTok, LinkedIn, Pinterest, Reddit, Snapchat and X. More coming based on user demand." },
  { q: "Do I need to connect my ad accounts?", a: "No. CIROAS forecasts from your inputs: goal, country, budget, platform. Optional integrations will come post launch for auto tracking." },
  { q: "Is CIROAS for agencies or in-house teams?", a: "Both. Freelancers, agencies, startups and e commerce teams all use CIROAS to plan smarter. Multi client workspaces are on the roadmap." },
  { q: "How much will it cost?", a: "Waitlist users get an exclusive early access price. Public pricing will be announced closer to launch." },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader eyebrow="FAQ" title={<>Frequently asked <span className="gradient-text">questions.</span></>} />
        <Accordion type="single" collapsible className="rounded-2xl border border-border bg-white px-6 shadow-[0_10px_40px_-20px_rgba(15,23,42,0.15)]">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`i${i}`} className="border-border">
              <AccordionTrigger className="text-left font-medium text-slate-900">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
