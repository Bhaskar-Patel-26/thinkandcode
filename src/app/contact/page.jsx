export default function ContactPage() {
    return (
      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
  
        <p className="mb-4">
          If you have any questions, feedback, or suggestions regarding the
          content on ThinkAndCode, feel free to contact us.
        </p>
  
        <p className="mb-4">
          You can reach us via email:
        </p>
  
        <p className="font-medium">
          📧 Email:{" "}
          <a
            href="mailto:info@thinkandcode.in"
            className="text-blue-600 underline"
          >
            info@thinkandcode.in
          </a>
        </p>
  
        <p className="mt-6">
          We usually respond within 24–48 hours.
        </p>
      </main>
    );
  }
  