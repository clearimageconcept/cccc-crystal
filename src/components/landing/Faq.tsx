import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeader } from "./Sections";

const faqs = [
  {
    q: "What is CIROAS?",
    a: "CIROAS is the Advertising Decision Platform. It's a data driven tool that predicts ROAS, CPA, revenue and profit for a campaign before you launch it, across Google, Meta, TikTok, LinkedIn, Snapchat and more, so you can plan spend with real numbers instead of guessing.",
  },
  { q: "When will CIROAS launch?", a: "We're rolling out early access in waves. Join the waitlist to secure your spot. Early users get priority onboarding and lifetime perks." },
  {
    q: "How accurate are the predictions?",
    a: "CIROAS is not guesswork. Predictions are generated from real campaign data across platforms and continuously recalibrated. Our current models deliver 50 to 69% directional accuracy on planned ROAS, CPA and revenue in early tester accounts, and accuracy keeps improving as the dataset grows.",
  },
  {
    q: "What does Early Tester mean and how do I become one?",
    a: "Early Testers get private beta access to CIROAS before public launch, direct input into features, and lifetime founding member pricing. To become one, tick 'Request to be an Early Tester' when you join the waitlist. We invite in waves based on business type and platform mix.",
  },
  { q: "What platforms does CIROAS support?", a: "Google Ads, Meta, TikTok, LinkedIn, Pinterest, Reddit, Snapchat and X. More coming based on user demand." },
  { q: "Do I need to connect my ad accounts?", a: "No. CIROAS predicts from your inputs: goal, country, budget, platform. Optional integrations will come post launch for auto tracking." },
  { q: "Is CIROAS for agencies or in-house teams? (Who is it for?)", a: "Both. Freelancers, agencies, startups and e-commerce teams all use CIROAS to plan smarter. Multi client workspaces are on the roadmap." },
  { q: "How much will it cost? (Is it free?)", a: "Waitlist users will get a generous free tier at launch and an exclusive early access price on paid plans. Public pricing will be announced closer to launch." },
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
