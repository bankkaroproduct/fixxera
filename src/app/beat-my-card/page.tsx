import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seoUtils";
import BeatMyCard from "@/views/BeatMyCard";

export const metadata: Metadata = {
  robots: 'noindex, follow',
  alternates: { canonical: `${SITE_URL}/beat-my-card` },
};

export default function BeatMyCardPage() {
  return <BeatMyCard />;
}
