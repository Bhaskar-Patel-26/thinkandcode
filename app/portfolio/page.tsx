import React from "react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bhaskar Patel | Full Stack Developer Portfolio - React, Next.js & Node.js",
  description:
    "Explore the portfolio of Bhaskar Patel, Full Stack Developer with 3+ years of experience crafting high-performance web applications, interactive SaaS dashboards, and scalable database architectures.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Bhaskar Patel - Full Stack Developer Portfolio",
    description:
      "Full Stack MERN & Next.js Developer with 3+ years of experience building high-performance web applications, interactive dashboards, and scalable database architectures.",
    url: "https://thinkandcode.in/portfolio",
    siteName: "Think And Code",
    type: "profile",
    images: [
      {
        url: "https://thinkandcode.in/logo_white.png",
        width: 800,
        height: 600,
        alt: "Bhaskar Patel - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhaskar Patel | Full Stack Developer Portfolio",
    description:
      "Full Stack Developer specializing in React.js, Next.js, TypeScript, Node.js, and cloud platforms.",
    images: ["https://thinkandcode.in/logo_white.png"],
  },
};

export default function PortfolioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Bhaskar Patel",
    jobTitle: "Full Stack Developer & Product Engineer",
    url: "https://thinkandcode.in/portfolio",
    email: "bhaskarpatel.official@gmail.com",
    telephone: "+91-9111312526",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "India",
    },
    sameAs: [
      "https://github.com/Bhaskar-Patel-26",
      "https://linkedin.com/in/bhaskarpatel26",
      "https://thinkandcode.in",
    ],
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "MongoDB",
      "Tailwind CSS",
      "Google Cloud Platform",
      "Performance Optimization",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Pt. Ravishankar Shukla University, Raipur",
      },
    ],
  };

  const primaryBtn =
    "bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] active:scale-[0.98]";

  return (
    <div className="w-full min-h-screen bg-[#FAF7F2] text-[#24201C] selection:bg-indigo-100 selection:text-indigo-950 font-sans antialiased overflow-x-hidden">
      {/* Structured Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* LUXURIOUS AMBIENT LIGHTING BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[650px] bg-gradient-to-b from-[#F2E5D3]/60 via-[#EFE2CF]/30 to-transparent rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -left-48 w-[600px] h-[600px] bg-[#EADCC8]/40 rounded-full blur-[150px]" />
        <div className="absolute top-2/3 -right-48 w-[650px] h-[650px] bg-indigo-50/40 rounded-full blur-[160px]" />
      </div>

      {/* STICKY ROYAL NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#EDE4D5]">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-600 text-white font-bold text-sm flex items-center justify-center shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform">
              BP
            </span>
            <div className="flex flex-col">
              <span className="text-[#1C1814] font-serif font-bold text-base tracking-tight group-hover:text-indigo-600 transition-colors">
                Bhaskar Patel
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase text-indigo-700 font-medium">
                Full Stack Developer
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-7 text-xs font-medium text-[#6B6154]">
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#skills" className="hover:text-indigo-600 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-indigo-600 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-indigo-600 transition-colors">Projects</a>
            <a href="#live-clients" className="hover:text-indigo-600 transition-colors">Live Sites</a>
            <a href="#education" className="hover:text-indigo-600 transition-colors">Education</a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </nav>

          <a
            href="#contact"
            className={`px-3 py-2.5 rounded-full ${primaryBtn} text-xs font-semibold tracking-wide transition-all`}
          >
            Let&apos;s Connect
          </a>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <div className="max-w-6xl mx-auto px-6 space-y-28 pt-10 sm:pt-14 pb-20">
        {/* ================= HERO SECTION ================= */}
        <section className="relative pt-4 sm:pt-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
            <div className="space-y-6 max-w-2xl">
              {/* Headline */}
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-[#1C1814] leading-tight">
                  Hi, I&apos;m{" "}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800">
                    Bhaskar Patel
                  </span>
                </h1>
                <p className="text-xl sm:text-2xl font-semibold text-[#52493F]">
                  Full Stack Developer &amp; Product Engineer
                </p>
              </div>

              {/* Bio summary */}
              <p className="text-[#5E554B] text-base sm:text-lg leading-relaxed">
                Full-stack engineer with <strong className="text-[#1C1814] font-medium">3+ years of experience</strong> crafting responsive client platforms, complex web dashboards, and robust backend APIs. Strong focus on web performance, database optimization, and scalable access control.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact"
                  className={`px-5 py-3.5 rounded-full ${primaryBtn} font-medium text-sm transition-all flex items-center gap-2`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Get In Touch
                </a>

                <a
                  href="#projects"
                  className="px-5 py-3.5 rounded-full bg-[#FFFDF9] border border-[#DECDB3] hover:border-indigo-400 text-[#42392F] font-medium text-sm hover:bg-[#F6ECDC] transition-all flex items-center gap-2 shadow-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  View Featured Work
                </a>

                <a
                  href="https://github.com/Bhaskar-Patel-26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full bg-[#FFFDF9] border border-[#DECDB3] hover:border-indigo-400 text-[#5E554B] hover:text-[#1C1814] transition-all shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>

                <a
                  href="https://linkedin.com/in/bhaskarpatel26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full bg-[#FFFDF9] border border-[#DECDB3] hover:border-indigo-400 text-[#5E554B] hover:text-[#1C1814] transition-all shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Profile Highlight Card */}
            <div className="w-full lg:w-auto flex-shrink-0">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-amber-200 rounded-[2.5rem] blur-xl opacity-50 group-hover:opacity-75 transition duration-500" />
                <div className="relative bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 backdrop-blur-xl space-y-6 w-full sm:w-[380px] shadow-[0_15px_40px_rgba(180,140,80,0.08)]">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-600 flex items-center justify-center font-bold text-white text-2xl shadow-inner">
                      BP
                    </div>
                    <div>
                      <h2 className="text-xl font-serif font-bold text-[#1C1814]">Bhaskar Patel</h2>
                      <p className="text-xs text-indigo-700 font-mono font-medium">Bangalore, India • Remote</p>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[#EFE5D5] pt-4 text-xs font-mono">
                    <div className="flex items-center justify-between text-[#6B6154]">
                      <span>Primary Stack:</span>
                      <span className="text-[#1C1814] font-semibold">MERN / Next.js / TS</span>
                    </div>
                    <div className="flex items-center justify-between text-[#6B6154]">
                      <span>Experience:</span>
                      <span className="text-emerald-700 font-semibold">3+ Years</span>
                    </div>
                    <div className="flex items-center justify-between text-[#6B6154]">
                      <span>Education:</span>
                      <span className="text-[#1C1814] font-semibold">MCA (82.21%)</span>
                    </div>
                    <div className="flex items-center justify-between text-[#6B6154]">
                      <span>Platform:</span>
                      <a href="https://thinkandcode.in" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                        thinkandcode.in
                      </a>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href="mailto:bhaskarpatel.official@gmail.com"
                      className="w-full py-2.5 px-4 rounded-full bg-[#FAF5EB] hover:bg-[#F3EADE] border border-[#DECFB7] text-[#6E4B1B] text-xs font-medium transition-all text-center block shadow-sm"
                    >
                      ✉️ bhaskarpatel.official@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 pt-8 border-t border-[#EDE4D5]">
            <div className="bg-[#FFFDF9]/80 border border-[#EDE2D0] rounded-[2rem] p-5 text-center sm:text-left shadow-sm">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-indigo-600">
                3+ Years
              </div>
              <p className="text-xs text-[#7A7064] mt-1">Full-Stack Experience</p>
            </div>
            <div className="bg-[#FFFDF9]/80 border border-[#EDE2D0] rounded-[2rem] p-5 text-center sm:text-left shadow-sm">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-emerald-700">
                83%
              </div>
              <p className="text-xs text-[#7A7064] mt-1">Load Time Reduction</p>
            </div>
            <div className="bg-[#FFFDF9]/80 border border-[#EDE2D0] rounded-[2rem] p-5 text-center sm:text-left shadow-sm">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-indigo-600">
                7+ Apps
              </div>
              <p className="text-xs text-[#7A7064] mt-1">Production Architectures</p>
            </div>
            <div className="bg-[#FFFDF9]/80 border border-[#EDE2D0] rounded-[2rem] p-5 text-center sm:text-left shadow-sm">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#8C5D20]">
                MCA 82%
              </div>
              <p className="text-xs text-[#7A7064] mt-1">Academic Distinction</p>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ME ================= */}
        <section id="about" className="space-y-8 scroll-mt-28">
          <div className="space-y-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-indigo-600 font-semibold">01 / Summary</h2>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1814] tracking-tight">About Me</h3>
          </div>

          <div className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF4EA] to-[#F5ECE0] border border-[#E8DCB9]/80 rounded-[2.5rem] p-6 sm:p-10 space-y-6 text-[#5E554B] leading-relaxed shadow-[0_15px_40px_rgba(180,140,80,0.06)]">
            <p className="text-base sm:text-lg">
              I am a results-driven <strong className="text-[#1C1814]">Full Stack (MERN &amp; Next.js) Developer</strong> with a solid foundation in computer science (Master of Computer Applications). Over the past 3+ years, I have engineered client portals, real-time analytics dashboards, role-based authentication flows, and developer tooling.
            </p>
            <p>
              My sweet spot is at the intersection of <span className="text-indigo-900 font-semibold">clean component architecture</span>, <span className="text-indigo-900 font-semibold">blazing-fast page speed</span>, and <span className="text-indigo-900 font-semibold">bulletproof API security</span>. At ActioHX, I reduced core application loading times from 1 minute down to 10 seconds (an 83% speedup) through intelligent code-splitting, database query indexing, and resource rightsizing.
            </p>
            <p>
              Beyond corporate engineering, I founded <strong className="text-[#1C1814]">ThinkAndCode</strong>—a comprehensive platform encompassing interactive learning tutorials, AI quiz engines with bulk Aiken parsing, and <strong className="text-[#1C1814]">SmartLink</strong> (NFC &amp; QR hardware digital profiles with proprietary Review Shield technology).
            </p>

            <div className="grid sm:grid-cols-3 gap-6 pt-4 border-t border-[#EAE0D1]">
              <div className="space-y-1.5">
                <h4 className="text-sm font-serif font-semibold text-[#1C1814]">⚡ Speed &amp; Performance</h4>
                <p className="text-xs text-[#7A7064] leading-relaxed">
                  Deeply focused on Core Web Vitals, SSR/SSG caching, and minimal bundle sizes.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm font-serif font-semibold text-[#1C1814]">🔒 Security &amp; Access</h4>
                <p className="text-xs text-[#7A7064] leading-relaxed">
                  Proficient in JWT, RBAC, route guards, sanitized database transactions, and data protection.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm font-serif font-semibold text-[#1C1814]">🚀 Product Execution</h4>
                <p className="text-xs text-[#7A7064] leading-relaxed">
                  From UI wireframes and database modeling to cloud deployment and ongoing user feedback loops.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TECHNICAL SKILLS ================= */}
        <section id="skills" className="space-y-8 scroll-mt-28">
          <div className="space-y-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-indigo-600 font-semibold">02 / Competencies</h2>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1814] tracking-tight">Technical Skills</h3>
            <p className="text-[#73695D] text-sm max-w-2xl">
              A comprehensive breakdown of tools, frameworks, and databases I utilize daily to engineer resilient products.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Frontend Card */}
            <div className="bg-[#FFFDF9]/90 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 space-y-4 shadow-sm hover:border-indigo-400 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-[#1C1814]">Frontend Engineering</h4>
                  <p className="text-xs text-[#7A7064] font-mono">Modern UI, SSR, &amp; State Management</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {["React.js", "Next.js 16 (App Router)", "TypeScript", "JavaScript (ES6+)", "Redux / Toolkit", "Vue.js", "Tailwind CSS", "HTML5 & CSS3", "Bootstrap", "Responsive UI/UX"].map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 text-xs rounded-full bg-[#FAF5EB] border border-[#E7DBC7] text-[#4A4237] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend Card */}
            <div className="bg-[#FFFDF9]/90 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 space-y-4 shadow-sm hover:border-indigo-400 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-[#1C1814]">Backend &amp; Architecture</h4>
                  <p className="text-xs text-[#7A7064] font-mono">APIs, Server Actions &amp; Authentication</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {["Node.js", "Express.js", "Next.js Server Actions", "RESTful APIs", "JWT Auth", "Firebase Auth", "Role-Based Access Control (RBAC)", "Middleware", "Django (Python Basics)"].map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 text-xs rounded-full bg-[#FAF5EB] border border-[#E7DBC7] text-[#4A4237] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Database Card */}
            <div className="bg-[#FFFDF9]/90 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 space-y-4 shadow-sm hover:border-indigo-400 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-[#1C1814]">Databases &amp; Storage</h4>
                  <p className="text-xs text-[#7A7064] font-mono">Relational &amp; NoSQL Modeling</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {["PostgreSQL (Neon)", "Prisma ORM", "MongoDB", "MySQL", "Database Query Indexing", "Cloudinary Storage"].map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 text-xs rounded-full bg-[#FAF5EB] border border-[#E7DBC7] text-[#4A4237] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Cloud & Tools Card */}
            <div className="bg-[#FFFDF9]/90 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 space-y-4 shadow-sm hover:border-indigo-400 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-[#1C1814]">Cloud &amp; Developer Tooling</h4>
                  <p className="text-xs text-[#7A7064] font-mono">Deployment, DevOps &amp; VCS</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {["Google Cloud Platform (GCP)", "Vercel", "Git & GitHub", "GitLab", "CI/CD Workflows", "Postman", "Vite", "VS Code"].map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 text-xs rounded-full bg-[#FAF5EB] border border-[#E7DBC7] text-[#4A4237] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= WORK EXPERIENCE ================= */}
        <section id="experience" className="space-y-8 scroll-mt-28">
          <div className="space-y-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-indigo-600 font-semibold">03 / Career Timeline</h2>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1814] tracking-tight">Work Experience</h3>
          </div>

          <div className="relative border-l-2 border-indigo-200 ml-3 sm:ml-4 pl-6 sm:pl-10 space-y-10">
            {/* Experience Item 1 */}
            <div className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 border-4 border-[#FAF7F2] group-hover:scale-125 transition-transform" />
              <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EFE5D5] pb-4">
                  <div>
                    <h4 className="text-xl font-serif font-bold text-[#1C1814]">Full Stack Developer</h4>
                    <p className="text-indigo-600 font-medium text-sm">ActioHX • Pune, India</p>
                  </div>
                  <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200/80 w-fit font-semibold">
                    June 2023 – Present
                  </span>
                </div>
                <ul className="space-y-2.5 text-[#5E554B] text-sm sm:text-base leading-relaxed list-disc list-inside marker:text-indigo-600">
                  <li>
                    <strong className="text-[#1C1814]">Performance Optimization:</strong> Reduced application load time from 1 minute down to 10 seconds (<strong className="text-emerald-700">83% improvement</strong>) by optimizing lazy-loading, caching strategies, and database query executions.
                  </li>
                  <li>
                    <strong className="text-[#1C1814]">Access Control &amp; Security:</strong> Implemented role-based authentication (RBAC) and route-level access control, restricting unauthorized access to protected client portals.
                  </li>
                  <li>
                    <strong className="text-[#1C1814]">Real-Time Dashboards:</strong> Engineered interactive self-serve dashboards with real-time charts and metrics, completely replacing time-consuming manual client reporting.
                  </li>
                  <li>
                    <strong className="text-[#1C1814]">Rapid Delivery:</strong> Delivered critical client deliverables ahead of schedule by crafting UI mockups upfront and reducing client revision loops.
                  </li>
                  <li>
                    <strong className="text-[#1C1814]">Cost Reduction:</strong> Cut GCP cloud infrastructure expenditure through proactive resource rightsizing and usage pattern optimization.
                  </li>
                </ul>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#FAF7F2] group-hover:scale-125 transition-transform" />
              <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EFE5D5] pb-4">
                  <div>
                    <h4 className="text-xl font-serif font-bold text-[#1C1814]">Web Developer</h4>
                    <p className="text-purple-600 font-medium text-sm">Augmentuss Automations LLP • Raipur, India</p>
                  </div>
                  <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-200/80 w-fit font-semibold">
                    Nov 2022 – Apr 2023
                  </span>
                </div>
                <ul className="space-y-2.5 text-[#5E554B] text-sm sm:text-base leading-relaxed list-disc list-inside marker:text-purple-500">
                  <li>
                    Engineered fully responsive, pixel-perfect client-facing web applications using Vue.js, React.js, and Bootstrap.
                  </li>
                  <li>
                    Ensured cross-browser consistency and seamless usability across mobile, tablet, and ultra-wide desktop breakpoints.
                  </li>
                  <li>
                    Partnered directly with non-technical business clients to translate iterative feedback into swift UI revisions.
                  </li>
                </ul>
              </div>
            </div>

            {/* Experience Item 3 */}
            <div className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-400 border-4 border-[#FAF7F2] group-hover:scale-125 transition-transform" />
              <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EFE5D5] pb-4">
                  <div>
                    <h4 className="text-xl font-serif font-bold text-[#1C1814]">Web Developer Intern</h4>
                    <p className="text-[#7A7064] font-medium text-sm">Truevolts Research Center Pvt Ltd • Hyderabad, India</p>
                  </div>
                  <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-[#FAF5EB] text-[#6E6457] border border-[#E7DBC7] w-fit font-semibold">
                    Mar 2022 – Aug 2022
                  </span>
                </div>
                <ul className="space-y-2.5 text-[#5E554B] text-sm sm:text-base leading-relaxed list-disc list-inside marker:text-slate-400">
                  <li>
                    Constructed a comprehensive research showcase website utilizing Django (Python), HTML5, CSS3, Bootstrap, and jQuery.
                  </li>
                  <li>
                    Implemented server-rendered templates for scientific publications, researcher profiles, and document repositories.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURED PROJECTS ================= */}
        <section id="projects" className="space-y-8 scroll-mt-28">
          <div className="space-y-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-indigo-600 font-semibold">04 / Featured Creations</h2>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1814] tracking-tight">Core SaaS &amp; Platforms</h3>
            <p className="text-[#73695D] text-sm max-w-2xl">
              Scalable web architectures, SaaS products, and developer platforms with live deployments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1: ThinkAndCode Platform */}
            <div className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF4EA] to-[#F7EDE0] border border-[#E4D5BE] rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_15px_40px_rgba(180,140,80,0.06)] hover:border-indigo-400 transition-all group">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span className="w-fit text-xs font-mono px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold whitespace-nowrap shadow-xs">
                    Live Platform • Founder
                  </span>
                  <a
                    href="https://thinkandcode.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[#7A7064] hover:text-indigo-600 flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform w-fit"
                  >
                    <span>thinkandcode.in</span>
                    <span className="text-indigo-600 font-bold">↗</span>
                  </a>
                </div>

                <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#1C1814] group-hover:text-indigo-600 transition-colors">
                  ThinkAndCode — Developer Ecosystem
                </h4>

                <p className="text-[#5E554B] text-sm leading-relaxed">
                  A modern developer education &amp; assessment platform engineered with Next.js 16, React 19, and Neon PostgreSQL. Features an automated AI Quiz builder, pure-code Aiken/bulk question text parsing engine, dynamic Markdown blogs, and full SEO indexing.
                </p>

                <ul className="text-xs text-[#73695D] space-y-1.5 list-disc list-inside">
                  <li>Automated bulk text import with auto-detection for True/False and MCQ formats.</li>
                  <li>Dynamic sitemap and structured schema generating indexed search presence.</li>
                  <li>Serverless PostgreSQL with connection caching and robust error tolerance.</li>
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#EAE0D1]">
                <div className="flex flex-wrap gap-1.5">
                  {["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL (Neon)", "Tailwind CSS v4"].map((t) => (
                    <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#FAF5EB] text-[#61574A] border border-[#E5D7BF]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="https://thinkandcode.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs font-semibold px-5 py-2.5 rounded-full ${primaryBtn} transition-all`}
                  >
                    Open ThinkAndCode ↗
                  </a>
                  <a
                    href="https://thinkandcode.in/quiz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-5 py-2.5 rounded-full bg-[#FFFDF9] border border-[#DECDB3] text-[#52493F] hover:bg-[#F6ECDC] transition-colors shadow-xs"
                  >
                    Quiz Hub ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2: SmartLink Hardware & QR Platform */}
            <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-indigo-400 transition-all group">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span className="w-fit text-xs font-mono px-3.5 py-1.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 font-semibold whitespace-nowrap shadow-xs">
                    SaaS &amp; Hardware
                  </span>
                  <a
                    href="https://thinkandcode.in/smartlink"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[#7A7064] hover:text-purple-600 flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform w-fit"
                  >
                    <span>thinkandcode.in/smartlink</span>
                    <span className="text-purple-600 font-bold">↗</span>
                  </a>
                </div>

                <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#1C1814] group-hover:text-purple-600 transition-colors">
                  SmartLink — Smart NFC &amp; Dynamic QR Suite
                </h4>

                <p className="text-[#5E554B] text-sm leading-relaxed">
                  Next-generation contactless digital identity platform for businesses. Includes dynamic QR generation, customizable landing page modules, real-time scan analytics, and proprietary <strong className="text-[#1C1814]">Review Shield</strong> technology.
                </p>

                <ul className="text-xs text-[#73695D] space-y-1.5 list-disc list-inside">
                  <li>Review Shield captures 1-3★ feedback privately while routing 4-5★ straight to Google Reviews.</li>
                  <li>Multi-tenant business management with card activation codes and scan counters.</li>
                  <li>Interactive CTA buttons for WhatsApp, menus, locations, and social media.</li>
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#EAE0D1]">
                <div className="flex flex-wrap gap-1.5">
                  {["Next.js", "Prisma ORM", "Neon DB", "QR Engine", "NFC Hardware", "Tailwind CSS"].map((t) => (
                    <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#FAF5EB] text-[#61574A] border border-[#E5D7BF]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="https://thinkandcode.in/smartlink"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs font-semibold px-5 py-2.5 rounded-full ${primaryBtn} transition-all`}
                  >
                    SmartLink Overview ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Project 3: Trackify */}
            <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-indigo-400 transition-all group">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span className="w-fit text-xs font-mono px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold whitespace-nowrap shadow-xs">
                    Live SaaS • Issue Tracking
                  </span>
                  <a
                    href="https://trackify.thinkandcode.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform w-fit"
                  >
                    <span>trackify.thinkandcode.in</span>
                    <span className="font-bold">↗</span>
                  </a>
                </div>

                <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#1C1814] group-hover:text-indigo-600 transition-colors">
                  Trackify — Project &amp; Issue Tracking System
                </h4>

                <p className="text-[#5E554B] text-sm leading-relaxed">
                  Full-stack project management web app featuring role-based authorization, Cloudinary asset uploads, sprint boards, and real-time task lifecycle tracking. Streamlined issue workflows to reduce resolution times by <strong className="text-emerald-700">40%</strong>.
                </p>

                <ul className="text-xs text-[#73695D] space-y-1.5 list-disc list-inside">
                  <li>Granular role-based access for team leads, developers, and QA reviewers.</li>
                  <li>Optimized query caching using React Query and Prisma ORM.</li>
                  <li>Secure file upload integration with Cloudinary media management.</li>
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#EAE0D1]">
                <div className="flex flex-wrap gap-1.5">
                  {["React", "Node.js", "Express", "Prisma", "PostgreSQL", "Firebase Auth", "React Query"].map((t) => (
                    <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#FAF5EB] text-[#61574A] border border-[#E5D7BF]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="https://trackify.thinkandcode.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs font-semibold px-5 py-2.5 rounded-full ${primaryBtn} transition-all`}
                  >
                    Open Live App ↗
                  </a>
                  <a
                    href="https://github.com/Bhaskar-Patel-26"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-5 py-2.5 rounded-full bg-[#FAF5EB] border border-[#DECDB3] text-[#42392F] hover:bg-white transition-all shadow-sm"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Project 4: BlogVerse */}
            <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-indigo-400 transition-all group">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span className="w-fit text-xs font-mono px-3.5 py-1.5 rounded-full bg-pink-50 text-pink-700 border border-pink-200 font-semibold whitespace-nowrap shadow-xs">
                    Live AI Platform
                  </span>
                  <a
                    href="https://blog-verse.thinkandcode.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-pink-700 hover:text-pink-900 font-medium flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform w-fit"
                  >
                    <span>blog-verse.thinkandcode.in</span>
                    <span className="font-bold">↗</span>
                  </a>
                </div>

                <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#1C1814] group-hover:text-pink-600 transition-colors">
                  BlogVerse — AI-Assisted Blogging Platform
                </h4>

                <p className="text-[#5E554B] text-sm leading-relaxed">
                  Interactive content authoring platform with integrated Google Gemini AI for generating article outlines, drafting summaries, and refactoring copy into different tones on demand. Features a real-time responsive Markdown preview editor.
                </p>

                <ul className="text-xs text-[#73695D] space-y-1.5 list-disc list-inside">
                  <li>Gemini API integration with customized prompt engineering for clean markdown.</li>
                  <li>Live side-by-side Markdown editor with code syntax formatting.</li>
                  <li>Responsive layout tested across all mobile and desktop viewports.</li>
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#EAE0D1]">
                <div className="flex flex-wrap gap-1.5">
                  {["React", "Next.js", "Google Gemini API", "Tailwind CSS", "Markdown Parser"].map((t) => (
                    <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#FAF5EB] text-[#61574A] border border-[#E5D7BF]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="https://blog-verse.thinkandcode.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs font-semibold px-5 py-2.5 rounded-full ${primaryBtn} transition-all`}
                  >
                    Open Live App ↗
                  </a>
                  <a
                    href="https://github.com/Bhaskar-Patel-26"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-5 py-2.5 rounded-full bg-[#FAF5EB] border border-[#DECDB3] text-[#42392F] hover:bg-white transition-all shadow-sm"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= LIVE CLIENT PROJECTS ================= */}
        <section id="live-clients" className="space-y-8 scroll-mt-28">
          <div className="space-y-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-emerald-700 font-semibold">05 / Production Deployments</h2>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1814] tracking-tight">
              Live Client Websites &amp; Commercial Systems
            </h3>
            <p className="text-[#73695D] text-sm max-w-2xl">
              High-performance web applications deployed live in production for commercial businesses and enterprise clients.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Live Client 1: Viru Cafe */}
            <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all group">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold uppercase tracking-wider whitespace-nowrap">
                    🟢 Live Website
                  </span>
                  <span className="text-xs font-mono text-[#7A7064]">Hospitality</span>
                </div>

                <h4 className="text-xl font-serif font-bold text-[#1C1814] group-hover:text-emerald-700 transition-colors">
                  Viru Cafe
                </h4>

                <p className="text-xs sm:text-sm text-[#5E554B] leading-relaxed">
                  Bespoke digital cafe presence featuring responsive mobile menus, dynamic culinary showcases, customer engagement flows, and location/order routing.
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["React", "Next.js", "Tailwind CSS", "SEO Tuning"].map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF5EB] text-[#61574A] border border-[#E5D7BF]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE0D1]">
                <a
                  href="https://virucafe.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-[#FAF5EB] hover:bg-emerald-700 hover:text-white border border-[#DECFB7] hover:border-emerald-700 text-[#1C1814] text-xs font-semibold transition-all text-center flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Visit virucafe.com</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* Live Client 2: Savor Cafe */}
            <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all group">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold uppercase tracking-wider whitespace-nowrap">
                    🟢 Live Website
                  </span>
                  <span className="text-xs font-mono text-[#7A7064]">Dining &amp; Cafe</span>
                </div>

                <h4 className="text-xl font-serif font-bold text-[#1C1814] group-hover:text-emerald-700 transition-colors">
                  Savor Cafe
                </h4>

                <p className="text-xs sm:text-sm text-[#5E554B] leading-relaxed">
                  Premium dining &amp; beverage destination platform with mobile-first menu architecture, table reservations, and seamless social reviews integration.
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["Next.js", "Tailwind CSS", "Web Vitals", "Brand Identity"].map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF5EB] text-[#61574A] border border-[#E5D7BF]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE0D1]">
                <a
                  href="https://savorcafe.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-[#FAF5EB] hover:bg-emerald-700 hover:text-white border border-[#DECFB7] hover:border-emerald-700 text-[#1C1814] text-xs font-semibold transition-all text-center flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Visit savorcafe.in</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* Live Client 3: Om Traders Sankara */}
            <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all group">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold uppercase tracking-wider whitespace-nowrap">
                    🟢 Live Website
                  </span>
                  <span className="text-xs font-mono text-[#7A7064]">Enterprise Commerce</span>
                </div>

                <h4 className="text-xl font-serif font-bold text-[#1C1814] group-hover:text-emerald-700 transition-colors">
                  Om Traders Sankara
                </h4>

                <p className="text-xs sm:text-sm text-[#5E554B] leading-relaxed">
                  Commercial enterprise web portal and product showcase for wholesale trading operations, catalog browsing, supplier contact, and quotation requests.
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["Full Stack", "Product Catalog", "Lead Capture", "Responsive"].map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF5EB] text-[#61574A] border border-[#E5D7BF]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE0D1]">
                <a
                  href="https://omtraderssankara.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-[#FAF5EB] hover:bg-emerald-700 hover:text-white border border-[#DECFB7] hover:border-emerald-700 text-[#1C1814] text-xs font-semibold transition-all text-center flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Visit omtraderssankara.in</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= EDUCATION & ACADEMICS ================= */}
        <section id="education" className="space-y-8 scroll-mt-28">
          <div className="space-y-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-indigo-600 font-semibold">06 / Background</h2>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1814] tracking-tight">Education</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF4EA] to-[#F5ECE0] border border-[#E8DCB9]/80 rounded-[2.5rem] p-6 sm:p-8 space-y-3 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-semibold whitespace-nowrap">
                  2020 – 2022
                </span>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-[#E8F3EE] px-2.5 py-1 rounded-full border border-emerald-200 whitespace-nowrap">
                  Score: 82.21%
                </span>
              </div>
              <h4 className="text-xl font-serif font-bold text-[#1C1814]">Master of Computer Applications (MCA)</h4>
              <p className="text-indigo-600 text-sm font-medium">Pt. Ravishankar Shukla University, Raipur</p>
              <p className="text-[#5E554B] text-xs sm:text-sm leading-relaxed pt-2">
                Focused on Advanced Data Structures, Database Management Systems (DBMS), Web Technologies, Software Engineering, and Object-Oriented System Architecture. Graduated with First Class with Distinction.
              </p>
            </div>

            <div className="bg-[#FFFDF9]/95 border border-[#EDE2D0] rounded-[2.5rem] p-6 sm:p-8 space-y-3 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-[#FAF5EB] text-[#6E6457] border border-[#E7DBC7] font-semibold whitespace-nowrap">
                  2017 – 2020
                </span>
                <span className="text-xs font-mono font-bold text-[#574E43] bg-[#FAF5EB] px-2.5 py-1 rounded-full border border-[#E7DBC7] whitespace-nowrap">
                  Score: 62.00%
                </span>
              </div>
              <h4 className="text-xl font-serif font-bold text-[#1C1814]">B.Sc. (Physics, Mathematics, IT)</h4>
              <p className="text-[#7A7064] text-sm font-medium">Nagarjuna PG College of Science, Raipur</p>
              <p className="text-[#5E554B] text-xs sm:text-sm leading-relaxed pt-2">
                Core grounding in analytical mathematics, computational logic, statistical reasoning, and foundational computer programming.
              </p>
            </div>
          </div>
        </section>

        {/* ================= CONTACT / CALL TO ACTION ================= */}
        <section id="contact" className="relative scroll-mt-28">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-amber-200 rounded-[3rem] blur-2xl opacity-50 pointer-events-none" />

          <div className="relative bg-gradient-to-br from-[#FFFDF9] via-[#FAF4EA] to-[#F5ECE0] border border-[#E8DCB9] rounded-[3rem] p-8 sm:p-14 space-y-8 text-center max-w-4xl mx-auto shadow-[0_20px_50px_rgba(180,140,80,0.08)]">
            <div className="space-y-3 max-w-xl mx-auto">
              <h2 className="text-xs uppercase font-mono tracking-widest text-indigo-600 font-semibold">07 / Connect</h2>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1814] tracking-tight">
                Let&apos;s Build Something Exceptional
              </h3>
              <p className="text-[#5E554B] text-sm sm:text-base">
                Whether you have an open engineering role, need a custom web application architected, or want to discuss full-stack opportunities, my inbox is open!
              </p>
            </div>

            {/* Contact Details Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left pt-2">
              <a
                href="mailto:bhaskarpatel.official@gmail.com"
                className="bg-[#FFFDF9] border border-[#EDE2D0] hover:border-indigo-400 rounded-2xl p-4 transition-all shadow-sm group"
              >
                <div className="text-xs text-indigo-600 font-mono mb-1 font-medium">Email Me</div>
                <div className="text-sm font-semibold text-[#1C1814] group-hover:text-indigo-600 truncate">
                  bhaskarpatel.official@gmail.com
                </div>
              </a>

              <a
                href="tel:+919111312526"
                className="bg-[#FFFDF9] border border-[#EDE2D0] hover:border-indigo-400 rounded-2xl p-4 transition-all shadow-sm group"
              >
                <div className="text-xs text-indigo-600 font-mono mb-1 font-medium">Phone / WhatsApp</div>
                <div className="text-sm font-semibold text-[#1C1814] group-hover:text-indigo-600">
                  +91 9111312526
                </div>
              </a>

              <a
                href="https://linkedin.com/in/bhaskarpatel26"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FFFDF9] border border-[#EDE2D0] hover:border-indigo-400 rounded-2xl p-4 transition-all shadow-sm group"
              >
                <div className="text-xs text-indigo-600 font-mono mb-1 font-medium">LinkedIn</div>
                <div className="text-sm font-semibold text-[#1C1814] group-hover:text-indigo-600">
                  /in/bhaskarpatel26 ↗
                </div>
              </a>

              <a
                href="https://github.com/Bhaskar-Patel-26"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FFFDF9] border border-[#EDE2D0] hover:border-indigo-400 rounded-2xl p-4 transition-all shadow-sm group"
              >
                <div className="text-xs text-indigo-600 font-mono mb-1 font-medium">GitHub</div>
                <div className="text-sm font-semibold text-[#1C1814] group-hover:text-indigo-600">
                  /Bhaskar-Patel-26 ↗
                </div>
              </a>
            </div>

            {/* Direct CTA */}
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:bhaskarpatel.official@gmail.com?subject=Opportunity%20Discussion%20with%20Bhaskar%20Patel"
                className={`px-8 py-4 rounded-full ${primaryBtn} font-semibold text-sm transition-all`}
              >
                Send Me an Email 🚀
              </a>
              <a
                href="https://thinkandcode.in/about"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-[#FFFDF9] border border-[#DECDB3] text-[#52493F] hover:text-[#1C1814] text-sm font-semibold hover:bg-[#F6ECDC] transition-all shadow-sm"
              >
                About ThinkAndCode
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ROYAL CREAM TAILORED FOOTER (FLUSH AT BOTTOM - NO BLANK SPACE) */}
      <footer className="w-full border-t border-[#EDE2D0] py-10 bg-[#F5ECE0]/80 text-center text-xs text-[#7A7064]">
        <div className="max-w-6xl mx-auto px-6 space-y-4">
          <div className="flex flex-wrap justify-center gap-6 text-[#5E554B] font-medium">
            <Link href="/" className="hover:text-indigo-600 transition-colors">ThinkAndCode Home</Link>
            <Link href="/quiz" className="hover:text-indigo-600 transition-colors">Quiz Platform</Link>
            <Link href="/smartlink" className="hover:text-indigo-600 transition-colors">SmartLink Cards</Link>
            <a href="https://virucafe.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">Viru Cafe</a>
            <a href="https://savorcafe.in" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">Savor Cafe</a>
            <a href="https://omtraderssankara.in" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">Om Traders</a>
            <Link href="/about" className="hover:text-indigo-600 transition-colors">About Mission</Link>
          </div>
          <p className="text-[11px] text-[#948879]">
            © {new Date().getFullYear()} Bhaskar Patel • Full Stack Developer • ThinkAndCode.
          </p>
        </div>
      </footer>
    </div>
  );
}
