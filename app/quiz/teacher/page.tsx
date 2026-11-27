'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface QuizItem {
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
  _count: {
    submissions: number;
  };
}

export default function TeacherDashboard() {
  const [quizzes, setQuizzes] = useState<QuizItem[]>([]);
  const [teacher, setTeacher] = useState<{ id: string; name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const hasCookie = document.cookie
      .split('; ')
      .some((c) => c.startsWith('teacher_session=') && (c.split('=')[1]?.length || 0) > 0);
    const hasLocal = typeof window !== 'undefined' && Boolean(localStorage.getItem('teacher_session'));

    const isAuthenticated = hasCookie || hasLocal;

    if (!isAuthenticated) {
      router.push('/quiz/teacher/login');
      return;
    }

    // Try loading cached name from localStorage
    if (typeof window !== 'undefined') {
      const savedName = localStorage.getItem('teacher_name');
      if (savedName) {
        setTeacher({ id: '', name: savedName, email: '' });
      }
    }

    const localToken = typeof window !== 'undefined' ? localStorage.getItem('teacher_session') : null;
    const authHeaders: Record<string, string> = localToken ? { Authorization: `Bearer ${localToken}` } : {};

    // Fetch teacher profile
    fetch('/api/quiz/teacher/me', { headers: authHeaders })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.teacher) {
          setTeacher(data.teacher);
          if (typeof window !== 'undefined' && data.teacher.name) {
            localStorage.setItem('teacher_name', data.teacher.name);
          }
        }
      })
      .catch(() => {});

    fetchQuizzes(authHeaders);
  }, [router]);

  const handleLogout = () => {
    document.cookie = 'teacher_session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    if (typeof window !== 'undefined') {
      localStorage.removeItem('teacher_session');
      localStorage.removeItem('teacher_name');
    }
    window.location.href = '/quiz/teacher/login';
  };

  const fetchQuizzes = async (headers?: Record<string, string>) => {
    try {
      const localToken = typeof window !== 'undefined' ? localStorage.getItem('teacher_session') : null;
      const finalHeaders = headers || (localToken ? { Authorization: `Bearer ${localToken}` } : {});
      const res = await fetch('/api/quiz', { headers: finalHeaders });
      const data = await res.json();
      if (data.success) {
        setQuizzes(data.data);
      }
    } catch (err) {
      console.error('Failed to load quizzes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePublish = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/quiz/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !currentStatus })
      });
      const data = await res.json();
      if (data.success) {
        setQuizzes((prev) =>
          prev.map((q) => (q.id === id ? { ...q, isPublished: !currentStatus } : q))
        );
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      const res = await fetch(`/api/quiz/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setQuizzes((prev) => prev.filter((q) => q.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete quiz:', err);
    }
  };

  const copyToClipboard = (text: string, code: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredQuizzes = quizzes.filter(
    (q) =>
      q.title.toLowerCase().includes(search.toLowerCase()) ||
      q.code.toLowerCase().includes(search.toLowerCase()) ||
      (q.subject && q.subject.toLowerCase().includes(search.toLowerCase()))
  );

  const totalSubmissions = quizzes.reduce((acc, q) => acc + (q._count?.submissions || 0), 0);
  const activeQuizzesCount = quizzes.filter((q) => q.isPublished).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-12 px-4 sm:px-8 font-sans">

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link href="/quiz" className="text-xs text-indigo-400 hover:underline">
                ← Back to Quiz Portal
              </Link>
              {teacher?.email && (
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  {teacher.email}
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              {teacher?.name ? `Welcome, ${teacher.name}` : 'Teacher Dashboard'}
            </h1>
            <p className="text-slate-400 text-sm">
              Manage your AI-generated quizzes, view class submissions, and share quiz codes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/quiz/teacher/create?mode=bulk"
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold px-4 py-3 rounded-xl border border-slate-700 flex items-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <span>📋 Quick Text Import</span>
            </Link>
            <Link
              href="/quiz/teacher/create"
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-lg shadow-indigo-600/25 flex items-center gap-2 transition-all"
            >
              <span>✨ Create AI Quiz</span>
            </Link>
            <button
              onClick={handleLogout}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold px-4 py-3 rounded-xl border border-slate-700 transition-all cursor-pointer"
            >
              Logout 🔒
            </button>
          </div>

        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Quizzes</span>
            <div className="text-3xl font-bold text-white mt-2">{quizzes.length}</div>
            <span className="text-xs text-slate-500 mt-1 block">{activeQuizzesCount} currently active</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Submissions</span>
            <div className="text-3xl font-bold text-indigo-400 mt-2">{totalSubmissions}</div>
            <span className="text-xs text-slate-500 mt-1 block">Student completed assessments</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Active Access Codes</span>
            <div className="text-3xl font-bold text-emerald-400 mt-2">{activeQuizzesCount}</div>
            <span className="text-xs text-slate-500 mt-1 block">Ready for student access</span>
          </div>
        </div>

        {/* Quiz List Table */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl shadow-xl overflow-hidden">
          <div className="p-6 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl font-bold text-white">Created Quizzes</h2>
            <div className="w-full sm:w-72">
              <input
                type="text"
                placeholder="Search quiz title or code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm px-4 py-2.5 rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-500 text-sm">
              <span className="inline-block animate-spin text-2xl mb-2">⏳</span>
              <p>Loading quizzes...</p>
            </div>
          ) : filteredQuizzes.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-slate-400 text-base mb-4">No quizzes found.</p>
              <Link
                href="/quiz/teacher/create"
                className="inline-flex items-center gap-2 text-indigo-400 font-semibold hover:underline text-sm"
              >
                <span>✨ Create your first AI quiz now</span>
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-950/60 text-xs uppercase text-slate-400 font-mono border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-4">Quiz Access Code</th>
                    <th className="px-6 py-4">Title & Subject</th>
                    <th className="px-6 py-4">Questions</th>
                    <th className="px-6 py-4">Submissions</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredQuizzes.map((quiz) => (
                    <tr key={quiz.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20 text-xs">
                            {quiz.code}
                          </span>
                          <button
                            onClick={() => copyToClipboard(quiz.code, quiz.code)}
                            className="text-slate-400 hover:text-white text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors"
                            title="Copy Quiz Code"
                          >
                            {copiedCode === quiz.code ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-white">{quiz.title}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                          <span className="text-purple-400">{quiz.subject || 'General'}</span>
                          <span>•</span>
                          <span>{quiz.difficulty}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="bg-slate-800 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-full">
                          {quiz.questions?.length || 0} Questions
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-indigo-300 font-bold">
                          {quiz._count?.submissions || 0}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleTogglePublish(quiz.id, quiz.isPublished)}
                          className={`text-xs px-3 py-1 rounded-full font-semibold border transition-all cursor-pointer ${
                            quiz.isPublished
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
                              : 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20'
                          }`}
                        >
                          {quiz.isPublished ? '● Published' : '○ Draft'}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right space-x-2">
                        <Link
                          href={`/quiz/teacher/edit/${quiz.id}`}
                          className="bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 px-3 py-1.5 rounded-lg text-xs font-medium border border-indigo-500/30 transition-colors"
                        >
                          Edit ✏️
                        </Link>
                        <Link
                          href={`/quiz/teacher/${quiz.id}`}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                        >
                          Results 📊
                        </Link>
                        <button
                          onClick={() => handleDelete(quiz.id, quiz.title)}
                          className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 px-3 py-1.5 rounded-lg text-xs font-medium border border-rose-500/20 transition-colors"
                        >
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
