import { Suspense } from "react";
import type { Metadata } from "next";
import HomeLanding from "@/views/HomeLanding";
import { brandConfig } from "@/config/brand.config";
import { SITE_URL } from "@/lib/seoUtils";

export const metadata: Metadata = {
  title: `${brandConfig.name} — Credit Card Expert`,
  description:
    `Compare credit cards on ${brandConfig.name}. Find cards for rewards, travel, cashback, and lifestyle.`,
  robots: "index, follow",
  alternates: { canonical: SITE_URL },
};

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeLanding />
    </Suspense>
  );
}
