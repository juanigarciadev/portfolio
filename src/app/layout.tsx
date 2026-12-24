import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Old_Standard_TT } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "../components/custom/Header";
import Footer from '../components/custom/Footer'

const oldStandard = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], display: "swap", variable: "--font-display" });
// Para leer de corrido; Old Standard queda para títulos y detalles.
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-text" });

export const metadata: Metadata = {
    metadataBase: new URL(SITE.url),
    title: { default: SITE.title, template: `%s | ${SITE.name}` },
    description: SITE.description,
    authors: [{ name: SITE.fullName, url: SITE.url }],
    creator: SITE.fullName,
    openGraph: { title: SITE.title, description: SITE.description, type: "website", siteName: SITE.name, locale: "en_US", url: "/" },
    twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${oldStandard.variable} ${hanken.variable} font-text overflow-x-clip bg-night text-[17px] leading-relaxed text-ink`}>
                <Header />
                {children}
                <Footer/>
            </body>
        </html>
    );
}
