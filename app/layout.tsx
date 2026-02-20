import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";


const orbitron = Orbitron({
    subsets: ["latin"],
    variable: "--font-heading",
    display: "swap",
    weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
    subsets: ["latin"],
    variable: "--font-body",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "Cinematic Transformer Sequence — Scroll-Driven Transformation",
    description:
        "A premium scroll-driven cinematic experience showcasing a mechanical truck transforming into a humanoid robot across 240 frames. Frame-by-frame cinematic direction.",
    keywords: [
        "transformer",
        "cinematic",
        "scroll animation",
        "3D sequence",
        "interactive experience",
    ],
    openGraph: {
        title: "Cinematic Transformer Sequence",
        description: "Frame-by-frame cinematic transformation experience",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
            <body className="bg-base-dark text-text-primary font-body antialiased selection:bg-accent-metal/30 scroll-smooth">
                <CustomCursor />
                <div className="bg-noise" />
                {children}
            </body>
        </html>
    );
}
