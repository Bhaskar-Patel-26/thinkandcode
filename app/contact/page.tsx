import CTA from "../components/CTA";
import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Support & Inquiries | Think And Code",
  description:
    "Get in touch with the Think And Code team for technical questions, platform support, business partnerships, or collaboration opportunities.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Think And Code",
    description: "Get in touch with Think And Code for inquiries, support, and partnerships.",
    url: "https://thinkandcode.in/contact",
    siteName: "Think And Code",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="w-full font-sans bg-slate-950 text-white min-h-screen">
      {/* HEADER SECTION */}
      <section className="relative overflow-hidden bg-slate-950 pt-28 pb-16 border-b border-slate-900">
        {/* Background glow lights */}
        <div className="absolute top-10 left-1/4 w-[500px] h-[350px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[300px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-300 leading-tight">
            We’d Love to Hear From You.
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Have questions, content suggestions, or feedback? Send us a message and our team will get back to you promptly.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-20 space-y-24">
        {/* DIRECT CONTACT CARDS */}
        <section className="grid md:grid-cols-2 gap-8">
          {/* Email Us */}
          <div className="p-8 bg-slate-900/80 border border-slate-800 rounded-3xl backdrop-blur-xl hover:border-indigo-500/40 transition-all duration-300 space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-2xl font-bold">
              ✉️
            </div>
            <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
              Direct Email
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Send us an email anytime. We typically respond to all inquiries within 24 hours.
            </p>
            <div className="pt-2">
              <a
                href="mailto:info@thinkandcode.in"
                className="inline-flex items-center gap-2 text-indigo-400 font-bold text-base hover:text-indigo-300 transition-colors"
              >
                <span>info@thinkandcode.in</span>
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Response Hours */}
          <div className="p-8 bg-slate-900/80 border border-slate-800 rounded-3xl backdrop-blur-xl hover:border-purple-500/40 transition-all duration-300 space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-2xl font-bold">
              ⏱️
            </div>
            <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
              Response SLA
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our engineering team is active Monday through Friday, 9:00 AM – 6:00 PM IST.
            </p>
            <div className="pt-2 text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 inline-block">
              Monday – Friday • 24h SLA
            </div>
          </div>
        </section>

        {/* WHAT CAN WE HELP YOU WITH (OPEN GRID) */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              What Can We Help You With?
            </h2>
            <p className="text-slate-400 text-base">
              Common topics and inquiries developers reach out to us about.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                icon: "💡",
                title: "Content & Tutorial Requests",
                description: "Have a complex JavaScript concept, custom hook pattern, or React issue you want us to write a breakdown for?"
              },
              {
                icon: "🐛",
                title: "Report an Error or Typo",
                description: "Spotted an issue in our code examples or an error in a quiz question? Let us know so we can fix it immediately."
              },
              {
                icon: "🤝",
                title: "Collaboration & Guest Writing",
                description: "Interested in guest posting, cross-publishing, or working together on open source developer education?"
              },
              {
                icon: "⚡",
                title: "AI Quiz Engine Feedback",
                description: "Have feature requests or suggestions for the Gemini AI assessment platform and teacher dashboard?"
              }
            ].map((reason, idx) => (
              <div
                key={idx}
                className="space-y-3 border-l-2 border-slate-800/90 hover:border-indigo-500 pl-6 py-2 transition-all duration-300 group"
              >
                <div className="text-2xl mb-1">{reason.icon}</div>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* QUICK EMAIL TEMPLATE */}
        <section className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 rounded-3xl blur-2xl pointer-events-none"></div>

          <div className="relative bg-slate-900/95 border border-slate-800 rounded-3xl p-8 sm:p-12 backdrop-blur-xl space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800/80 pb-4">
              <h3 className="text-xl font-bold text-white">📝 Email Template</h3>
              <span className="text-xs font-mono text-indigo-400">info@thinkandcode.in</span>
            </div>

            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 font-mono text-xs text-slate-300 space-y-3 leading-relaxed">
              <p><span className="text-purple-400">Subject:</span> [Your Topic / Inquiry]</p>
              <p className="text-slate-500">// Message Body</p>
              <p>Hi Think And Code Team,</p>
              <p className="text-slate-400">[Enter your message, tutorial request, or feedback here...]</p>
              <br />
              <p>Best regards,</p>
              <p className="text-indigo-400">[Your Name]</p>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-base">Quick answers before sending an email.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                q: "Can I request a specific tutorial topic?",
                a: "Yes! We regularly prioritize article requests from readers. Send your topic suggestions to info@thinkandcode.in."
              },
              {
                q: "Is Think And Code free to use?",
                a: "Yes, all tutorials, project briefs, and public practice quizzes are 100% free for developers and learners."
              },
              {
                q: "Can teachers use the AI Quiz Engine for free?",
                a: "Yes, educators can generate custom MCQ tests with Gemini AI and share 6-character access codes with their class."
              },
              {
                q: "How can I stay updated with new content?",
                a: "Bookmark our blog index at /blog or check back regularly for new frontend engineering guides."
              }
            ].map((faq, idx) => (
              <div
                key={idx}
                className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-2 hover:border-indigo-500/40 transition-colors"
              >
                <h4 className="text-lg font-bold text-white">Q: {faq.q}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">A: {faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* CTA SECTION */}
      <CTA />
    </main>
  );
}