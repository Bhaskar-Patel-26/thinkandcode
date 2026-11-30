"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const pathname = usePathname();

    const footerLinks = [
        { name: "Portfolio", href: "/portfolio" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Terms", href: "/terms" },
        { name: "Disclaimer", href: "/disclaimer" },
        { name: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    ];

    if (
        pathname === "/happy-valentine-day" ||
        pathname?.startsWith("/portfolio") ||
        pathname?.startsWith("/smartlink") ||
        pathname?.startsWith("/q/") ||
        pathname?.startsWith("/n/")
    ) return null;

    return (
        <footer className="relative z-10 border-t border-white/10 py-6 text-center text-sm text-slate-400 bg-slate-950">
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-3">
                {footerLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="hover:underline hover:text-slate-200 transition-colors"
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>

            <div className="text-xs text-slate-500">
                © {currentYear} Think And Code. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
