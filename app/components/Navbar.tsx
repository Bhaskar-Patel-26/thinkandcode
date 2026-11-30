"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: "SmartLink", href: "/smartlink" },
        { name: "Quiz Hub", href: "/quiz" },
        { name: "Portfolio", href: "/portfolio" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    const isActive = (path: string) => {
        if (path === "/") {
            return pathname === "/";
        }
        return pathname.startsWith(path);
    };

    if (
        pathname === "/new-year" ||
        pathname === "/happy-valentine-day" ||
        pathname?.startsWith("/portfolio") ||
        pathname?.startsWith("/smartlink") ||
        pathname?.startsWith("/q/") ||
        pathname?.startsWith("/n/")
    ) return null;

    // Solid background on non-home pages, when scrolled, or when mobile menu is open
    const isHomePage = pathname === "/";
    const needsSolidNav = isScrolled || isMobileMenuOpen || !isHomePage;

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${needsSolidNav
                ? "bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-slate-800/80"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="relative text-white font-bold text-xl px-2 py-1.5 rounded-lg">
                            <Image src="/logo_white.png" alt="Logo" width={42} height={42} />
                        </div>
                        <span className="text-white font-semibold text-base sm:text-lg">
                            Think And Code
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${isActive(link.href)
                                    ? "text-white font-semibold"
                                    : "text-slate-300 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                {link.name}
                                {isActive(link.href) && (
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-indigo-400 rounded-full"></span>
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-t border-slate-800/80 py-3 bg-slate-950/95 backdrop-blur-xl rounded-2xl mb-3 px-3 shadow-2xl border border-slate-800 animate-fadeIn">
                        <div className="flex flex-col space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${isActive(link.href)
                                        ? "bg-indigo-600/30 text-white font-semibold border-l-4 border-indigo-400"
                                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
