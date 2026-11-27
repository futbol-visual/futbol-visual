import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    metadataBase: new URL("https://futbolvisual.com"),
    title: {
        default: "FÚTBOL VISUAL | Mentoría y Acompañamiento 360° para Entrenadores y Jugadores",
        template: "%s | FÚTBOL VISUAL",
    },
    description:
        "Servicio de mentoría y acompañamiento 360° para entrenadores y jugadores de fútbol: formación táctica, análisis de vídeo individual, seguimiento continuo y búsqueda de oportunidades.",
    keywords: [
        "mentoría entrenadores fútbol",
        "programa individualizado jugadores",
        "acompañamiento futbolistas",
        "análisis de vídeo fútbol",
        "formación entrenadores fútbol",
        "búsqueda oportunidades fútbol",
        "Fútbol Visual",
        "Adrián Márquez",
    ],
    alternates: {
        canonical: "https://futbolvisual.com",
    },
    openGraph: {
        type: "website",
        locale: "es_ES",
        url: "https://futbolvisual.com",
        siteName: "Fútbol Visual",
        title: "FÚTBOL VISUAL | Mentoría y Acompañamiento 360° para Entrenadores y Jugadores",
        description:
            "Te ayudamos a cumplir tus objetivos dentro y fuera del campo mediante formación, análisis de vídeo, acompañamiento continuo y búsqueda de oportunidades.",
    },
    twitter: {
        card: "summary_large_image",
        title: "FÚTBOL VISUAL | Mentoría y Acompañamiento 360°",
        description:
            "Mentoría y acompañamiento para entrenadores y jugadores de fútbol: formación, análisis de vídeo y oportunidades.",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body className={`${inter.className} bg-fv-primary text-white min-h-screen flex flex-col`}>
                <LanguageProvider>
                    <Navbar />
                    <main className="flex-grow pt-16">
                        {children}
                    </main>
                    <Footer />
                </LanguageProvider>
            </body>
        </html>
    );
}
