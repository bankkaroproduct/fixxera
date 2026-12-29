import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Analytics } from "@/components/Analytics";
import { brandConfig } from "@/config/brand.config";
import { SEOTags } from "@/components/SEOTags";

const notoSans = Noto_Sans({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-sans",
});

export const metadata: Metadata = {
    title: `${brandConfig.name} - ${brandConfig.tagline}`,
    description: brandConfig.tagline,
    // Only set when a PiePay favicon is supplied
    ...(brandConfig.favicon && {
        icons: {
            icon: brandConfig.favicon,
            shortcut: brandConfig.favicon,
            apple: brandConfig.favicon,
        },
    }),
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        // Font variables sit on <html> so the :root --sm-font-* tokens can resolve them
        <html lang="en" className={notoSans.variable}>
            <body className="font-sans">
                <SEOTags />
                <Analytics />
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
