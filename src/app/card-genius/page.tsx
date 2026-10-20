import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seoUtils";
import CardGenius from "@/views/CardGenius";

export const metadata: Metadata = {
  robots: 'noindex, follow',
  alternates: { canonical: `${SITE_URL}/card-genius` },
};

export default function CardGeniusPage() {
  return <CardGenius />;
}
