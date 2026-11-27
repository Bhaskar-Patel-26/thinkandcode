'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TeacherSignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/quiz/teacher/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });

      const data = await res.json();
      if (!data.success) {
        setError(data.error || 'Failed to register account.');
        setLoading(false);
        return;
      }

      // Store local session fallback and sync client cookie
      if (typeof window !== 'undefined') {
        const tokenVal = data.token || 'authenticated';
        localStorage.setItem('teacher_session', tokenVal);
        document.cookie = `teacher_session=${encodeURIComponent(tokenVal)}; path=/; max-age=604800; SameSite=Lax`;
        if (data.teacher?.name) {
          localStorage.setItem('teacher_name', data.teacher.name);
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
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 max-w-md w-full shadow-2xl space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <Link href="/quiz" className="text-xs text-indigo-400 hover:underline inline-block mb-1">
            ← Back to Quiz Hub
          </Link>
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto text-2xl">
            🎓
          </div>
          <h1 className="text-2xl font-bold text-white">Create Teacher Account</h1>
          <p className="text-slate-400 text-xs">
            Sign up to generate AI-powered quizzes, track student submissions, and auto-grade responses.
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label
              htmlFor="teacherNameInput"
              className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
            >
              Full Name *
            </label>
            <input
              id="teacherNameInput"
              type="text"
              required
              placeholder="e.g. Prof. Rajesh Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="teacherEmailInput"
              className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
            >
              Email Address *
            </label>
            <input
              id="teacherEmailInput"
              type="email"
              required
              placeholder="prof.rajesh@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="teacherPasswordInput"
              className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
            >
              Password (min. 6 characters) *
            </label>
            <input
              id="teacherPasswordInput"
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPasswordInput"
              className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
            >
              Confirm Password *
            </label>
            <input
              id="confirmPasswordInput"
              type="password"
              required
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-purple-600/25 transition-all text-sm disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Creating Account...' : 'Sign Up as Teacher →'}
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-400 border-t border-slate-800">
          Already have a teacher account?{' '}
          <Link href="/quiz/teacher/login" className="text-indigo-400 hover:underline font-semibold">
            Log in here →
          </Link>
        </div>
      </div>
    </div>
  );
}
