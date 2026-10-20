import type { Metadata } from "next";
import { Noto_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Analytics } from "@/components/Analytics";
import { brandConfig } from "@/config/brand.config";
import { SEOTags } from "@/components/SEOTags";

const notoSans = Noto_Sans({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600"],
    variable: "--font-sans",
});
const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400"],
    style: ["normal", "italic"],
    variable: "--font-serif",
});

export const metadata: Metadata = {
    title: `${brandConfig.name} - ${brandConfig.tagline}`,
    description: brandConfig.tagline,
    icons: {
        icon: brandConfig.favicon,
        shortcut: brandConfig.favicon,
        apple: brandConfig.favicon,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        // Font variables sit on <html> so the :root --sm-font-* tokens can resolve them
        <html lang="en" className={`${notoSans.variable} ${playfair.variable}`}>
            <body className="font-sans">
                <SEOTags />
                <Analytics />
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
