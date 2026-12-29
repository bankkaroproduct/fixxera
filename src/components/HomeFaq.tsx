"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { brandConfig } from "@/config/brand.config";

const FAQS = [
  {
    q: `Does ${brandConfig.name} issue these credit cards?`,
    a: `No. ${brandConfig.name} is a platform, not a bank. Each card is issued by the bank or card company named on it, which reviews your application and makes the final decision.`,
  },
  {
    q: "What does lifetime free mean?",
    a: "The card has no joining fee and no annual fee. Other charges, such as interest on unpaid balances, late payment fees and forex markup, can still apply.",
  },
  {
    q: "Do the fees shown include GST?",
    a: "Yes. Joining and annual fees on the card tiles include 18% GST. Open a card's details to see the fee before GST.",
  },
  {
    q: "How are the savings calculated?",
    a: "They are estimates based on the spends you enter and each card's reward rates. Your actual savings depend on how you use the card and on the issuer's current terms.",
  },
];

export default function HomeFaq() {
  return (
    <section aria-labelledby="faq-heading" className="sm-section !bg-brand-page !py-14 md:!py-20">
      <div className="container max-w-[840px]">
        <h2 id="faq-heading" className="font-serif font-semibold text-3xl md:text-4xl text-brand-ink text-center mb-8">
          Common questions
        </h2>
        <Accordion type="single" collapsible className="sm-card px-6">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={f.q} className={i === FAQS.length - 1 ? "border-b-0" : ""}>
              <AccordionTrigger className="text-left text-base text-brand-ink gap-4">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base text-brand-text">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
