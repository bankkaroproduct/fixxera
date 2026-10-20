import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seoUtils";
import CardGeniusCategory from "@/views/CardGeniusCategory";

export const metadata: Metadata = {
  robots: 'noindex, follow',
  alternates: { canonical: `${SITE_URL}/card-genius-category` },
};

export default function CardGeniusCategoryPage() {
  return <CardGeniusCategory />;
}
