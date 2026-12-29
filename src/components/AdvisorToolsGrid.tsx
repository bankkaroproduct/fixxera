"use client";
import { ArrowRight, Sparkles, Swords, LayoutGrid } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "@/components/Link";
import {
  trackToolsSectionViewed,
  trackHomepageSuperCardGeniusClicked,
  trackHomepageBeatMyCardClicked,
  trackHomepageCategoryCardGeniusClicked,
} from "@/services/journeyTrack";

const tools = [
  {
    icon: Sparkles,
    title: "Super Card Genius",
    description:
      "Enter what you spend each month and see cards ranked by estimated yearly savings.",
    cta: "Enter my spends",
    to: "/card-genius",
    onTrack: () => trackHomepageSuperCardGeniusClicked("Super Card Genius", "tools_section"),
  },
  {
    icon: Swords,
    title: "Beat My Card",
    description:
      "Choose the card you have now and see whether another one would save you more.",
    cta: "Check my card",
    to: "/beat-my-card",
    onTrack: () => trackHomepageBeatMyCardClicked("Beat My Card", "tools_section"),
  },
  {
    icon: LayoutGrid,
    title: "Category Card Genius",
    description:
      "Pick one category, such as fuel or groceries, and see the top three cards for it.",
    cta: "Choose a category",
    to: "/card-genius-category",
    onTrack: () => trackHomepageCategoryCardGeniusClicked("Category Card Genius", "tools_section"),
  },
];

const AdvisorToolsGrid = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !viewedRef.current) {
          viewedRef.current = true;
          trackToolsSectionViewed();
          observer.disconnect();
        }
      });
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="sm-section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-serif font-semibold text-3xl md:text-4xl text-brand-ink">
            Not sure which card to pick?
          </h2>
          <p className="mt-4 text-base text-brand-text max-w-[672px] mx-auto">
            Start with your spending, the card you already have, or a single category.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              to={tool.to}
              key={tool.title}
              onClick={() => tool.onTrack()}
              className="group sm-card sm-card-hover p-6 flex flex-col"
            >
              {/* Icon */}
              <div className="sm-icon-chip mb-5">
                <tool.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>

              <h3 className="font-serif font-semibold text-2xl text-brand-ink mb-2">
                {tool.title}
              </h3>

              <p className="text-sm leading-relaxed text-brand-text mb-6 flex-1">
                {tool.description}
              </p>

              <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary group-hover:gap-2 transition-all">
                {tool.cta} <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvisorToolsGrid;
