"use client";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";
import AdvisorToolsGrid from "@/components/AdvisorToolsGrid";
import Footer from "@/components/Footer";
import TopCards from "@/components/TopCards";
import { Link } from "@/components/Link";
import { brandConfig } from "@/config/brand.config";
import {
  trackHomePageView,
  trackHeroSearchBarFocused,
  trackSearchSubmitted,
  trackSearchQueryTyped,
  trackHeroExploreAllCardsClicked,
} from "@/services/journeyTrack";

// ── Page ─────────────────────────────────────────────────────────────────────
const HomeLanding = () => {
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
        <section className="sm-hero-bg relative overflow-hidden flex items-center min-h-[560px] pt-[152px] pb-20 lg:pb-28">
          <div className="container relative z-10 flex flex-col items-center text-center max-w-[896px] mx-auto">
            <p className="sm-eyebrow mb-5">
              Credit Cards on {brandConfig.name}
            </p>

            <h1 className="font-serif font-semibold text-4xl leading-[45px] md:text-5xl md:leading-tight lg:text-[56px] tracking-[-0.025em] text-brand-ink mb-6">
              Build Wealth Through{" "}
              <em className="sm-accent">Smarter</em> Credit Cards
            </h1>

            <p className="text-base text-brand-text mb-10 max-w-[672px]">
              Learn which cards work best for you. No bias. No spam.
            </p>

            {/* Search bar */}
            <div className="w-full max-w-lg">
              <div className="flex items-center gap-2 bg-white rounded-md p-1.5 border border-brand-line-strong focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/10 transition-colors">
                <div className="relative flex-1">
                  <Search strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-accent" />
                  <input
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); trackSearchQueryTyped(e.target.value); }}
                    onFocus={() => trackHeroSearchBarFocused()}
                    onKeyDown={handleKeyDown}
                    placeholder="Search by card name or bank…"
                    className="w-full pl-11 pr-2 h-11 text-sm text-brand-ink bg-transparent outline-none placeholder:text-brand-muted"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  className="sm-btn-primary flex-shrink-0 !px-6 sm:!px-8"
                >
                  Search
                </button>
              </div>

              <div className="mt-5 flex justify-center">
                <Link
                  to="/cards"
                  className="sm-btn-secondary"
                  onClick={() => trackHeroExploreAllCardsClicked('hero')}
                >
                  Explore All Cards →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Top cards row ── */}
        <TopCards />

        {/* ── Tools ── */}
        <AdvisorToolsGrid />
      </main>

      <Footer />
    </div>
  );
};

export default HomeLanding;
