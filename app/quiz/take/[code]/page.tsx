'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface QuestionItem {
  id: string;
  questionText: string;
  type: 'MCQ' | 'TRUE_FALSE';
  options: any; // array or JSON
  points: number;
  order: number;
}


interface QuizData {
  id: string;
  code: string;
  title: string;
  description: string;
  subject: string;
  difficulty: string;
  timeLimitMinutes: number;
  questions: QuestionItem[];
}

export default function StudentTakeQuizPage({
  params
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = use(params);
  const router = useRouter();

  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Pre-quiz state
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [hasStarted, setHasStarted] = useState(false);

  // Quiz progress state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  // Timer state
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);

  useEffect(() => {
    fetchQuizData();
  }, [code]);

  const fetchQuizData = async () => {
    try {
      const res = await fetch(`/api/quiz/code/${code}`);
      const data = await res.json();
      if (!data.success) {
        setError(data.error || 'Quiz not found or unpublished.');
        setLoading(false);
        return;
      }
      setQuiz(data.data);
      if (data.data.timeLimitMinutes > 0) {
        setSecondsRemaining(data.data.timeLimitMinutes * 60);
      }
    } catch (err) {
      setError('Failed to load quiz. Please check your network connection.');
    } finally {
      setLoading(false);
    }
  };

  // Timer countdown hook
  useEffect(() => {
    if (!hasStarted || secondsRemaining === null || secondsRemaining <= 0) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(timer);
          handleFinalSubmit(); // Auto submit on timer expiry
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [hasStarted, secondsRemaining]);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      alert('Please enter your name to start the quiz.');
      return;
    }
    setHasStarted(true);
  };

  const handleSelectAnswer = (questionId: string, answerStr: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answerStr
    }));
  };

  const handleFinalSubmit = async () => {
    if (!quiz || submitting) return;
    setSubmitting(true);

    const answersPayload = quiz.questions.map((q) => ({
      questionId: q.id,
      userAnswer: userAnswers[q.id] || ''
    }));

    const totalTimeTaken = quiz.timeLimitMinutes > 0 && secondsRemaining !== null
      ? quiz.timeLimitMinutes * 60 - secondsRemaining
      : 0;

    try {
      const res = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quizId: quiz.id,
          studentName,
          studentEmail,
          timeTakenSeconds: totalTimeTaken,
          answers: answersPayload
        })
      });

      const data = await res.json();
      if (data.success) {
        router.push(`/quiz/results/${data.data.id}`);
      } else {
        alert(data.error || 'Submission failed.');
        setSubmitting(false);
      }
    } catch (err) {
      console.error('Submission error:', err);
      alert('Network error while submitting quiz.');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
        <div className="text-center space-y-3">
          <span className="inline-block animate-spin text-4xl">⏳</span>
          <p className="text-slate-400 text-sm">Loading Quiz Questions...</p>
        </div>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-md w-full text-center space-y-4">
          <div className="text-rose-400 text-4xl">⚠️</div>
          <h2 className="text-xl font-bold text-white">Quiz Unavailable</h2>
          <p className="text-slate-400 text-sm">{error || 'Invalid quiz code.'}</p>
          <Link
            href="/quiz"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all"
          >
            ← Try Another Code
          </Link>
        </div>
      </div>
    );
  }

  // Pre-quiz Screen
  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-16 px-4 font-sans flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 max-w-lg w-full shadow-2xl space-y-6 relative z-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              QUIZ CODE: {quiz.code}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mt-2">{quiz.title}</h1>
            {quiz.description && <p className="text-slate-400 text-sm">{quiz.description}</p>}
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2 text-xs text-slate-300">
            <div className="flex justify-between">
              <span>Subject:</span>
              <strong className="text-white">{quiz.subject || 'General'}</strong>
            </div>
            <div className="flex justify-between">
              <span>Questions:</span>
              <strong className="text-white">{quiz.questions.length} Questions</strong>
            </div>
            <div className="flex justify-between">
              <span>Time Limit:</span>
              <strong className="text-white">
                {quiz.timeLimitMinutes > 0 ? `${quiz.timeLimitMinutes} Minutes` : 'No Limit'}
              </strong>
            </div>
          </div>

          <form onSubmit={handleStartQuiz} className="space-y-4">
            <div>
              <label htmlFor="studentNameInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Your Full Name *
              </label>
              <input
                id="studentNameInput"
                type="text"
                required
                placeholder="Enter your name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="studentEmailInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Email Address (Optional)
              </label>
              <input
                id="studentEmailInput"
                type="email"
                placeholder="Enter email for scorecard copy"
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-600/25 transition-all text-sm cursor-pointer"
            >
              Start Quiz Assessment →
            </button>
          </form>
        </div>
      </div>
    );
  }

  const currentQ = quiz.questions[currentIndex];
  const totalQ = quiz.questions.length;
  const progressPct = Math.round(((currentIndex + 1) / totalQ) * 100);

  // Format timer
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-12 px-4 sm:px-6 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Top Header with Timer */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex justify-between items-center backdrop-blur-md">
          <div>
            <span className="text-xs text-slate-400 font-mono block">Student: {studentName}</span>
            <span className="text-sm font-bold text-white truncate max-w-xs block">{quiz.title}</span>
          </div>

          {secondsRemaining !== null && (
            <div className={`px-4 py-2 rounded-xl font-mono text-sm font-bold border ${
              secondsRemaining < 120
                ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 animate-pulse'
                : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
            }`}>
              ⏱ {formatTime(secondsRemaining)}
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-400 font-semibold">
            <span>Question {currentIndex + 1} of {totalQ}</span>
            <span>{progressPct}% Completed</span>
          </div>
          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
              Q{currentIndex + 1} • {currentQ.type}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {currentQ.points} {currentQ.points === 1 ? 'Point' : 'Points'}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
            {currentQ.questionText}
          </h2>

          {/* Options Display */}
          <div className="space-y-3 pt-2">
            {(Array.isArray(currentQ.options) ? currentQ.options : []).map((opt: string, i: number) => {
              const isSelected = userAnswers[currentQ.id] === opt;
              return (
                <button
                  key={i}
                  onClick={() => handleSelectAnswer(currentQ.id, opt)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                      : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                      isSelected
                        ? 'border-indigo-400 bg-indigo-500 text-white'
                        : 'border-slate-700 text-slate-500'
                    }`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                  <span className="text-sm sm:text-base font-medium">{opt}</span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center pt-4">
          <button
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="bg-slate-900 hover:bg-slate-800 text-slate-300 px-5 py-2.5 rounded-xl border border-slate-800 disabled:opacity-30 text-xs font-semibold"
          >
            ← Previous
          </button>

          {currentIndex < totalQ - 1 ? (
            <button
              onClick={() => setCurrentIndex((prev) => Math.min(totalQ - 1, prev + 1))}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20"
            >
              Next Question →
            </button>
          ) : (
            <button
              onClick={handleFinalSubmit}
              disabled={submitting}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-emerald-600/30 text-sm cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Evaluating & Submitting...' : 'Submit Final Answers ✓'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
