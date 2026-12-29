import { Link } from "@/components/Link";
import { trackHomepageSuperCardGeniusClicked } from "@/services/journeyTrack";

const STEPS = [
  { title: "Tell us what you spend", text: "Add rough monthly amounts for shopping, travel, fuel, bills and more." },
  { title: "See what each card saves you", text: "Cards are ranked by estimated yearly savings on those amounts." },
  { title: "Apply with the issuer", text: "Finish the application on the bank's own site. The bank makes the decision." },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="brand-on-dark bg-brand-deep py-14 md:py-20">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <h2 id="how-heading" className="font-serif font-semibold text-3xl md:text-4xl !text-white max-w-[560px]">
            Three steps to your next card
          </h2>
          <Link
            to="/card-genius"
            onClick={() => trackHomepageSuperCardGeniusClicked("Super Card Genius", "how_it_works")}
            className="inline-flex items-center justify-center rounded-md bg-white text-brand-primary text-sm font-semibold h-12 px-8 flex-shrink-0 hover:bg-brand-surface transition-colors"
          >
            Find My Card →
          </Link>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t border-white/40 pt-5">
              <span className="text-sm font-semibold text-white">Step {i + 1}</span>
              <h3 className="font-serif font-semibold text-xl !text-white mt-2 mb-2">{step.title}</h3>
              <p className="text-base text-white/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
