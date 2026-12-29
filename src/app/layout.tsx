import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Analytics } from "@/components/Analytics";
import { brandConfig } from "@/config/brand.config";
import { SEOTags } from "@/components/SEOTags";

const archivo = Archivo({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-sans",
});

export const metadata: Metadata = {
    title: `${brandConfig.name} - ${brandConfig.tagline}`,
    description: brandConfig.tagline,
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
        <html lang="en" className={archivo.variable}>
            <body className="font-sans">
                <SEOTags />
                <Analytics />
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
