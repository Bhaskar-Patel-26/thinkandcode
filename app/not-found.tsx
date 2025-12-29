import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-sm max-md:px-4 min-h-screen/2 pt-50">
      <h1 className="text-5xl md:text-9xl text-center font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500 mb-6">
        Lost in Space?
      </h1>
      <div className="h-1 w-16 rounded bg-indigo-500 my-5 md:my-7"></div>
      <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-5 max-w-lg mx-auto text-center">
        The page you're searching for seems to have vanished into the digital
        void. Let's get you back on track.
      </p>
      <div className="flex items-center gap-4 mt-6">
        <Link
          href="/"
          className="border border-gray-300 px-7 py-2.5 text-white rounded-md hover:bg-gray-700 active:scale-95 transition-all"
        >
          <span className="relative z-10 flex items-center">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Return Home
          </span>
        </Link>
        <Link
          href="/contact"
          className="border border-gray-300 px-7 py-2.5 text-white rounded-md hover:bg-gray-700 active:scale-95 transition-all"
        >
          Contact support
        </Link>
      </div>
    </div>
  );
}
