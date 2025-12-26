import CTA from "../components/CTA";
import React from 'react';

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Think And Code for questions, feedback, or collaboration opportunities.",
};

export default function ContactPage() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-24 text-center h-70">
        {/* Background glow */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Get <span className="text-indigo-400">in</span> Touch
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Have questions, feedback, or suggestions?
          </p>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            We have love to hear from you!
          </p>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="pt-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <ContactCard
              icon="📧"
              title="Email Us"
              description="Send us an email and we'll get back to you as soon as possible."
              contactInfo={
                <a
                  href="mailto:info@thinkandcode.in"
                  className="text-indigo-600 font-medium hover:underline"
                >
                  info@thinkandcode.in
                </a>
              }
            />
            <ContactCard
              icon="⏱️"
              title="Response Time"
              description="We typically respond to all inquiries within 24-48 hours."
              contactInfo={<span className="text-gray-600">Monday - Friday</span>}
            />
          </div>

          {/* WHAT TO CONTACT US ABOUT */}
          <div className="bg-gray-50 p-8 rounded-lg border">
            <h2 className="text-2xl font-bold mb-6 text-center">What Can We Help You With?</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <ContactReason
                title="💡 Content Suggestions"
                description="Have a topic you'd like us to cover? Let us know!"
              />
              <ContactReason
                title="🐛 Report an Issue"
                description="Found a bug in our code examples or an error in an article?"
              />
              <ContactReason
                title="🤝 Collaboration"
                description="Interested in contributing or collaborating with Think And Code?"
              />
              <ContactReason
                title="❓ General Questions"
                description="Have questions about our content or the website?"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EMAIL TEMPLATE SECTION */}
      <section className="pt-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-6">How to Reach Us</h2>
          <p className="text-center text-gray-600 mb-12">
            Simply send an email to the address above with your question or feedback
          </p>

          <div className="bg-white p-8 rounded-lg border">
            <h3 className="text-xl font-semibold mb-4">📝 Email Template (Optional)</h3>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 font-mono text-sm">
              <p className="mb-2"><strong>Subject:</strong> [Your Topic]</p>
              <p className="mb-4"><strong>Message:</strong></p>
              <p className="text-gray-600 mb-2">Hi Think And Code Team,</p>
              <p className="text-gray-600 mb-2">[Your message here...]</p>
              <p className="text-gray-600 mb-2">Best regards,</p>
              <p className="text-gray-600">[Your Name]</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>

          <div className="space-y-6">
            <FAQItem
              question="Can I request a specific tutorial topic?"
              answer="Absolutely! We love hearing from our readers. Send us your topic suggestions and we'll do our best to create content around it."
            />
            <FAQItem
              question="Do you offer one-on-one mentoring or consulting?"
              answer="Currently, Think And Code focuses on creating free educational content. However, feel free to reach out with specific questions and we'll try to help or point you in the right direction."
            />
            <FAQItem
              question="Can I contribute an article to Think And Code?"
              answer="We appreciate your interest! At this time, we're focusing on creating our own content, but we may open up guest posting in the future. Stay tuned!"
            />
            <FAQItem
              question="How can I stay updated with new content?"
              answer="The best way is to bookmark our blog page and check back regularly for new articles. We publish tutorials and guides consistently."
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <CTA />
    </main>
  );
}

/* ---------- Components ---------- */

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  contactInfo: React.ReactNode;
}

interface ContactReasonProps {
  title: string;
  description: string;
}

interface FAQItemProps {
  question: string;
  answer: string;
}

function ContactCard({ icon, title, description, contactInfo }: ContactCardProps) {
  return (
    <div className="p-6 border rounded-lg bg-white">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600 mb-3">{description}</p>
      <div className="text-lg">{contactInfo}</div>
    </div>
  );
}

function ContactReason({ title, description }: ContactReasonProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="shrink-0 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center mt-1">
        <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
      </div>
      <div>
        <h4 className="font-semibold mb-1">{title}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <div className="p-6 border rounded-lg bg-gray-50">
      <h3 className="text-lg font-semibold mb-2">Q: {question}</h3>
      <p className="text-gray-700">A: {answer}</p>
    </div>
  );
}