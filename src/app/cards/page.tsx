import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seoUtils";
import CardListing from "@/views/CardListing";

export const metadata: Metadata = {
  robots: 'noindex, follow',
  alternates: { canonical: `${SITE_URL}/cards` },
};

export default function CardsPage() {
    return (
        <Suspense fallback={<div>Loading cards...</div>}>
            <CardListing />
        </Suspense>
    );
}
