import { Metadata } from "next";
import { Suspense } from "react";
import NewYearContent from "./NewYearContent";

type Props = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    const params = await searchParams;
    const name = typeof params.n === 'string' ? decodeURIComponent(params.n) : "";

    const title = name ? `${name} HAS SENT YOU A SPECIAL NEW YEAR MESSAGE! 🎇` : "Happy New Year 2026! 🎆";
    const description = name
        ? `${name} has sent a personalized New Year wish for you. Open to see the magic! ✨`
        : "Celebrate New Year 2026 with personalized wishes and fireworks! 🍾";

    return {
        title: title,
        description: description,
        keywords: ["new year 2026", "new year wishes", "personalized greetings", "think and code", "2026 greetings"],
        authors: [{ name: "Think And Code" }],
        viewport: "width=device-width, initial-scale=1, maximum-scale=1",
        themeColor: "#020617",
        openGraph: {
            title: title,
            description: description,
            type: "website",
            siteName: "Think And Code",
            locale: "en_IN",
            images: [
                {
                    url: "/og-image.jpg",
                    width: 1200,
                    height: 630,
                    alt: "Happy New Year 2026",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: title,
            description: description,
            images: ["/og-image.jpg"],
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

export default function NewYearPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white font-black text-2xl tracking-tighter">सजावट हो रही है... 🎇</div>}>
            <NewYearContent />
        </Suspense>
    );
}
