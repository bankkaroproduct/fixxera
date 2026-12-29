import { brandConfig } from "@/config/brand.config";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seoUtils";
import Navigation from "@/components/Navigation";
import BlogsGrid from "@/components/BlogsGrid";

export const metadata: Metadata = {
  title: `Blog — Credit Card Tips, Travel Rewards & Financial Guides | ${brandConfig.name}`,
  description:
    "Expert articles on maximising credit card rewards, travel hacking, building credit, and making smarter financial decisions. Real strategies, real savings.",
  robots: 'noindex, follow',
  alternates: { canonical: `${SITE_URL}/blogs` },
  openGraph: {
    title: `Blog — ${brandConfig.name}`,
    description: "Expert credit card tips, travel reward strategies, and financial guides.",
    type: "website",
  },
};

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-brand-page">
      <Navigation />

      {/* Hero header */}
      <div className="sm-hero-bg pt-[136px] pb-16 border-b border-brand-line">
        <div className="container">
          <div className="sm-chip mb-4">
            Expert Insights
          </div>
          <h1 className="font-serif font-semibold text-4xl md:text-5xl lg:text-[56px] tracking-[-0.025em] text-brand-ink mb-3 leading-tight">
            Real Stories. Real Strategies.
          </h1>
          <p className="text-brand-text text-base sm:text-lg max-w-2xl">
            Learn from people who've mastered credit card rewards, travel hacking, and smart financial decisions.
          </p>
        </div>
      </div>

      <BlogsGrid />
    </main>
  );
}
