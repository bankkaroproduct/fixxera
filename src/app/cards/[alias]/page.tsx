import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seoUtils";
import CardDetails from "@/views/CardDetails";

interface Props {
  params: Promise<{ alias: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { alias } = await params;
  return {
    robots: 'noindex, follow',
    alternates: { canonical: `${SITE_URL}/cards/${alias}` },
  };
}

export default function CardDetailsPage() {
  return <CardDetails />;
}
