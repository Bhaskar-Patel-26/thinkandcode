import Link from "next/link";

export const metadata = {
  title: "Disclaimer",
  description:
    "Read the disclaimer for Think And Code regarding content accuracy and liability.",
};

export default function DisclaimerPage() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-24 text-center h-70">
        {/* Background glow */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Disclaimer
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Important information about the content on Think And Code
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-slate-400 mt-6">
            Last Updated: December 23, 2025
          </div>
        </div>
      </section>

      {/* DISCLAIMER CONTENT */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-12">
            <p className="text-gray-700 font-medium">
              All information on Think And Code is published in good faith and for general educational purposes only.
              Please read the following disclaimer carefully before using our content.
            </p>
          </div>

          <div className="space-y-8">
            <DisclaimerSection
              title="📚 Educational Purpose Only"
              content="All tutorials, articles, code examples, and guides on Think And Code are provided for educational and informational purposes. They are meant to help you learn and understand programming concepts, but should not be considered professional advice."
            />

            <DisclaimerSection
              title="⚠️ No Warranty"
              content="Think And Code makes no representations or warranties of any kind regarding the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics contained on the website."
            />

            <DisclaimerSection
              title="🔧 Use at Your Own Risk"
              content="Any action you take based on the information found on Think And Code is strictly at your own risk. We will not be liable for any losses or damages in connection with the use of our website or the implementation of code examples and tutorials."
            />

            <DisclaimerSection
              title="💻 Code Examples"
              content="Code examples provided on Think And Code are for learning purposes and may need to be adapted for production use. Always test code thoroughly, follow security best practices, and ensure it meets your specific requirements before using it in real projects."
            />

            <DisclaimerSection
              title="🔄 Technology Changes"
              content="The technology landscape evolves rapidly. While we strive to keep content up-to-date, some information, code syntax, or best practices may become outdated as new versions of frameworks and libraries are released."
            />

            <DisclaimerSection
              title="🔗 External Resources"
              content="Through Think And Code, you may access links to other websites or resources. These external sites are not under our control, and we are not responsible for their content, accuracy, or any damages that may result from visiting them."
            />

            <DisclaimerSection
              title="💼 Professional Advice"
              content="Think And Code does not provide professional or legal advice. For specific technical implementations in professional or commercial projects, consult with qualified professionals in your field."
            />

            <DisclaimerSection
              title="📝 Content Updates"
              content="We reserve the right to modify, update, or remove content from Think And Code at any time without prior notice. We do not guarantee that all content will remain available indefinitely."
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Questions About This Disclaimer?</h2>
          <p className="mb-6">
            If you need clarification on any part of this disclaimer, feel free to reach out.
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

interface DisclaimerSectionProps {
  title: string;
  content: string;
}

function DisclaimerSection({ title, content }: DisclaimerSectionProps) {
  return (
    <div className="p-6 border rounded-lg bg-white">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <p className="text-gray-700 leading-relaxed">{content}</p>
    </div>
  );
}