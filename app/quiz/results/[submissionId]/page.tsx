'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';

interface AnswerResult {
  id: string;
  userAnswer: string;
  isCorrect: boolean;
  pointsAwarded: number;
  aiFeedback: string | null;
  question: {
    questionText: string;
    type: string;
    options: any;
    correctAnswer: string;
    explanation: string | null;
    points: number;
  };
}

interface SubmissionResultData {
  id: string;
  studentName: string;
  studentEmail: string | null;
  score: number;
  maxScore: number;
  timeTakenSeconds: number;
  submittedAt: string;
  quiz: {
    title: string;
    code: string;
    subject: string;
  };
  answers: AnswerResult[];
}

export default function StudentScorecardPage({
  params
}: {
  params: Promise<{ submissionId: string }>;
}) {
  const { submissionId } = use(params);
  const [result, setResult] = useState<SubmissionResultData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResult();
  }, [submissionId]);

  const fetchResult = async () => {
    try {
      const res = await fetch(`/api/quiz/submission/${submissionId}`);
      const data = await res.json();
      if (!data.success) {
        setError(data.error || 'Failed to fetch scorecard.');
        setLoading(false);
        return;
      }
      setResult(data.data);
    } catch (err) {
      setError('Failed to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
        <div className="text-center space-y-3">
          <span className="inline-block animate-spin text-4xl">🏆</span>
          <p className="text-slate-400 text-sm">Calculating Score & Generating AI Feedback...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-md w-full text-center space-y-4">
          <h2 className="text-xl font-bold text-white">Scorecard Unavailable</h2>
          <p className="text-slate-400 text-sm">{error || 'Result not found.'}</p>
          <Link
            href="/quiz"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl"
          >
            Return to Quiz Portal
          </Link>
        </div>
      </div>
    );
  }

  const scorePct = result.maxScore > 0 ? Math.round((result.score / result.maxScore) * 100) : 0;

  const getPerformanceBadge = (pct: number) => {
    if (pct >= 90) return { label: '🏆 Mastermind Achievement', color: 'from-amber-400 to-yellow-500' };
    if (pct >= 75) return { label: '🌟 Excellent Work', color: 'from-emerald-400 to-teal-500' };
    if (pct >= 50) return { label: '👍 Good Effort', color: 'from-indigo-400 to-violet-500' };
    return { label: '📚 Keep Practicing', color: 'from-slate-400 to-indigo-400' };
  };

  const badge = getPerformanceBadge(scorePct);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-16 px-4 sm:px-6 font-sans relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {/* Score Card Hero */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl text-center space-y-6">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r ${badge.color} text-slate-950 shadow-md`}>
            {badge.label}
          </span>

          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{result.quiz.title}</h1>
            <p className="text-slate-400 text-sm mt-1">Student: <strong className="text-slate-200">{result.studentName}</strong></p>
          </div>

          <div className="inline-flex items-center justify-center p-6 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-inner my-2">
            <div className="text-center">
              <span className="text-5xl sm:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 font-mono">
                {scorePct}%
              </span>
              <span className="block text-xs font-mono text-slate-400 mt-2">
                Score: {result.score} / {result.maxScore} Total Points
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-6 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
            <div>
              <span className="block text-slate-500">Quiz Code</span>
              <strong className="text-indigo-400 font-mono">{result.quiz.code}</strong>
            </div>
            <div>
              <span className="block text-slate-500">Time Spent</span>
              <strong className="text-slate-200 font-mono">
                {Math.floor(result.timeTakenSeconds / 60)}m {result.timeTakenSeconds % 60}s
              </strong>
            </div>
            <div>
              <span className="block text-slate-500">Submitted</span>
              <strong className="text-slate-200">{new Date(result.submittedAt).toLocaleDateString()}</strong>
            </div>
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center justify-between">
            <span>Question Review & Explanations</span>
            <span className="text-xs text-slate-400 font-normal">
              {result.answers.filter((a) => a.isCorrect).length} of {result.answers.length} Correct
            </span>
          </h2>

          <div className="space-y-4">
            {result.answers.map((ans, idx) => (
              <div
                key={ans.id}
                className={`bg-slate-900/80 border rounded-3xl p-6 space-y-4 transition-all ${
                  ans.isCorrect
                    ? 'border-emerald-500/30 bg-emerald-950/10'
                    : 'border-rose-500/30 bg-rose-950/10'
                }`}
              >
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400">Question {idx + 1}</span>
                  <span
                    className={`font-bold px-3 py-1 rounded-full border ${
                      ans.isCorrect
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    }`}
                  >
                    {ans.isCorrect ? '✓ Correct' : '✕ Incorrect'} ({ans.pointsAwarded} / {ans.question.points} pts)
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white">{ans.question.questionText}</h3>

                <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Your Answer:</span>
                    <span className={`font-semibold ${ans.isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {ans.userAnswer || '(No answer provided)'}
                    </span>
                  </div>

                  {!ans.isCorrect && (
                    <div className="pt-1 border-t border-slate-800/60">
                      <span className="text-slate-400 block mb-0.5">Correct Answer:</span>
                      <span className="font-semibold text-emerald-400">{ans.question.correctAnswer}</span>
                    </div>
                  )}

                  {ans.aiFeedback && (
                    <div className="pt-2 border-t border-slate-800/60 text-indigo-300">
                      <strong className="block text-indigo-400 mb-0.5">🤖 AI Evaluation Feedback:</strong>
                      <p className="italic leading-relaxed">{ans.aiFeedback}</p>
                    </div>
                  )}
                </div>

                {ans.question.explanation && (
                  <div className="text-xs text-slate-400 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
                    <strong className="text-slate-300">Explanation: </strong>
                    {ans.question.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
          <Link
            href="/quiz"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-indigo-600/25 text-center text-sm"
          >
            Take Another Quiz →
          </Link>
          <Link
            href="/quiz/teacher"
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3.5 px-8 rounded-xl text-center text-sm border border-slate-700"
          >
            Open Teacher Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
