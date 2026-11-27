'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TeacherLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // If already authenticated, redirect to teacher dashboard
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasCookie = document.cookie
        .split('; ')
        .some((c) => c.startsWith('teacher_session=') && (c.split('=')[1]?.length || 0) > 0);
      const hasLocal = Boolean(localStorage.getItem('teacher_session'));
      if (hasCookie || hasLocal) {
        window.location.href = '/quiz/teacher';
      }
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/quiz/teacher/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!data.success) {
        setError(data.error || 'Invalid email or password.');
        setLoading(false);
        return;
      }

      // Store local session fallback and sync client cookie
      if (typeof window !== 'undefined') {
        const tokenVal = data.token || 'authenticated';
        localStorage.setItem('teacher_session', tokenVal);
        document.cookie = `teacher_session=${encodeURIComponent(tokenVal)}; path=/; max-age=604800; SameSite=Lax`;
        if (data.user?.name) {
          localStorage.setItem('teacher_name', data.user.name);
        }
      }

      window.location.href = '/quiz/teacher';
    } catch (err) {
      setError('Connection error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-16 px-4 font-sans flex items-center justify-center relative overflow-hidden">

      {/* Dynamic Background Glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 max-w-md w-full shadow-2xl space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <Link href="/quiz" className="text-xs text-indigo-400 hover:underline inline-block mb-1">
            ← Back to Quiz Hub
          </Link>
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mx-auto text-2xl">
            🔒
          </div>
          <h1 className="text-2xl font-bold text-white">Teacher Portal Login</h1>
          <p className="text-slate-400 text-xs">
            Enter your teacher credentials to create AI quizzes and view student scores.
          </p>
        </div>

        {/* Demo Hint Banner */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400 space-y-1">
          <span className="font-semibold text-indigo-400 block mb-1">🔑 Demo Teacher Credentials:</span>
          <div className="flex justify-between font-mono">
            <span>Email:</span>
            <strong className="text-slate-200">admin@gmail.com</strong>
          </div>
          <div className="flex justify-between font-mono">
            <span>Password:</span>
            <strong className="text-slate-200">admin@123</strong>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="teacherEmailInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Teacher Email *
            </label>
            <input
              id="teacherEmailInput"
              type="email"
              required
              placeholder="admin@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="teacherPasswordInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Password *
            </label>
            <input
              id="teacherPasswordInput"
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
            />
          </div>

          {error && <p className="text-rose-400 text-xs font-semibold">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-purple-600/25 transition-all text-sm disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Logging in...' : 'Login to Teacher Dashboard →'}
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-400 border-t border-slate-800">
          New Teacher?{' '}
          <Link href="/quiz/teacher/signup" className="text-indigo-400 hover:underline font-semibold">
            Create an account / Sign Up →
          </Link>
        </div>
      </div>
    </div>
  );
}
