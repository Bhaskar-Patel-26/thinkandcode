'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function QuizLandingPage() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const router = useRouter();

  const handleJoinQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) {
      setError('Please enter a valid quiz access code.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await fetch(`/api/quiz/code/${cleanCode}`);
      const data = await res.json();

      if (!data.success) {
        setError(data.error || 'Invalid or unpublished quiz code.');
        setLoading(false);
        return;
      }

      router.push(`/quiz/take/${cleanCode}`);
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
      setLoading(false);
    }
  };

  const [quickTopic, setQuickTopic] = useState('');

  const handleTeacherGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickTopic.trim()) {
      router.push(`/quiz/teacher/create?topic=${encodeURIComponent(quickTopic.trim())}`);
    } else {
      router.push('/quiz/teacher/create');
    }
  };

  const sampleTopics = [
    { title: 'JavaScript ES6', icon: '⚡' },
    { title: 'React Hooks & State', icon: '⚛️' },
    { title: 'Python Fundamentals', icon: '🐍' },
    { title: 'Data Structures', icon: '🧠' },
    { title: 'HTML5 & CSS3', icon: '🎨' },
  ];

  const faqs = [
    {
      q: "How does the AI Quiz Generator work?",
      a: "Teachers simply enter a topic, subject, or paste course notes. Powered by Google Gemini AI, Think & Code automatically generates balanced Multiple Choice and True/False questions complete with explanations in under 10 seconds."
    },
    {
      q: "Do students need an account or login to take a quiz?",
      a: "No! Students only need the unique 6-character access code (e.g. QZ-9821) provided by their teacher. They enter their name before starting so results are sent directly to the teacher's dashboard."
    },
    {
      q: "Are student submissions graded automatically?",
      a: "Yes, 100%! Submissions are evaluated instantly on our server without calling external AI APIs during student testing, ensuring zero lag, 100% precision, and unlimited scale."
    },
    {
      q: "Can teachers edit or customize generated questions?",
      a: "Absolutely. Teachers can add new questions, remove unwanted ones, update time limits, modify quiz titles, and change options directly from their Teacher Dashboard anytime."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
      {/* Dynamic Ambient Background Lights */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-20">

        {/* HERO SECTION */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 backdrop-blur-md shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            AI-Powered Assessment Platform
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-300">
            Smart AI Quizzes for Modern Learners & Teachers
          </h1>

          <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Generate custom interactive quizzes in seconds with Google Gemini AI. Students join instantly with a code for real-time auto-graded scorecards.
          </p>

          {/* Quick Platform Metrics */}
          <div className="pt-4 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400 font-medium">
            <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-4 py-2 rounded-full backdrop-blur-md">
              <span className="text-indigo-400 font-bold">⚡ 10-Sec</span> AI Generation
            </div>
            <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-4 py-2 rounded-full backdrop-blur-md">
              <span className="text-emerald-400 font-bold">🎯 Instant</span> Auto-Grading
            </div>
            <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-4 py-2 rounded-full backdrop-blur-md">
              <span className="text-purple-400 font-bold">🔒 Zero</span> Student Friction
            </div>
          </div>
        </div>

        {/* DUAL PORTAL CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* Student Join Card */}
          <div className="bg-slate-900/90 backdrop-blur-2xl border border-slate-800/90 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between hover:border-indigo-500/40 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors"></div>

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-3xl group-hover:scale-105 transition-transform">
                  🎓
                </div>
                <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-950/80 px-3 py-1 rounded-full border border-slate-800">
                  STUDENT PORTAL
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Take a Quiz</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Enter the unique 6-character access code shared by your instructor to start your test immediately.
                </p>
              </div>

              <form onSubmit={handleJoinQuiz} className="space-y-4 pt-2">
                <div>
                  <label htmlFor="quizCodeInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Access Code
                  </label>
                  <div className="relative">
                    <input
                      id="quizCodeInput"
                      type="text"
                      maxLength={10}
                      placeholder="e.g. QZ-8821"
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value.toUpperCase());
                        setError('');
                      }}
                      className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-indigo-500 text-white font-mono text-xl tracking-widest px-5 py-4 rounded-2xl outline-none transition-all placeholder:text-slate-600 placeholder:tracking-normal shadow-inner"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-mono font-bold bg-slate-900 px-2 py-1 rounded border border-slate-800">
                      ENTER
                    </span>
                  </div>
                  {error && (
                    <div className="flex items-center gap-1.5 text-rose-400 text-xs mt-2.5 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
                      <span>⚠️</span>
                      <span>{error}</span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-3 text-base disabled:opacity-50 cursor-pointer group/btn"
                >
                  {loading ? (
                    <span className="inline-block animate-spin text-xl">⌛</span>
                  ) : (
                    <>
                      <span>Enter Assessment</span>
                      <span className="text-xl group-hover/btn:translate-x-1 transition-transform">→</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800/80 text-xs text-slate-500 flex items-center justify-between font-mono">
              <span>✓ Instant Detailed Scorecard</span>
              <span>✓ No Login Required</span>
            </div>
          </div>

          {/* Teacher & Creator Portal Card */}
          <div className="bg-slate-900/90 backdrop-blur-2xl border border-slate-800/90 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between hover:border-purple-500/40 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors"></div>

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-3xl group-hover:scale-105 transition-transform">
                  ⚡
                </div>
                <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-950/80 px-3 py-1 rounded-full border border-slate-800">
                  TEACHER PORTAL
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Teacher & Creator Portal</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Create quizzes effortlessly with AI. Specify any subject, topic, or paste lesson notes to generate custom questions in seconds.
                </p>
              </div>

              <form onSubmit={handleTeacherGenerate} className="space-y-4 pt-2">
                <div>
                  <label htmlFor="quickTopicInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Quiz Topic (Optional)
                  </label>
                  <div className="relative">
                    <input
                      id="quickTopicInput"
                      type="text"
                      placeholder="e.g. React Hooks, Python Loops..."
                      value={quickTopic}
                      onChange={(e) => setQuickTopic(e.target.value)}
                      className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-purple-500 text-white font-mono text-lg px-5 py-4 rounded-2xl outline-none transition-all placeholder:text-slate-600 placeholder:tracking-normal shadow-inner"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-mono font-bold bg-slate-900 px-2 py-1 rounded border border-slate-800">
                      TOPIC
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 via-purple-500 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-purple-600/30 flex items-center justify-center gap-3 text-base cursor-pointer group/btn"
                >
                  <span>✨ Generate Quiz with AI</span>
                  <span className="text-xl group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </form>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800/80 text-xs text-slate-500 flex items-center justify-between font-mono">
              <Link href="/quiz/teacher" className="hover:text-purple-400 transition-colors flex items-center gap-1">
                <span>📊 Open Teacher Dashboard</span>
              </Link>
              <span>✓ Powered by Gemini 2.5 AI</span>
            </div>
          </div>

        </div>

        {/* HOW IT WORKS SECTION */}
        <div className="space-y-10 pt-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold text-white">How Think & Code Quizzes Work</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
            <p className="text-slate-400 text-sm">
              An effortless 3-step workflow engineered for speed, accuracy, and zero friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-900/60 border border-slate-800/90 rounded-3xl p-8 space-y-4 hover:border-indigo-500/30 transition-all relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">AI Quiz Generation</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Teachers prompt Gemini AI with a subject, topic, or grade level. The AI drafts balanced MCQ and True/False questions in seconds.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800/90 rounded-3xl p-8 space-y-4 hover:border-purple-500/30 transition-all relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">Instant Code Sharing</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                A unique access code (e.g. QZ-4910) is assigned automatically. Share it with students via chat, projector, or email.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800/90 rounded-3xl p-8 space-y-4 hover:border-emerald-500/30 transition-all relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">Real-Time Evaluation</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Students submit answers and receive instant scorecards with step-by-step explanations, while teachers view full class metrics.
              </p>
            </div>
          </div>
        </div>

        {/* FEATURES GRID */}
        <div className="space-y-8 pt-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Why Teachers & Students Love Us</h2>
            <p className="text-slate-400 text-sm">Designed specifically for computer science and web development learning.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-6 hover:bg-slate-900/80 transition-all">
              <div className="text-3xl mb-4">🧠</div>
              <h4 className="text-lg font-bold text-white mb-2">Gemini 2.5 Engine</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Context-aware question creation tailored to accurate technical concepts and curriculum standards.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-6 hover:bg-slate-900/80 transition-all">
              <div className="text-3xl mb-4">✏️</div>
              <h4 className="text-lg font-bold text-white mb-2">Full Customization</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Add manual questions, edit question text, modify time limits, or toggle published status anytime.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-6 hover:bg-slate-900/80 transition-all">
              <div className="text-3xl mb-4">⚡</div>
              <h4 className="text-lg font-bold text-white mb-2">Zero-Latency Tests</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Quizzes run locally without external delays, ensuring smooth timers and instant submission feedback.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-6 hover:bg-slate-900/80 transition-all">
              <div className="text-3xl mb-4">📈</div>
              <h4 className="text-lg font-bold text-white mb-2">Score Analytics</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Inspect top performers, average class scores, and individual student response breakdowns in one dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ SECTION */}
        <div className="max-w-3xl mx-auto space-y-6 pt-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
            <p className="text-slate-400 text-sm">Got questions? We've got answers.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-6 py-4 text-left font-semibold text-white text-sm flex justify-between items-center gap-4 hover:bg-slate-800/40 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className={`text-slate-400 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs text-slate-400 leading-relaxed border-t border-slate-800/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/40 to-slate-900/90 border border-indigo-500/30 rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden backdrop-blur-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white relative z-10">
            Ready to Generate Your First AI Quiz?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto relative z-10 leading-relaxed">
            Join teachers and students using Think & Code for fast, engaging, and automated technical assessments.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 relative z-10">
            <Link
              href="/quiz/teacher/create"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-indigo-600/30 transition-all text-sm"
            >
              ✨ Create Quiz Now
            </Link>
            <Link
              href="/quiz/teacher"
              className="bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold py-3.5 px-8 rounded-xl border border-slate-700 transition-all text-sm"
            >
              Teacher Dashboard
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

