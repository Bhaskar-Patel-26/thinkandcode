import Link from "next/link";

export const metadata = {
  title: "Terms and Conditions",
  description:
    "Review the terms and conditions governing the use of Think And Code.",
};

export default function TermsPage() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-24 text-center h-70">
        {/* Background glow */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Terms <span className="text-indigo-400">and</span> Conditions
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Please read these terms carefully before using Think And Code
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-slate-400 mt-6">
            Last Updated: December 23, 2025
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12">
            <p className="text-gray-700">
              By accessing and using Think And Code (https://thinkandcode.in), you agree to be bound by these
              Terms and Conditions. If you do not agree with any part of these terms, please do not use our website.
            </p>
          </div>

          <div className="space-y-8">
            <TermSection
              title="📖 Use of Content"
              content="All content on Think And Code, including articles, tutorials, code examples, and images, is provided for educational purposes only. You may read and learn from our content, but you may not copy, reproduce, republish, or redistribute any content without explicit permission from Think And Code."
            />

            <TermSection
              title="⚖️ Intellectual Property"
              content="All content and materials available on Think And Code are protected by copyright and intellectual property laws. The Think And Code name, logo, and all related graphics are trademarks of Think And Code."
            />

            <TermSection
              title="✅ Accuracy of Information"
              content="We strive to provide accurate, up-to-date, and helpful information. However, we make no warranties or guarantees regarding the completeness, reliability, or accuracy of the content. Technology evolves rapidly, and some information may become outdated."
            />

            <TermSection
              title="🔗 External Links"
              content="Think And Code may contain links to external websites for your convenience and reference. We are not responsible for the content, accuracy, or practices of these third-party sites. Clicking on external links is at your own risk."
            />

            <TermSection
              title="🚫 Prohibited Uses"
              content="You agree not to use Think And Code for any unlawful purpose, to violate any laws, to transmit harmful code, to attempt unauthorized access to our systems, or to interfere with the proper functioning of the website."
            />

            <TermSection
              title="📝 Changes to Terms"
              content="We reserve the right to modify or update these Terms and Conditions at any time. Changes will be posted on this page with an updated revision date. Your continued use of the website after changes constitutes acceptance of the modified terms."
            />

            <TermSection
              title="⚠️ Limitation of Liability"
              content="Think And Code and its creator shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of the website or reliance on any information provided."
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Questions About Our Terms?</h2>
          <p className="mb-6">
            If you have any questions or concerns about these Terms and Conditions, feel free to reach out.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}

/* ---------- Component ---------- */

interface TermSectionProps {
  title: string;
  content: string;
}

function TermSection({ title, content }: TermSectionProps) {
  return (
    <div className="p-6 border rounded-lg bg-white">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <p className="text-gray-700 leading-relaxed">{content}</p>
    </div>
  );
}