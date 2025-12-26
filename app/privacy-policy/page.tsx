import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Read Think And Code's privacy policy to understand how we collect and protect user data.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-24 text-center h-70">
        {/* Background glow */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Privacy <span className="text-indigo-400">Policy</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Your privacy is extremely important to us
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-slate-400 mt-6">
            Last Updated: December 23, 2025
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-12">
            <p className="text-gray-700">
              At <strong>Think And Code</strong> (https://thinkandcode.in), we are committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
            </p>
          </div>

          <div className="space-y-8">
            <PrivacySection
              title="🔍 Information We Collect"
              content="We may collect personal information such as your name and email address when you contact us directly through our contact form or subscribe to our newsletter. We also collect non-personal information such as browser type, device information, pages visited, and time spent on our site through analytics tools."
            />

            <PrivacySection
              title="📊 How We Use Your Information"
              content="The information we collect is used to improve our website content, respond to your inquiries, send newsletters (if you subscribed), analyze site usage and performance, and comply with legal obligations. We never sell your personal information to third parties."
            />

            <PrivacySection
              title="🍪 Cookies and Tracking"
              content="Think And Code uses cookies to enhance user experience and analyze site traffic. Cookies are small text files stored on your device. We use both first-party cookies (set by us) and third-party cookies (set by services like Google Analytics and advertising networks)."
            />

            <div className="p-6 border-2 border-indigo-200 rounded-lg bg-indigo-50">
              <h2 className="text-xl font-semibold mb-3">🎯 Advertising and Google AdSense</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Think And Code uses Google AdSense to display advertisements. Google and its partners may use cookies
                to serve ads based on your visits to this site and other websites across the internet.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>You can opt out of personalized advertising by visiting:</strong>
              </p>
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-white border-2 border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-600 hover:text-white transition-colors"
              >
                Google Ad Settings →
              </a>
            </div>

            <PrivacySection
              title="🔒 Data Security"
              content="We implement reasonable security measures to protect your personal information from unauthorized access, alteration, or disclosure. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security."
            />

            <PrivacySection
              title="🌐 Third-Party Services"
              content="We may use third-party services such as Google Analytics, Google AdSense, and email service providers. These services have their own privacy policies, and we encourage you to review them."
            />

            <PrivacySection
              title="👤 Your Rights"
              content="You have the right to access, update, or delete any personal information we have collected from you. If you wish to exercise these rights or have privacy concerns, please contact us directly."
            />

            <PrivacySection
              title="📝 Changes to Privacy Policy"
              content="We reserve the right to update this Privacy Policy at any time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically."
            />

            <PrivacySection
              title="✅ Consent"
              content="By using Think And Code, you consent to this Privacy Policy and agree to its terms. If you do not agree with this policy, please discontinue use of our website."
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Privacy Questions or Concerns?</h2>
          <p className="mb-6">
            If you have any questions about how we handle your data, we're here to help.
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

interface PrivacySectionProps {
  title: string;
  content: string;
}

function PrivacySection({ title, content }: PrivacySectionProps) {
  return (
    <div className="p-6 border rounded-lg bg-white">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <p className="text-gray-700 leading-relaxed">{content}</p>
    </div>
  );
}