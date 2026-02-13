import { Metadata } from "next";
import { Suspense } from "react";
import ValentineContent from "./ValentineContent";

type Props = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    const params = await searchParams;
    const name = typeof params.n === 'string' ? decodeURIComponent(params.n) : "";

    const title = name ? `${name} HAS SENT YOU A ROMANTIC VALENTINE MESSAGE! ❤️` : "Happy Valentine's Day 2026! �";
    const description = name
        ? `${name} has sent a personalized Valentine wish for you. Open to see the love! ✨`
        : "Celebrate Valentine's Day 2026 with personalized wishes and romantic animations! 💖";

    return {
        title: title,
        description: description,
        keywords: ["valentine's day 2026", "valentine wishes", "romantic greetings", "personalized valentine", "think and code"],
        authors: [{ name: "Think And Code" }],
        viewport: "width=device-width, initial-scale=1, maximum-scale=1",
        themeColor: "#0a0005",
        openGraph: {
            title: title,
            description: description,
            type: "website",
            siteName: "Think And Code",
            locale: "en_IN",
            images: [
                {
                    url: "/og-image-valentine.jpg",
                    width: 1200,
                    height: 630,
                    alt: "Happy Valentine's Day 2026",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: title,
            description: description,
            images: ["/og-image-valentine.jpg"],
            creator: "@thinkandcode",
        },
        robots: {
            index: true,
            follow: true,
            nocache: true,
            googleBot: {
                index: true,
                follow: true,
            },
        },
    };
}

export default function ValentinePage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0a0005] flex items-center justify-center text-white font-black text-2xl tracking-tighter">सजावट हो रही है... ❤️</div>}>
            <ValentineContent />
        </Suspense>
    );
}
