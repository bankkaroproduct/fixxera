"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/components/Link";
import { brandConfig } from "@/config/brand.config";
import { feeCalc } from "@/lib/feeUtils";
import { analytics } from "@/services/analytics";
import { cardService } from "@/services/cardService";
import { trackListingApplyNowClicked, trackPicksCardDetailsClicked } from "@/services/journeyTrack";
import { CARD_STATUS_LABEL, getCardStatus, isApplyDisabled } from "@/utils/cardStatus";
import { redirectToCardApplication } from "@/utils/redirectHandler";

/** Cards PiePay recommends in its app, in PiePay's order. Any card missing from the partner feed is skipped. */
const TOP_CARD_ALIASES = [
  "sbi-cashback-credit-card",
  "swiggy-ornge-hdfc-credit-card", // listed by PiePay as "Swiggy HDFC Bank Credit Card"
  "flipkart-sbi-credit-card",
  "icici-amazon-pay-credit-card", // not in the partner feed as of Dec 2026
  "axis-flipkart-credit-card",
  "hdfc-millenia-credit-card",
];

const TRACKING_SOURCE = "home_top_cards";

const getTopBenefit = (card: any): string => {
  const usps = Array.isArray(card.product_usps) ? card.product_usps : [];
  const top = [...usps].sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99))[0];
  return (top?.sub_description || top?.header || "").trim();
};

const TILE_WIDTH = "w-[78vw] max-w-[300px] flex-shrink-0 snap-start";

function TopCardTile({ card }: { card: any }) {
  const name = card.name.trim();
  const alias = card.seo_card_alias;
  const status = getCardStatus(card);
  const benefit = getTopBenefit(card);

  const handleApply = () => {
    analytics.trackCardAction("Apply Now", name);
    trackListingApplyNowClicked(alias, TRACKING_SOURCE);
    redirectToCardApplication(card);
  };

  return (
    <li className={`${TILE_WIDTH} sm-card sm-card-hover overflow-hidden flex flex-col`}>
      <div className="relative h-40 bg-brand-surface flex items-center justify-center overflow-hidden">
        <img
          src={card.image || card.card_bg_image || "/placeholder.svg"}
          alt={name}
          className="w-full h-full object-contain p-5"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/placeholder.svg";
          }}
        />
        {status && (
          <span className="absolute bottom-3 right-3 sm-chip !bg-white border border-brand-line">
            {CARD_STATUS_LABEL[status]}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1 gap-3">
        <h3 className="font-serif font-semibold text-lg text-brand-ink leading-snug line-clamp-2">{name}</h3>
        {benefit && <p className="text-sm text-brand-text line-clamp-2">{benefit}</p>}
        <p className="text-xs text-brand-muted">
          Joining {feeCalc(card.joining_fee_text).display} · Annual {feeCalc(card.annual_fee_text).display}
        </p>

        <div className="flex gap-2 mt-auto pt-1">
          <Link
            to={`/cards/${alias}`}
            onClick={() => trackPicksCardDetailsClicked(alias, name, TRACKING_SOURCE)}
            aria-label={`${name} details`}
            className="sm-btn-secondary flex-1 h-11 !px-3 !py-0"
          >
            Details
          </Link>
          {!isApplyDisabled(card) && (
            <button
              type="button"
              onClick={handleApply}
              aria-label={`Apply now for ${name}`}
              className="sm-btn-primary flex-1 h-11 !px-3 !py-0 whitespace-nowrap"
            >
              Apply Now
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

export default function TopCards() {
  const [cards, setCards] = useState<any[] | null>(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });
  const rowRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let active = true;
    cardService
      .getPriorityCards()
      .then((all) => {
        if (!active) return;
        const byAlias = new Map(all.map((c) => [c.seo_card_alias, c]));
        setCards(TOP_CARD_ALIASES.map((alias) => byAlias.get(alias)).filter(Boolean));
      })
      .catch(() => active && setCards([]));
    return () => {
      active = false;
    };
  }, []);

  const updateCanScroll = () => {
    const row = rowRef.current;
    if (!row) return;
    setCanScroll({
      left: row.scrollLeft > 4,
      right: row.scrollLeft + row.clientWidth < row.scrollWidth - 4,
    });
  };

  useEffect(() => {
    updateCanScroll();
    window.addEventListener("resize", updateCanScroll);
    return () => window.removeEventListener("resize", updateCanScroll);
  }, [cards]);

  const scroll = (direction: 1 | -1) =>
    rowRef.current?.scrollBy({ left: direction * rowRef.current.clientWidth * 0.8, behavior: "smooth" });

  // Nothing to show (feed failed or none of the cards are available): hide the section.
  if (cards?.length === 0) return null;

  return (
    <section aria-labelledby="top-cards-heading" className="sm-section !py-12 md:!py-16">
      <div className="container">
        <div className="flex items-center justify-between gap-4 mb-6 md:mb-8">
          <h2 id="top-cards-heading" className="font-serif font-semibold text-2xl md:text-4xl text-brand-ink">
            Top cards to earn with {brandConfig.name}
          </h2>
          {(canScroll.left || canScroll.right) && (
            <div className="hidden md:flex gap-2 flex-shrink-0">
              <button type="button" className="sm-icon-btn disabled:opacity-40" aria-label="Previous cards" disabled={!canScroll.left} onClick={() => scroll(-1)}>
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button type="button" className="sm-icon-btn disabled:opacity-40" aria-label="More cards" disabled={!canScroll.right} onClick={() => scroll(1)}>
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>

        <ul
          ref={rowRef}
          onScroll={updateCanScroll}
          aria-busy={cards === null}
          className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2"
        >
          {cards
            ? cards.map((card) => <TopCardTile key={card.seo_card_alias} card={card} />)
            : Array.from({ length: 5 }).map((_, i) => (
                <li key={i} aria-hidden className={`${TILE_WIDTH} sm-card h-[372px] animate-pulse overflow-hidden`}>
                  <div className="h-40 bg-brand-surface" />
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
