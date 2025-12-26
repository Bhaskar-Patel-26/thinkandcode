import Link from "next/link";

export const metadata = {
  title: "Affiliate Disclosure",
  description:
    "Learn how Think And Code uses affiliate links and maintains content transparency.",
};

export default function AffiliateDisclosurePage() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-24 text-center h-70">
        {/* Background glow */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Affiliate <span className="text-indigo-400">Disclosure</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Transparency about how we earn and our recommendations
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-slate-400 mt-6">
            Last Updated: December 23, 2025
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-12">
            <p className="text-gray-700 font-medium">
              Think And Code believes in full transparency. This page explains how affiliate marketing works
              on our website and how it helps us provide free educational content.
            </p>
          </div>

          <div className="space-y-8">
            <AffiliateSection
              title="🤝 What is Affiliate Marketing?"
              content="Affiliate marketing is a way for content creators to earn a commission by recommending products or services. When you click on certain links on Think And Code and make a purchase, we may receive a small commission at no extra cost to you."
            />

            <AffiliateSection
              title="💰 How We Earn"
              content="Think And Code participates in affiliate marketing programs, including but not limited to Amazon Associates and other technology-related affiliate programs. If you purchase products or services through our affiliate links, we earn a commission that helps support the website."
            />

            <div className="p-6 border-2 border-green-200 rounded-lg bg-green-50">
              <h2 className="text-xl font-semibold mb-3">✅ Our Promise to You</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>We only recommend products and services that we genuinely believe are useful for developers.</strong>
                Our recommendations are based on real value, not just commission potential.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>We never recommend products we haven't personally used or researched</li>
                <li>Commission does not influence our honest opinions</li>
                <li>We clearly mark affiliate links when applicable</li>
                <li>Your trust is more valuable than any commission</li>
              </ul>
            </div>

            <AffiliateSection
              title="🎯 No Extra Cost to You"
              content="When you purchase through an affiliate link, you pay the same price as you would if you went directly to the merchant's website. The commission comes from the merchant, not from your pocket. It's a win-win situation."
            />

            <AffiliateSection
              title="📚 Supporting Free Content"
              content="Affiliate commissions help us cover hosting costs, domain fees, and the time invested in creating free tutorials, articles, and educational content. This allows us to keep Think And Code free for everyone while continuing to produce high-quality resources."
            />

            <AffiliateSection
              title="🔍 Transparency"
              content="We are committed to being transparent about our affiliate relationships. When you see an affiliate link, we will mark it as such. You are never obligated to use these links, and we appreciate your support either way."
            />

            <AffiliateSection
              title="❓ Your Choice"
              content="Using affiliate links is completely optional. You are free to search for products independently. We will never pressure you to purchase anything. Our goal is to provide helpful recommendations that genuinely benefit your learning journey."
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Thank You for Your Support!</h2>
          <p className="mb-6">
            Your support through affiliate links helps us continue creating free educational content.
            If you have questions about our affiliate practices, we're happy to answer them.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/blog"
              className="inline-block px-8 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors"
            >
              Browse Articles
            </Link>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 rounded-lg border-2 border-indigo-600 text-indigo-600 font-medium hover:bg-indigo-50 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------- Component ---------- */

interface AffiliateSectionProps {
  title: string;
  content: string;
}

function AffiliateSection({ title, content }: AffiliateSectionProps) {
  return (
    <div className="p-6 border rounded-lg bg-white">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <p className="text-gray-700 leading-relaxed">{content}</p>
    </div>
  );
}