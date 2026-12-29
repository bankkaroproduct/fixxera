"use client";
import Image from "next/image";
import { Link } from "@/components/Link";

const CARD_COUNT = 3;
/** Vertical gap between stacked cards, in px along the isometric Z axis. */
const LAYER_GAP = 95;

/** Feed art for these cards prints a celebrity's name as the sample cardholder. */
const EXCLUDED = ["hsbc-cashback-credit-card"];

/** First cards in the feed as an isometric stack, echoing the Fixerra mark. Desktop only; stays empty if the feed fails. */
export default function HeroCards({ cards: all }: { cards: any[] | null }) {
  const cards = all?.filter((c) => c.image && !EXCLUDED.includes(c.seo_card_alias)).slice(0, CARD_COUNT) ?? [];

  return (
    <div className="relative hidden lg:flex items-center justify-center h-[440px]">
      <div
        className="relative w-[330px] aspect-[1.586]"
        style={{ transformStyle: "preserve-3d", transform: "rotateX(55deg) rotateZ(-45deg)" }}
      >
        {cards.map((card, i) => (
          <Link
            key={card.seo_card_alias}
            to={`/cards/${card.seo_card_alias}`}
            aria-label={`View ${card.name.trim()}`}
            className="absolute inset-0 rounded-card overflow-hidden"
            style={{
              transform: `translateZ(${(cards.length - 1) / 2 * LAYER_GAP - i * LAYER_GAP}px)`,
              boxShadow: "-1px 1px 0 rgb(255 255 255 / .35), -14px 14px 30px rgb(0 0 0 / .35)",
            }}
          >
            <Image src={card.image} alt="" fill sizes="330px" className="object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          </Link>
        ))}
      </div>
    </div>
  );
}
