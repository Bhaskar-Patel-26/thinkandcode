'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface QuestionDraft {
  id?: string;
  questionText: string;
  type: 'MCQ' | 'TRUE_FALSE';
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export default function EditQuizPage({
  params
}: {
  params: Promise<{ quizId: string }>;
}) {
  const { quizId } = use(params);
  const router = useRouter();

  // Auth protection
  useEffect(() => {
    const hasCookie = document.cookie
      .split('; ')
      .some((c) => c.startsWith('teacher_session=') && (c.split('=')[1]?.length || 0) > 0);
    const hasLocal = typeof window !== 'undefined' && Boolean(localStorage.getItem('teacher_session'));

    const isAuthenticated = hasCookie || hasLocal;

    if (!isAuthenticated) {
      window.location.href = '/quiz/teacher/login';
    }
  }, [router]);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  // Quiz Settings State
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(0);
  const [isPublished, setIsPublished] = useState(true);

  // Questions State
  const [questions, setQuestions] = useState<QuestionDraft[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    fetchQuiz();
  }, [quizId]);

  const fetchQuiz = async () => {
    try {
      const res = await fetch(`/api/quiz/${quizId}`);
      const data = await res.json();
      if (!data.success) {
        setLoadError(data.error || 'Failed to load quiz details.');
        setLoading(false);
        return;
      }

      const q = data.data;
      setCode(q.code);
      setTitle(q.title || '');
      setDescription(q.description || '');
      setSubject(q.subject || '');
      setDifficulty(q.difficulty || 'Medium');
      setTimeLimitMinutes(q.timeLimitMinutes || 0);
      setIsPublished(q.isPublished ?? true);

      // Populate questions
      const formattedQ = (q.questions || []).map((item: any) => ({
        id: item.id,
        questionText: item.questionText,
        type: item.type === 'TRUE_FALSE' ? 'TRUE_FALSE' : 'MCQ',
        options: Array.isArray(item.options) ? item.options : ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: item.correctAnswer || '',
        explanation: item.explanation || '',
        points: item.points || 1
      }));

      setQuestions(formattedQ);
    } catch (err) {
      setLoadError('Failed to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  // Question editing helpers
  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      {
        questionText: 'New Question Text',
        type: 'MCQ',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 'Option A',
        explanation: '',
        points: 1
      }
    ]);
  };

  const updateQuestion = (index: number, field: keyof QuestionDraft, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const updateOption = (qIdx: number, optIdx: number, val: string) => {
    setQuestions((prev) => {
      const updated = [...prev];
      const targetQ = { ...updated[qIdx] };
      const oldVal = targetQ.options[optIdx];
      const opts = [...targetQ.options];
      opts[optIdx] = val;
      targetQ.options = opts;

      if (targetQ.correctAnswer === oldVal || !opts.includes(targetQ.correctAnswer)) {
        if (targetQ.correctAnswer === oldVal) {
          targetQ.correctAnswer = val;
        }
      }
      updated[qIdx] = targetQ;
      return updated;
    });
  };

  const changeQuestionType = (idx: number, newType: 'MCQ' | 'TRUE_FALSE') => {
    setQuestions((prev) => {
      const updated = [...prev];
      if (newType === 'TRUE_FALSE') {
        updated[idx] = {
          ...updated[idx],
          type: 'TRUE_FALSE',
          options: ['True', 'False'],
          correctAnswer: 'True'
        };
      } else {
        updated[idx] = {
          ...updated[idx],
          type: 'MCQ',
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctAnswer: 'Option A'
        };
      }
      return updated;
    });
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  // Save changes
  const handleSaveChanges = async () => {
    setSaveError('');

    if (!title.trim()) {
      setSaveError('Quiz title is required.');
      return;
    }
    if (questions.length === 0) {
      setSaveError('At least 1 question is required.');
      return;
    }

    // Validate each question
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText || !q.questionText.trim()) {
        setSaveError(`Question ${i + 1} is missing question text.`);
        return;
      }
      if (q.type === 'MCQ') {
        const emptyOptIndex = q.options.findIndex((opt) => !opt || !opt.trim());
        if (emptyOptIndex !== -1) {
          setSaveError(`Question ${i + 1}: Option ${emptyOptIndex + 1} is empty. Please fill in all options.`);
          return;
        }
      }
    }

    const sanitizedQuestions = questions.map((q, idx) => {
      let finalCorrect = q.correctAnswer;
      if (q.type === 'TRUE_FALSE') {
        if (!['True', 'False'].includes(finalCorrect)) {
          finalCorrect = 'True';
        }
      } else {
        if (!q.options.includes(finalCorrect)) {
          finalCorrect = q.options[0] || 'Option A';
        }
      }

      return {
        ...q,
        questionText: q.questionText.trim(),
        correctAnswer: finalCorrect,
        order: idx
      };
    });

    setSaving(true);

    try {
      const localToken = typeof window !== 'undefined' ? localStorage.getItem('teacher_session') : null;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(localToken ? { Authorization: `Bearer ${localToken}` } : {})
      };

      const res = await fetch(`/api/quiz/${quizId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          subject: subject.trim() || 'General',
          difficulty,
          timeLimitMinutes: Number(timeLimitMinutes) || 0,
          isPublished,
          questions: sanitizedQuestions
        })
      });

      const data = await res.json();
      if (!data.success) {
        setSaveError(data.error || 'Failed to update quiz.');
        setSaving(false);
        return;
      }

      router.push(`/quiz/teacher/${quizId}`);
    } catch (err) {
      setSaveError('Network error while saving changes.');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
        <div className="text-center space-y-3">
          <span className="inline-block animate-spin text-3xl">⏳</span>
          <p className="text-slate-400 text-sm">Loading Quiz Data for Editing...</p>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-12 px-6 flex flex-col items-center justify-center text-center font-sans">
        <h1 className="text-2xl font-bold text-white mb-2">Error Loading Quiz</h1>
        <p className="text-slate-400 text-sm mb-4">{loadError}</p>
        <Link href="/quiz/teacher" className="text-indigo-400 text-sm hover:underline">
          ← Return to Teacher Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-12 px-4 sm:px-8 font-sans">

      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
          <div>
            <Link href={`/quiz/teacher/${quizId}`} className="text-xs text-indigo-400 hover:underline mb-1 inline-block">
              ← Back to Quiz Analytics
            </Link>
            <h1 className="text-3xl font-bold text-white tracking-tight">Edit Quiz</h1>
          </div>

          <div className="bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 flex items-center gap-3">
            <span className="text-xs text-slate-400 font-mono">Quiz Code:</span>
            <span className="text-base font-mono font-extrabold text-indigo-400">{code}</span>
          </div>
        </div>

        {/* General Quiz Settings */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h2 className="text-xl font-bold text-white">Quiz Details & Settings</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="quizTitleInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Quiz Title *
              </label>
              <input
                id="quizTitleInput"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="quizSubjectInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Subject
              </label>
              <input
                id="quizSubjectInput"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="quizDescInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Description / Instructions
            </label>
            <textarea
              id="quizDescInput"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 text-white text-sm p-4 rounded-xl outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label htmlFor="difficultySelect" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Difficulty
              </label>
              <select
                id="difficultySelect"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div>
              <label htmlFor="timeLimitInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Time Limit (Minutes) - 0 = Unlimited
              </label>
              <input
                id="timeLimitInput"
                type="number"
                min="0"
                max="180"
                value={timeLimitMinutes}
                onChange={(e) => setTimeLimitMinutes(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="publishedCheck"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
              <label htmlFor="publishedCheck" className="text-sm font-semibold text-slate-200 cursor-pointer">
                Quiz Published & Active
              </label>
            </div>
          </div>
        </div>

        {/* Questions Editor */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">
              Questions ({questions.length})
            </h2>
            <button
              onClick={handleAddQuestion}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2 rounded-xl border border-slate-700 flex items-center gap-2 cursor-pointer"
            >
              <span>+ Add Question</span>
            </button>
          </div>

          {questions.length === 0 ? (
            <div className="bg-slate-900/40 border border-slate-800 border-dashed rounded-3xl p-12 text-center text-slate-400">
              <p className="text-sm">No questions in this quiz.</p>
              <button
                onClick={handleAddQuestion}
                className="mt-2 text-indigo-400 text-xs font-semibold hover:underline"
              >
                + Add a question now
              </button>
            </div>
          ) : (
            questions.map((q, idx) => (
              <div
                key={idx}
                className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-lg hover:border-slate-700 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
                    Question {idx + 1}
                  </span>
                  <div className="flex items-center gap-3">
                    <select
                      value={q.type}
                      onChange={(e) => updateQuestion(idx, 'type', e.target.value)}
                      className="bg-slate-950 border border-slate-800 text-xs text-slate-300 px-3 py-1.5 rounded-lg outline-none"
                    >
                      <option value="MCQ">Multiple Choice</option>
                      <option value="TRUE_FALSE">True / False</option>
                    </select>

                    <button
                      onClick={() => removeQuestion(idx)}
                      className="text-rose-400 hover:text-rose-300 text-xs font-semibold px-2 py-1 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg border border-rose-500/20 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Question Text</label>
                  <input
                    type="text"
                    value={q.questionText}
                    onChange={(e) => updateQuestion(idx, 'questionText', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-2.5 rounded-xl outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Question Type Options */}
                {q.type === 'MCQ' && (
                  <div className="space-y-3 pt-2">
                    <label className="block text-xs font-semibold text-slate-400">Options & Correct Answer</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {q.options.map((opt, optIdx) => (
                        <div key={optIdx} className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
                          <input
                            type="radio"
                            name={`correct-${idx}`}
                            checked={q.correctAnswer === opt}
                            onChange={() => updateQuestion(idx, 'correctAnswer', opt)}
                            className="accent-indigo-500 w-4 h-4 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) => updateOption(idx, optIdx, e.target.value)}
                            className="w-full bg-transparent text-sm text-slate-200 outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {q.type === 'TRUE_FALSE' && (
                  <div className="pt-2">
                    <label className="block text-xs font-semibold text-slate-400 mb-2">Select Correct Choice</label>
                    <div className="flex gap-4">
                      {['True', 'False'].map((tf) => (
                        <label key={tf} className="flex items-center gap-2 cursor-pointer bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-sm">
                          <input
                            type="radio"
                            name={`tf-${idx}`}
                            checked={q.correctAnswer.toLowerCase() === tf.toLowerCase()}
                            onChange={() => {
                              updateQuestion(idx, 'correctAnswer', tf);
                              updateQuestion(idx, 'options', ['True', 'False']);
                            }}
                            className="accent-indigo-500"
                          />
                          <span>{tf}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Explanation for Answer</label>
                  <input
                    type="text"
                    value={q.explanation}
                    onChange={(e) => updateQuestion(idx, 'explanation', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Save Bar */}
        {saveError && <p className="text-rose-400 text-sm font-semibold">{saveError}</p>}

        <div className="pt-6 border-t border-slate-800 flex justify-end gap-4">
          <Link
            href={`/quiz/teacher/${quizId}`}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-6 py-3 rounded-xl text-sm"
          >
            Cancel
          </Link>
          <button
            onClick={handleSaveChanges}
            disabled={saving}
            className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-indigo-600/25 disabled:opacity-50 text-sm cursor-pointer"
          >
            {saving ? 'Updating Quiz...' : 'Save & Update Quiz ✓'}
          </button>
        </div>
      </div>
    </div>
  );
}
