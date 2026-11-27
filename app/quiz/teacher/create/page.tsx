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

const SAMPLE_BULK_QUIZ = `1. Which organelle is known as the powerhouse of the cell?
A) Nucleus
B) Mitochondria *
C) Ribosome
D) Endoplasmic Reticulum

2. Which gas do green plants absorb during photosynthesis?
A. Oxygen
B. Carbon Dioxide
C. Nitrogen
D. Hydrogen
ANSWER: B

3. Water boils at 100 degrees Celsius at sea level.
A) True *
B) False

4. Which is the largest ocean on Earth?
A) Atlantic Ocean
B) Indian Ocean
C) Pacific Ocean *
D) Arctic Ocean`;

function parseBulkQuizText(rawText: string): {
  questions: QuestionDraft[];
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];
  const questions: QuestionDraft[] = [];

  const normalized = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = normalized.split('\n');

  interface RawBlock {
    questionText: string;
    options: { key: string; text: string; isCorrect: boolean }[];
    answerKeyOrText?: string;
  }

  const blocks: RawBlock[] = [];
  let currentBlock: RawBlock | null = null;

  const isQuestionStart = (line: string): boolean => {
    return /^(?:(?:Q|Question)\s*\d+[:.]?|\d+[\).])\s+/i.test(line.trim());
  };

  const isOptionLine = (line: string): boolean => {
    return /^(\([A-Fa-f]\)|[A-Fa-f][\).])\s+/.test(line.trim());
  };

  const isAnswerLine = (line: string): boolean => {
    return /^(?:ans(?:wer)?|correct(?:\s*ans(?:wer)?)?)\s*[:=\-]\s*/i.test(line.trim());
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (isAnswerLine(line)) {
      if (currentBlock) {
        const ansMatch = line.match(/^(?:ans(?:wer)?|correct(?:\s*ans(?:wer)?)?)\s*[:=\-]\s*(.*)$/i);
        if (ansMatch && ansMatch[1]) {
          currentBlock.answerKeyOrText = ansMatch[1].trim();
        }
      }
      continue;
    }

    if (isOptionLine(line)) {
      if (!currentBlock) {
        currentBlock = { questionText: `Question ${blocks.length + 1}`, options: [] };
        blocks.push(currentBlock);
      }
      const match = line.match(/^(\([A-Fa-f]\)|[A-Fa-f][\).])\s+(.*)$/);
      if (match) {
        const optKey = match[1].replace(/[\(\)\.]/g, '').toUpperCase();
        let optText = match[2].trim();
        let isCorrect = false;

        if (optText.endsWith('*')) {
          isCorrect = true;
          optText = optText.slice(0, -1).trim();
        } else if (optText.startsWith('*')) {
          isCorrect = true;
          optText = optText.slice(1).trim();
        }

        currentBlock.options.push({ key: optKey, text: optText, isCorrect });
      }
      continue;
    }

    if (isQuestionStart(line) || !currentBlock || currentBlock.options.length > 0) {
      const cleanQText = line.replace(/^(?:(?:Q|Question)\s*\d+[:.]?|\d+[\).])\s+/i, '').trim();
      currentBlock = {
        questionText: cleanQText || line,
        options: []
      };
      blocks.push(currentBlock);
    } else {
      currentBlock.questionText += ' ' + line;
    }
  }

  for (let idx = 0; idx < blocks.length; idx++) {
    const b = blocks[idx];
    if (!b.questionText) continue;

    if (b.options.length < 2) {
      warnings.push(`Question ${idx + 1} ("${b.questionText.slice(0, 30)}...") has fewer than 2 options.`);
      continue;
    }

    const isTrueFalse =
      b.options.length === 2 &&
      b.options.some((o) => /^(true|t)$/i.test(o.text)) &&
      b.options.some((o) => /^(false|f)$/i.test(o.text));

    let finalCorrectAnswer = '';

    const starred = b.options.find((o) => o.isCorrect);
    if (starred) {
      finalCorrectAnswer = starred.text;
    } else if (b.answerKeyOrText) {
      const keyMatch = b.options.find((o) => o.key.toUpperCase() === b.answerKeyOrText?.toUpperCase());
      if (keyMatch) {
        finalCorrectAnswer = keyMatch.text;
      } else {
        const textMatch = b.options.find((o) => o.text.toLowerCase() === b.answerKeyOrText?.toLowerCase());
        if (textMatch) {
          finalCorrectAnswer = textMatch.text;
        }
      }
    }

    if (!finalCorrectAnswer) {
      finalCorrectAnswer = b.options[0].text;
      warnings.push(`Question ${idx + 1}: No correct answer specified. Defaulted to "${finalCorrectAnswer}".`);
    }

    questions.push({
      questionText: b.questionText,
      type: isTrueFalse ? 'TRUE_FALSE' : 'MCQ',
      options: b.options.map((o) => o.text),
      correctAnswer: finalCorrectAnswer,
      explanation: '',
      points: 1
    });
  }

  return { questions, errors, warnings };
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
      const initialMode = params.get('mode');
      if (initialMode === 'bulk') {
        setActiveTab('BULK');
      } else if (initialMode === 'manual') {
        setActiveTab('MANUAL');
      }
    }
  }, [router]);

  // Mode Selection: AI Generator, Bulk Text/File Import, or Manual Builder
  const [activeTab, setActiveTab] = useState<'AI' | 'BULK' | 'MANUAL'>('AI');

  // Bulk Import State
  const [bulkText, setBulkText] = useState('');
  const [bulkStatus, setBulkStatus] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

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

  const handleSwitchTab = (tab: 'AI' | 'BULK' | 'MANUAL') => {
    setActiveTab(tab);
    if (tab === 'MANUAL' && questions.length === 0) {
      handleAddManualQuestion();
    }
  };

  const handleLoadSample = () => {
    setBulkText(SAMPLE_BULK_QUIZ);
    if (!title) setTitle('General Science Assessment');
    if (!subject) setSubject('Science');
    setBulkStatus({
      message: 'Sample questions loaded! Click "⚡ Parse & Import Questions" to preview them below.',
      type: 'success'
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setBulkText(content);
        const { questions: parsedQ } = parseBulkQuizText(content);
        if (parsedQ.length > 0) {
          setQuestions((prev) => [...prev, ...parsedQ]);
          if (!title) {
            const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
            setTitle(`${cleanName} Quiz`);
          }
          setBulkStatus({
            message: `🎉 Successfully read "${file.name}" and imported ${parsedQ.length} questions into the quiz!`,
            type: 'success'
          });
        } else {
          setBulkStatus({
            message: `File loaded, but no valid questions were detected. Please check that options start with A), B), C) or A., B., C.`,
            type: 'warning'
          });
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleParseBulk = () => {
    setBulkStatus(null);
    if (!bulkText.trim()) {
      setBulkStatus({ message: 'Please paste your questions or click "Load Sample Questions" first.', type: 'error' });
      return;
    }

    const { questions: parsedQ, warnings } = parseBulkQuizText(bulkText);
    if (parsedQ.length === 0) {
      setBulkStatus({
        message: 'No valid questions could be detected. Please ensure questions have choices starting with A), B), C) or A., B., C.',
        type: 'error'
      });
      return;
    }

    setQuestions((prev) => [...prev, ...parsedQ]);
    let successMsg = `🎉 Successfully imported ${parsedQ.length} questions! Review and edit them below in the Questions List.`;
    if (warnings.length > 0) {
      successMsg += ` (Notice: ${warnings[0]})`;
    }
    setBulkStatus({
      message: successMsg,
      type: 'success'
    });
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

          <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs font-semibold gap-1">
            <button
              onClick={() => handleSwitchTab('AI')}
              className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'AI' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              ✨ AI Generator
            </button>
            <button
              onClick={() => handleSwitchTab('BULK')}
              className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'BULK' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              📋 Bulk Text Import
            </button>
            <button
              onClick={() => handleSwitchTab('MANUAL')}
              className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === 'MANUAL' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              ✏️ Manual Builder
            </button>
          </div>
        </div>

        {/* Bulk Text & File Import View */}
        {activeTab === 'BULK' && (
          <div className="bg-gradient-to-b from-blue-950/40 via-slate-900 to-slate-900/80 border border-blue-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>📋 Bulk Question Text & File Import</span>
                  <span className="text-xs bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded-full font-mono">
                    Instant (0s) • Pure Code (No AI)
                  </span>
                </h2>
                <p className="text-slate-400 text-xs mt-1">
                  Paste questions from Word, Notepad, or upload a .txt file. Questions are parsed in pure code right in your browser.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer shadow-sm">
                  <span>📁 Upload .txt File</span>
                  <input
                    type="file"
                    accept=".txt,.csv"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="bg-indigo-600/30 hover:bg-indigo-600/40 text-indigo-300 text-xs font-semibold px-3.5 py-2 rounded-xl border border-indigo-500/30 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>💡 Load Example</span>
                </button>
                {bulkText && (
                  <button
                    type="button"
                    onClick={() => {
                      setBulkText('');
                      setBulkStatus(null);
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 text-xs font-semibold px-2.5 py-2 rounded-xl border border-slate-700 transition-all cursor-pointer"
                    title="Clear text"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Quick Format Help Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4 text-xs space-y-1.5">
                <span className="font-semibold text-emerald-400 flex items-center gap-1">
                  <span>⭐ Format 1: Asterisk (*) on correct option</span>
                </span>
                <p className="text-slate-400 text-[11px]">
                  Place an asterisk <code className="text-amber-300 font-mono">*</code> next to the correct choice:
                </p>
                <pre className="bg-slate-900/90 text-slate-300 p-2.5 rounded-lg font-mono text-[11px] overflow-x-auto border border-slate-800">
{`1. What is the capital of France?
A) Berlin
B) Madrid
C) Paris *
D) Rome`}
                </pre>
              </div>

              <div className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4 text-xs space-y-1.5">
                <span className="font-semibold text-indigo-400 flex items-center gap-1">
                  <span>🏷️ Format 2: "ANSWER: [Option]" at the end</span>
                </span>
                <p className="text-slate-400 text-[11px]">
                  Standard Aiken format with <code className="text-indigo-300 font-mono">ANSWER: X</code> line:
                </p>
                <pre className="bg-slate-900/90 text-slate-300 p-2.5 rounded-lg font-mono text-[11px] overflow-x-auto border border-slate-800">
{`2. Which gas do plants absorb?
A. Oxygen
B. Carbon Dioxide
C. Nitrogen
ANSWER: B`}
                </pre>
              </div>
            </div>

            {/* Textarea */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="bulkTextarea" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Paste Questions & Options Below
                </label>
                <span className="text-[11px] text-slate-500 font-mono">
                  {bulkText ? `${bulkText.split('\n').length} lines` : 'Empty'}
                </span>
              </div>
              <textarea
                id="bulkTextarea"
                rows={9}
                placeholder={`1. Enter question text here...\nA) Option 1\nB) Option 2 *\nC) Option 3\nD) Option 4\n\n2. True or False question...\nA. True *\nB. False`}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono p-4 rounded-xl outline-none focus:border-indigo-500 leading-relaxed shadow-inner"
              />
            </div>

            {/* Status Feedback Banner */}
            {bulkStatus && (
              <div
                className={`p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2 ${
                  bulkStatus.type === 'success'
                    ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30'
                    : bulkStatus.type === 'warning'
                    ? 'bg-amber-950/40 text-amber-300 border-amber-500/30'
                    : 'bg-rose-950/40 text-rose-300 border-rose-500/30'
                }`}
              >
                <span>{bulkStatus.message}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={handleParseBulk}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 text-sm transition-all cursor-pointer"
              >
                <span>⚡ Parse & Import Questions</span>
              </button>
              <span className="text-xs text-slate-500">
                Parsed questions will appear below in the Questions List for preview & editing.
              </span>
            </div>
          </div>
        )}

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
