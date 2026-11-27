'use client';

import React, { useState } from 'react';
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

export default function CreateQuizPage() {
  const router = useRouter();

  React.useEffect(() => {
    const hasCookie = document.cookie
      .split('; ')
      .some((c) => c.startsWith('teacher_session=') && (c.split('=')[1]?.length || 0) > 0);
    const hasLocal = typeof window !== 'undefined' && Boolean(localStorage.getItem('teacher_session'));

    const isAuthenticated = hasCookie || hasLocal;

    if (!isAuthenticated) {
      window.location.href = '/quiz/teacher/login';
      return;
    }

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const initialTopic = params.get('topic');
      if (initialTopic) {
        setTopic(initialTopic);
        setTitle(`${initialTopic} Quiz`);
      }
    }
  }, [router]);

  // Mode Selection
  const [activeTab, setActiveTab] = useState<'AI' | 'MANUAL'>('AI');

  // AI Generator Form State
  const [topic, setTopic] = useState('');
  const [gradeLevel, setGradeLevel] = useState('High School / College');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [questionCount, setQuestionCount] = useState(5);
  const [sourceText, setSourceText] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<('MCQ' | 'TRUE_FALSE')[]>(['MCQ', 'TRUE_FALSE']);
  const [generating, setGenerating] = useState(false);
  const [aiError, setAiError] = useState('');

  // General Quiz Settings
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(0);
  const [isPublished, setIsPublished] = useState(true);

  // Questions Draft List
  const [questions, setQuestions] = useState<QuestionDraft[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const handleSwitchTab = (tab: 'AI' | 'MANUAL') => {
    setActiveTab(tab);
    if (tab === 'MANUAL' && questions.length === 0) {
      handleAddManualQuestion();
    }
  };

  // Handle AI Quiz Generation
  const handleGenerateAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setAiError('Please enter a topic for the quiz.');
      return;
    }

    setAiError('');
    setGenerating(true);

    try {
      const res = await fetch('/api/quiz/generate-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          gradeLevel,
          difficulty,
          questionCount,
          sourceText,
          questionTypes: selectedTypes
        })
      });

      const data = await res.json();
      if (!data.success) {
        setAiError(data.error || 'Failed to generate quiz with AI.');
        setGenerating(false);
        return;
      }

      const generated = data.data;
      setTitle(generated.title || `Quiz on ${topic}`);
      setDescription(generated.description || '');
      setSubject(generated.subject || topic);
      setQuestions(generated.questions || []);
    } catch (err) {
      setAiError('Failed to communicate with AI server. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  // Type toggle check for AI
  const toggleQuestionType = (type: 'MCQ' | 'TRUE_FALSE') => {
    if (selectedTypes.includes(type)) {
      if (selectedTypes.length > 1) {
        setSelectedTypes(selectedTypes.filter((t) => t !== type));
      }
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  // Add Manual Question
  const handleAddManualQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        questionText: '',
        type: 'MCQ',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 'Option A',
        explanation: '',
        points: 1
      }
    ]);
  };

  // Switch question type (MCQ <-> TRUE_FALSE)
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

  // Update specific question field
  const updateQuestion = (index: number, field: keyof QuestionDraft, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  // Update option string for an MCQ question and keep correctAnswer synchronized
  const updateOption = (qIdx: number, optIdx: number, val: string) => {
    setQuestions((prev) => {
      const updated = [...prev];
      const targetQ = { ...updated[qIdx] };
      const oldVal = targetQ.options[optIdx];
      const opts = [...targetQ.options];
      opts[optIdx] = val;
      targetQ.options = opts;

      // Keep correctAnswer in sync if user edited the currently selected correct option
      if (targetQ.correctAnswer === oldVal || !opts.includes(targetQ.correctAnswer)) {
        if (targetQ.correctAnswer === oldVal) {
          targetQ.correctAnswer = val;
        }
      }
      updated[qIdx] = targetQ;
      return updated;
    });
  };

  const addOption = (qIdx: number) => {
    setQuestions((prev) => {
      const updated = [...prev];
      const targetQ = { ...updated[qIdx] };
      if (targetQ.options.length < 6) {
        const nextChar = String.fromCharCode(65 + targetQ.options.length);
        targetQ.options = [...targetQ.options, `Option ${nextChar}`];
        updated[qIdx] = targetQ;
      }
      return updated;
    });
  };

  const removeOption = (qIdx: number, optIdx: number) => {
    setQuestions((prev) => {
      const updated = [...prev];
      const targetQ = { ...updated[qIdx] };
      if (targetQ.options.length > 2) {
        const removedVal = targetQ.options[optIdx];
        const newOpts = targetQ.options.filter((_, i) => i !== optIdx);
        targetQ.options = newOpts;
        if (targetQ.correctAnswer === removedVal || !newOpts.includes(targetQ.correctAnswer)) {
          targetQ.correctAnswer = newOpts[0];
        }
        updated[qIdx] = targetQ;
      }
      return updated;
    });
  };

  // Remove Question
  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  // Save Quiz to Database
  const handleSaveQuiz = async () => {
    setSaveError('');

    if (!title.trim()) {
      setSaveError('Quiz title is required.');
      return;
    }
    if (questions.length === 0) {
      setSaveError('At least 1 question is required to save quiz. Click "+ Add Question" below.');
      return;
    }

    // Validate each question
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText || !q.questionText.trim()) {
        setSaveError(`Question ${i + 1} has empty question text. Please provide question details.`);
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

    // Sanitize question data before sending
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

      const res = await fetch('/api/quiz', {
        method: 'POST',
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
        setSaveError(data.error || 'Failed to save quiz.');
        setSaving(false);
        return;
      }

      router.push(`/quiz/teacher/${data.data.id}`);
    } catch (err) {
      setSaveError('Server error while saving quiz.');
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-12 px-4 sm:px-8 font-sans">

      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Navigation */}
        <div className="flex justify-between items-center bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
          <div>
            <Link href="/quiz/teacher" className="text-xs text-indigo-400 hover:underline mb-1 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-white tracking-tight">Create New Quiz</h1>
          </div>

          <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => handleSwitchTab('AI')}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'AI' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              ✨ AI Generator
            </button>
            <button
              onClick={() => handleSwitchTab('MANUAL')}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'MANUAL' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              ✏️ Manual Builder
            </button>
          </div>
        </div>

        {/* Manual Builder Info Card */}
        {activeTab === 'MANUAL' && (
          <div className="bg-gradient-to-b from-purple-950/40 via-slate-900 to-slate-900/80 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span>✏️ Manual Quiz Builder</span>
                <span className="text-xs bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full font-mono">
                  Custom Mode
                </span>
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                Manually compose your questions, define choices, and mark the correct answer.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddManualQuestion}
              className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-purple-600/25 flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>+ Add Question</span>
            </button>
          </div>
        )}

        {/* AI Generator Controls */}
        {activeTab === 'AI' && (
          <div className="bg-gradient-to-b from-indigo-950/40 via-slate-900 to-slate-900/80 border border-indigo-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span>🤖 AI Quiz Assistant</span>
                <span className="text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-mono">
                  Gemini 2.5
                </span>
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                Enter your topic, lesson notes, or source text to automatically generate structured quiz questions.
              </p>
            </div>

            <form onSubmit={handleGenerateAI} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="topicInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Topic / Subject *
                  </label>
                  <input
                    id="topicInput"
                    type="text"
                    placeholder="e.g. Photosynthesis, Machine Learning, World War II"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="gradeLevelInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Grade / Audience Level
                  </label>
                  <input
                    id="gradeLevelInput"
                    type="text"
                    placeholder="e.g. Middle School, High School, Undergraduate"
                    value={gradeLevel}
                    onChange={(e) => setGradeLevel(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="difficultySelect" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Difficulty Level
                  </label>
                  <select
                    id="difficultySelect"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="questionCountInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Number of Questions
                  </label>
                  <input
                    id="questionCountInput"
                    type="number"
                    min="1"
                    max="50"
                    value={questionCount}
                    onChange={(e) => setQuestionCount(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500 font-mono"
                  />
                </div>


                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Question Types
                  </label>
                  <div className="flex gap-2">
                    {(['MCQ', 'TRUE_FALSE'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => toggleQuestionType(t)}
                        className={`text-xs px-2.5 py-1.5 rounded-lg border font-semibold transition-all ${
                          selectedTypes.includes(t)
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : 'bg-slate-950 text-slate-400 border-slate-800'
                        }`}
                      >
                        {t === 'MCQ' ? 'MCQ' : 'True/False'}
                      </button>
                    ))}
                  </div>

                </div>
              </div>

              <div>
                <label htmlFor="sourceTextInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Reference Text / Lesson Notes (Optional)
                </label>
                <textarea
                  id="sourceTextInput"
                  rows={3}
                  placeholder="Paste textbook excerpt or lecture notes here for AI to generate precise questions from..."
                  value={sourceText}
                  onChange={(e) => setSourceText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-white text-sm p-4 rounded-xl outline-none focus:border-indigo-500"
                />
              </div>

              {aiError && <p className="text-rose-400 text-xs font-semibold">{aiError}</p>}

              <button
                type="submit"
                disabled={generating}
                className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-90 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer text-base"
              >
                {generating ? (
                  <>
                    <span className="inline-block animate-spin text-xl">✨</span>
                    <span>AI is Generating Quiz Questions...</span>
                  </>
                ) : (
                  <>
                    <span>✨ Generate Quiz with AI</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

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
                placeholder="e.g. Chapter 4: Photosynthesis Assessment"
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
                placeholder="e.g. Biology, Computer Science"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="timeLimitInput" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Time Limit (Minutes) - Set 0 for Unlimited
              </label>
              <input
                id="timeLimitInput"
                type="number"
                min="0"
                max="180"
                value={timeLimitMinutes}
                onChange={(e) => setTimeLimitMinutes(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-3 rounded-xl outline-none focus:border-indigo-500"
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
                Publish Immediately (Students can access with code)
              </label>
            </div>
          </div>
        </div>

        {/* Question Editor List */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">
              Questions List ({questions.length})
            </h2>
            <button
              onClick={handleAddManualQuestion}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2 rounded-xl border border-slate-700 flex items-center gap-2"
            >
              <span>+ Add Question</span>
            </button>
          </div>

          {questions.length === 0 ? (
            <div className="bg-slate-900/40 border border-slate-800 border-dashed rounded-3xl p-12 text-center text-slate-400">
              <p className="text-sm">No questions added yet.</p>
              <p className="text-xs text-slate-500 mt-1">
                Use the AI Generator above or click "+ Add Question" to build your quiz manually.
              </p>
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
                      onChange={(e) => changeQuestionType(idx, e.target.value as any)}
                      className="bg-slate-950 border border-slate-800 text-xs text-slate-300 px-3 py-1.5 rounded-lg outline-none cursor-pointer"
                    >
                      <option value="MCQ">Multiple Choice</option>
                      <option value="TRUE_FALSE">True / False</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => removeQuestion(idx)}
                      className="text-rose-400 hover:text-rose-300 text-xs font-semibold px-2 py-1 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg border border-rose-500/20 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Question Text *</label>
                  <input
                    type="text"
                    placeholder="e.g. What is the process by which green plants make food?"
                    value={q.questionText}
                    onChange={(e) => updateQuestion(idx, 'questionText', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 text-white text-sm px-4 py-2.5 rounded-xl outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Question Type Options */}
                {q.type === 'MCQ' && (
                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center">
                      <label className="block text-xs font-semibold text-slate-400">
                        Choices (Click circle to select the correct answer):
                      </label>
                      {q.options.length < 6 && (
                        <button
                          type="button"
                          onClick={() => addOption(idx)}
                          className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
                        >
                          + Add Option
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {q.options.map((opt, optIdx) => (
                        <div
                          key={optIdx}
                          className={`flex items-center gap-2 p-2 rounded-xl border transition-all ${
                            q.correctAnswer === opt
                              ? 'bg-indigo-950/40 border-indigo-500/60 shadow-sm'
                              : 'bg-slate-950 border-slate-800'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`correct-${idx}`}
                            checked={q.correctAnswer === opt}
                            onChange={() => updateQuestion(idx, 'correctAnswer', opt)}
                            className="accent-indigo-500 w-4 h-4 cursor-pointer"
                            title="Set as correct answer"
                          />
                          <input
                            type="text"
                            placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                            value={opt}
                            onChange={(e) => updateOption(idx, optIdx, e.target.value)}
                            className="w-full bg-transparent text-sm text-slate-200 outline-none"
                          />
                          {q.options.length > 2 && (
                            <button
                              type="button"
                              onClick={() => removeOption(idx, optIdx)}
                              className="text-slate-500 hover:text-rose-400 text-xs px-1 cursor-pointer"
                              title="Delete option"
                            >
                              ✕
                            </button>
                          )}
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
            href="/quiz/teacher"
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-6 py-3 rounded-xl text-sm"
          >
            Cancel
          </Link>
          <button
            onClick={handleSaveQuiz}
            disabled={saving}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-emerald-600/25 disabled:opacity-50 text-sm cursor-pointer"
          >
            {saving ? 'Saving Quiz...' : 'Save & Publish Quiz →'}
          </button>
        </div>
      </div>
    </div>
  );
}
