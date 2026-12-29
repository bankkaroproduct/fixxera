import "server-only";
import { unstable_cache } from "next/cache";
import { CARD_COUNT, inTab, openCards, TABS } from "@/lib/homeCards";

const TOKEN_URL = process.env.PARTNER_TOKEN_URL || "https://platform.bankkaro.com/partner/token";
const BASE_URL = process.env.PARTNER_BASE_URL || "https://platform.bankkaro.com/partner";

/** Only what the homepage renders and Apply Now needs. The full feed is over 3 MB. */
const FIELDS = [
  "id", "name", "seo_card_alias", "card_alias", "bank_id", "image", "card_bg_image", "network_url",
  "joining_fee_text", "annual_fee_text", "sourceable", "invite_only",
];

const slim = (card: any) => ({
  ...Object.fromEntries(FIELDS.map((f) => [f, card[f] ?? null])),
  tags: (card.tags ?? []).map((t: any) => ({ id: t.id })),
  product_usps: (card.product_usps ?? []).map((u: any) => ({
    header: u.header, sub_description: u.sub_description, priority: u.priority, tag_id: u.tag_id,
  })),
});

async function fetchHomeCards(): Promise<any[]> {
  const tokenRes = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ "x-api-key": process.env.PARTNER_API_KEY?.trim() }),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  const token = (await tokenRes.json())?.data?.jwttoken;
  if (!token) throw new Error(`Token request failed (${tokenRes.status})`);

  const res = await fetch(`${BASE_URL}/cardgenius/cards?sort_by=priority&limit=200`, {
    headers: { "partner-token": token },
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });
  const body = await res.json();
  const all = body?.data?.cards ?? body?.data;
  if (!Array.isArray(all) || all.length === 0) throw new Error(`Unexpected card list response (${res.status})`);

  // Every card that any tab can show, still in priority order
  const cards = openCards(all);
  const shown = new Set(TABS.flatMap((tab) => cards.filter((c) => inTab(c, tab)).slice(0, CARD_COUNT)));
  return cards.filter((c) => shown.has(c)).map(slim);
}

const cachedHomeCards = unstable_cache(fetchHomeCards, ["home-cards"], { revalidate: 600 });

/** Null when the feed is unavailable; the page then loads cards in the browser instead. */
export async function getHomeCards(): Promise<any[] | null> {
  if (!process.env.PARTNER_API_KEY) return null;
  try {
    return await cachedHomeCards();
  } catch (error) {
    console.error("Homepage cards could not be preloaded:", error);
    return null;
  }
}
