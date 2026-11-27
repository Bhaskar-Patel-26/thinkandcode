'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SubmissionAnswer {
  id: string;
  questionId: string;
  userAnswer: string;
  isCorrect: boolean;
  pointsAwarded: number;
  aiFeedback: string;
  question: {
    questionText: string;
    correctAnswer: string;
    points: number;
  };
}

interface SubmissionItem {
  id: string;
  studentName: string;
  studentEmail: string | null;
  score: number;
  maxScore: number;
  timeTakenSeconds: number;
  submittedAt: string;
  answers: SubmissionAnswer[];
}

interface QuizDetail {
  id: string;
  code: string;
  title: string;
  description: string;
  subject: string;
  difficulty: string;
  timeLimitMinutes: number;
  isPublished: boolean;
  createdAt: string;
  questions: any[];
  submissions: SubmissionItem[];
}

export default function TeacherQuizDetailPage({
  params
}: {
  params: Promise<{ quizId: string }>;
}) {
  const { quizId } = use(params);
  const router = useRouter();
  const [quiz, setQuiz] = useState<QuizDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'SUBMISSIONS' | 'QUESTIONS'>('SUBMISSIONS');
  const [selectedSubmission, setSelectedSubmission] = useState<SubmissionItem | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const hasCookie = document.cookie
      .split('; ')
      .some((c) => c.startsWith('teacher_session=') && (c.split('=')[1]?.length || 0) > 0);
    const hasLocal = typeof window !== 'undefined' && Boolean(localStorage.getItem('teacher_session'));

    const isAuthenticated = hasCookie || hasLocal;

    if (!isAuthenticated) {
      window.location.href = '/quiz/teacher/login';
      return;
    }

    fetchQuiz();
  }, [quizId, router]);


  const fetchQuiz = async () => {
    try {
      const localToken = typeof window !== 'undefined' ? localStorage.getItem('teacher_session') : null;
      const headers: Record<string, string> = localToken ? { Authorization: `Bearer ${localToken}` } : {};
      const res = await fetch(`/api/quiz/${quizId}`, { headers });
      const data = await res.json();
      if (data.success) {
        setQuiz(data.data);
      }
    } catch (err) {
      console.error('Failed to load quiz details:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyCode = () => {
    if (!quiz) return;
    navigator.clipboard.writeText(quiz.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <span className="inline-block animate-spin text-3xl">⏳</span>
          <p className="text-slate-400 text-sm">Loading Quiz Analytics...</p>
        </div>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-12 px-6 flex flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold text-white mb-2">Quiz Not Found</h1>
        <Link href="/quiz/teacher" className="text-indigo-400 text-sm hover:underline">
          ← Return to Dashboard
        </Link>
      </div>
    );
  }

  const totalSubmissions = quiz.submissions.length;
  const avgScorePct =
    totalSubmissions > 0
      ? (
          quiz.submissions.reduce(
            (acc, s) => acc + (s.maxScore > 0 ? (s.score / s.maxScore) * 100 : 0),
            0
          ) / totalSubmissions
        ).toFixed(1)
      : '0.0';

  const maxScoreAchieved =
    totalSubmissions > 0
      ? Math.max(
          ...quiz.submissions.map((s) => (s.maxScore > 0 ? (s.score / s.maxScore) * 100 : 0))
        ).toFixed(0)
      : '0';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-12 px-4 sm:px-8 font-sans">

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <Link href="/quiz/teacher" className="text-xs text-indigo-400 hover:underline mb-1 inline-block">
                ← Back to Teacher Dashboard
              </Link>
              <h1 className="text-3xl font-bold text-white">{quiz.title}</h1>
              {quiz.description && <p className="text-slate-400 text-sm mt-1">{quiz.description}</p>}
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/quiz/teacher/edit/${quiz.id}`}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-1.5"
              >
                <span>Edit Quiz ✏️</span>
              </Link>
              <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                <div>
                  <span className="text-xs text-slate-500 uppercase font-mono block">Access Code</span>
                  <span className="text-lg font-mono font-extrabold text-indigo-400">{quiz.code}</span>
                </div>
                <button
                  onClick={copyCode}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-all cursor-pointer"
                >
                  {copied ? 'Copied! ✓' : 'Copy Code'}
                </button>
              </div>
            </div>

          </div>

          <div className="flex flex-wrap gap-3 text-xs pt-2">
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">
              Subject: <strong className="text-white">{quiz.subject || 'General'}</strong>
            </span>
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">
              Difficulty: <strong className="text-white">{quiz.difficulty}</strong>
            </span>
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">
              Time Limit:{' '}
              <strong className="text-white">
                {quiz.timeLimitMinutes > 0 ? `${quiz.timeLimitMinutes} Mins` : 'Unlimited'}
              </strong>
            </span>
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">
              Questions: <strong className="text-white">{quiz.questions.length}</strong>
            </span>
          </div>
        </div>

        {/* Analytics Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <span className="text-slate-400 text-xs font-semibold uppercase">Total Completed</span>
            <div className="text-3xl font-bold text-white mt-2">{totalSubmissions}</div>
            <span className="text-xs text-slate-500 mt-1 block">Student responses</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <span className="text-slate-400 text-xs font-semibold uppercase">Class Average Score</span>
            <div className="text-3xl font-bold text-indigo-400 mt-2">{avgScorePct}%</div>
            <span className="text-xs text-slate-500 mt-1 block">Across all submissions</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <span className="text-slate-400 text-xs font-semibold uppercase">Highest Score</span>
            <div className="text-3xl font-bold text-emerald-400 mt-2">{maxScoreAchieved}%</div>
            <span className="text-xs text-slate-500 mt-1 block">Top score recorded</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 text-sm font-semibold gap-6">
          <button
            onClick={() => setActiveTab('SUBMISSIONS')}
            className={`pb-3 border-b-2 transition-all ${
              activeTab === 'SUBMISSIONS'
                ? 'border-indigo-500 text-indigo-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Student Submissions ({quiz.submissions.length})
          </button>
          <button
            onClick={() => setActiveTab('QUESTIONS')}
            className={`pb-3 border-b-2 transition-all ${
              activeTab === 'QUESTIONS'
                ? 'border-indigo-500 text-indigo-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Questions & Answer Key ({quiz.questions.length})
          </button>
        </div>

        {/* Submissions Tab */}
        {activeTab === 'SUBMISSIONS' && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
            {quiz.submissions.length === 0 ? (
              <div className="p-12 text-center text-slate-400">
                <p className="text-base mb-1">No student submissions yet.</p>
                <p className="text-xs text-slate-500">
                  Share quiz access code <strong className="text-indigo-400 font-mono">{quiz.code}</strong> with your students!
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950 text-xs uppercase text-slate-400 font-mono border-b border-slate-800">
                    <tr>
                      <th className="px-6 py-4">Student Name</th>
                      <th className="px-6 py-4">Score</th>
                      <th className="px-6 py-4">Percentage</th>
                      <th className="px-6 py-4">Time Taken</th>
                      <th className="px-6 py-4">Submitted At</th>
                      <th className="px-6 py-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {quiz.submissions.map((sub) => {
                      const pct = sub.maxScore > 0 ? Math.round((sub.score / sub.maxScore) * 100) : 0;
                      return (
                        <tr key={sub.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="px-6 py-4 font-semibold text-white">
                            {sub.studentName}
                            {sub.studentEmail && (
                              <span className="block text-xs text-slate-500 font-normal">{sub.studentEmail}</span>
                            )}
                          </td>
                          <td className="px-6 py-4 font-mono font-bold text-slate-200">
                            {sub.score} / {sub.maxScore}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                                pct >= 80
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : pct >= 60
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              }`}
                            >
                              {pct}%
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs font-mono text-slate-400">
                            {Math.floor(sub.timeTakenSeconds / 60)}m {sub.timeTakenSeconds % 60}s
                          </td>
                          <td className="px-6 py-4 text-xs text-slate-400">
                            {new Date(sub.submittedAt).toLocaleDateString()} {new Date(sub.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => setSelectedSubmission(sub)}
                              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-1.5 rounded-lg border border-slate-700"
                            >
                              View Answers
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Questions Tab */}
        {activeTab === 'QUESTIONS' && (
          <div className="space-y-4">
            {quiz.questions.map((q, i) => (
              <div key={q.id} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>Question {i + 1} ({q.type})</span>
                  <span>{q.points} Points</span>
                </div>
                <h3 className="text-base font-semibold text-white">{q.questionText}</h3>
                <div className="text-xs text-emerald-400 font-mono bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                  <strong>Correct Answer:</strong> {q.correctAnswer}
                </div>
                {q.explanation && (
                  <p className="text-xs text-slate-400 pt-1">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Student Submission Answer Modal */}
        {selectedSubmission && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-6 shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedSubmission.studentName}'s Answers
                  </h3>
                  <p className="text-xs text-slate-400">
                    Score: {selectedSubmission.score} / {selectedSubmission.maxScore} (
                    {Math.round((selectedSubmission.score / selectedSubmission.maxScore) * 100)}%)
                  </p>
                </div>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="text-slate-400 hover:text-white text-lg px-2"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {selectedSubmission.answers.map((ans, i) => (
                  <div key={ans.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Question {i + 1}</span>
                      <span className={ans.isCorrect ? 'text-emerald-400' : 'text-rose-400'}>
                        {ans.isCorrect ? '✓ Correct' : '✕ Incorrect'} ({ans.pointsAwarded} pts)
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white">{ans.question.questionText}</p>

                    <div className="text-xs space-y-1 pt-1">
                      <p className="text-slate-300">
                        <strong>Student Answer:</strong> {ans.userAnswer || 'No response'}
                      </p>
                      <p className="text-emerald-400">
                        <strong>Correct Answer:</strong> {ans.question.correctAnswer}
                      </p>
                      {ans.aiFeedback && (
                        <p className="text-indigo-300 bg-indigo-500/10 p-2 rounded-lg border border-indigo-500/20">
                          <strong>AI Feedback:</strong> {ans.aiFeedback}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
