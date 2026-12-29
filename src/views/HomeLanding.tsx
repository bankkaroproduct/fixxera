"use client";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";
import AdvisorToolsGrid from "@/components/AdvisorToolsGrid";
import Footer from "@/components/Footer";
import TopCards from "@/components/TopCards";
import { usePriorityCards } from "@/hooks/usePriorityCards";
import HeroCards from "@/components/HeroCards";
import HowItWorks from "@/components/HowItWorks";
import HomeFaq from "@/components/HomeFaq";
import { Link } from "@/components/Link";
import {
  trackHomePageView,
  trackHeroSearchBarFocused,
  trackSearchSubmitted,
  trackSearchQueryTyped,
  trackHeroExploreAllCardsClicked,
} from "@/services/journeyTrack";

const SHORTCUTS = [
  { label: "All cards", to: "/cards" },
  { label: "Lifetime free", to: "/cards?fee=free" },
  { label: "Travel", to: "/cards?category=travel" },
  { label: "Shopping", to: "/cards?category=shopping" },
  { label: "Fuel", to: "/cards?category=fuel" },
];

// ── Page ─────────────────────────────────────────────────────────────────────
const HomeLanding = ({ preloadedCards }: { preloadedCards: any[] | null }) => {
  const cards = usePriorityCards(preloadedCards);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    trackHomePageView();
  }, []);

  const handleSearch = () => {
    trackSearchSubmitted(query.trim());
    router.push(query.trim() ? `/cards?q=${encodeURIComponent(query.trim())}` : "/cards");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-page">
      <Navigation />

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="brand-on-dark bg-brand-deep overflow-hidden pt-[72px]">
          <div className="container grid lg:grid-cols-2 items-center gap-8 py-14 lg:py-16">
            <div>
              <h1 className="font-serif font-semibold text-[42px] leading-[1.05] md:text-[64px] tracking-[-0.03em] text-balance !text-white mb-6">
                Find the credit card that fits <span className="text-brand-tint">how you spend</span>
              </h1>

              <p className="text-lg md:text-xl text-white/85 text-balance mb-8">
                See what each card could save you in a year, before you apply.
              </p>

              <div className="flex items-center gap-2 max-w-[560px] bg-white rounded-panel p-1.5">
                <div className="relative flex-1 min-w-0">
                  <Search strokeWidth={1.5} className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-muted" />
                  <input
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); trackSearchQueryTyped(e.target.value); }}
                    onFocus={() => trackHeroSearchBarFocused()}
                    onKeyDown={handleKeyDown}
                    aria-label="Search by card name or bank"
                    placeholder="Search card or bank"
                    className="w-full pl-11 pr-2 h-12 text-base text-brand-ink bg-transparent rounded-md !outline-none placeholder:text-brand-muted"
                  />
                </div>
                <button onClick={handleSearch} className="sm-btn-primary flex-shrink-0 h-12 !px-6">
                  Search
                </button>
              </div>

              <ul aria-label="Browse cards" className="mt-5 flex flex-wrap gap-2 max-w-[560px]">
                {SHORTCUTS.map((s) => (
                  <li key={s.to}>
                    <Link
                      to={s.to}
                      className="inline-flex items-center h-11 px-4 rounded-md border border-white/30 text-sm font-medium text-white hover:bg-white hover:text-brand-deep transition-colors"
                      onClick={() => trackHeroExploreAllCardsClicked(`hero_${s.label.toLowerCase().replace(/ /g, "_")}`)}
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <HeroCards cards={cards} />
          </div>
        </section>

        {/* ── Top cards row ── */}
        <TopCards cards={cards} />

        {/* ── Tools ── */}
        <AdvisorToolsGrid />

        <HowItWorks />

        <HomeFaq />
      </main>

      <Footer />
    </div>
  );
};

export default HomeLanding;
