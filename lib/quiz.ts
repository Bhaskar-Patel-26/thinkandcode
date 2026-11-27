import prisma from './prisma';
import { QuestionType } from '@prisma/client';

export interface CreateQuizQuestionInput {
  questionText: string;
  type: 'MCQ' | 'TRUE_FALSE';
  options: string[];
  correctAnswer: string;
  explanation?: string;
  points?: number;
  order?: number;
}

export interface CreateQuizInput {
  title: string;
  description?: string;
  subject?: string;
  difficulty?: string;
  timeLimitMinutes?: number;
  isPublished?: boolean;
  teacherId?: string;
  questions: CreateQuizQuestionInput[];
}

export interface SubmitAnswerInput {
  questionId: string;
  userAnswer: string;
}

export interface SubmitQuizInput {
  quizId: string;
  studentName: string;
  studentEmail?: string;
  timeTakenSeconds?: number;
  answers: SubmitAnswerInput[];
}

/**
 * Generate a random unique 6-character quiz code e.g. "QZ-8492"
 */
export function generateQuizCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'QZ-';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Create a new quiz with its questions in PostgreSQL via Prisma
 */
export async function createQuiz(data: CreateQuizInput, teacherId?: string) {
  let code = generateQuizCode();
  // Ensure code uniqueness
  let existing = await prisma.quiz.findUnique({ where: { code } });
  while (existing) {
    code = generateQuizCode();
    existing = await prisma.quiz.findUnique({ where: { code } });
  }

  const assignedTeacherId = teacherId || data.teacherId || null;

  const quiz = await prisma.quiz.create({
    data: {
      code,
      title: data.title,
      description: data.description || '',
      subject: data.subject || 'General',
      difficulty: data.difficulty || 'Medium',
      timeLimitMinutes: data.timeLimitMinutes || 0,
      isPublished: data.isPublished ?? true,
      teacherId: assignedTeacherId && assignedTeacherId !== 'admin' ? assignedTeacherId : null,
      questions: {
        create: data.questions.map((q, idx) => {
          const typeStr = (q.type || 'MCQ').toUpperCase();
          const type: QuestionType = typeStr === 'TRUE_FALSE' ? 'TRUE_FALSE' : 'MCQ';
          const options = Array.isArray(q.options) && q.options.length > 0
            ? q.options
            : (type === 'TRUE_FALSE' ? ['True', 'False'] : ['Option A', 'Option B', 'Option C', 'Option D']);
          const correctAnswer = q.correctAnswer || options[0] || 'Option A';

          return {
            questionText: q.questionText || `Question ${idx + 1}`,
            type,
            options,
            correctAnswer,
            explanation: q.explanation || '',
            points: typeof q.points === 'number' ? q.points : 1,
            order: q.order ?? idx
          };
        })
      }
    },
    include: {
      questions: {
        orderBy: { order: 'asc' }
      }
    }
  });

  return quiz;
}

/**
 * Fetch all quizzes for Teacher Dashboard
 */
export async function getAllQuizzes(teacherId?: string) {
  const whereClause = teacherId && teacherId !== 'admin'
    ? { OR: [{ teacherId }, { teacherId: null }] }
    : undefined;

  return await prisma.quiz.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' },
    include: {
      questions: true,
      _count: {
        select: { submissions: true }
      }
    }
  });
}

/**
 * Fetch quiz details by ID (for teacher management/editing)
 */
export async function getQuizById(id: string) {
  return await prisma.quiz.findUnique({
    where: { id },
    include: {
      questions: {
        orderBy: { order: 'asc' }
      },
      submissions: {
        orderBy: { submittedAt: 'desc' },
        include: {
          answers: {
            include: { question: true }
          }
        }
      }
    }
  });
}

/**
 * Fetch quiz details by code for student taking
 */
export async function getQuizByCode(code: string) {
  const quiz = await prisma.quiz.findUnique({
    where: { code: code.toUpperCase().trim() },
    include: {
      questions: {
        orderBy: { order: 'asc' }
      }
    }
  });

  if (!quiz || !quiz.isPublished) {
    return null;
  }

  // Remove correct answers from student payload to prevent inspection cheating
  const sanitizedQuestions = quiz.questions.map((q) => ({
    id: q.id,
    questionText: q.questionText,
    type: q.type,
    options: q.options,
    points: q.points,
    order: q.order
  }));

  return {
    ...quiz,
    questions: sanitizedQuestions
  };
}

/**
 * Submit student quiz answers, evaluate score instantly, and save submission
 */
export async function submitQuizAnswers(input: SubmitQuizInput) {
  const quiz = await prisma.quiz.findUnique({
    where: { id: input.quizId },
    include: { questions: true }
  });

  if (!quiz) {
    throw new Error('Quiz not found');
  }

  let totalScore = 0;
  let maxPossibleScore = 0;
  const processedAnswers: {
    questionId: string;
    userAnswer: string;
    isCorrect: boolean;
    pointsAwarded: number;
    aiFeedback: string;
  }[] = [];

  for (const q of quiz.questions) {
    maxPossibleScore += q.points;
    const submitted = input.answers.find((a) => a.questionId === q.id);
    const userAnswerStr = (submitted?.userAnswer || '').trim();

    const isCorrect = userAnswerStr.toLowerCase() === q.correctAnswer.trim().toLowerCase();
    const pointsAwarded = isCorrect ? q.points : 0;
    const aiFeedback = isCorrect ? 'Correct answer!' : `Incorrect. Correct answer was: ${q.correctAnswer}`;

    totalScore += pointsAwarded;

    processedAnswers.push({
      questionId: q.id,
      userAnswer: userAnswerStr,
      isCorrect,
      pointsAwarded,
      aiFeedback
    });
  }

  const submission = await prisma.quizSubmission.create({
    data: {
      quizId: quiz.id,
      studentName: input.studentName,
      studentEmail: input.studentEmail || null,
      score: totalScore,
      maxScore: maxPossibleScore,
      timeTakenSeconds: input.timeTakenSeconds || 0,
      answers: {
        create: processedAnswers
      }
    },
    include: {
      answers: {
        include: { question: true }
      },
      quiz: true
    }
  });

  return submission;
}

/**
 * Fetch detailed submission result for scorecard
 */
export async function getSubmissionResult(submissionId: string) {
  return await prisma.quizSubmission.findUnique({
    where: { id: submissionId },
    include: {
      quiz: true,
      answers: {
        include: { question: true }
      }
    }
  });
}

/**
 * Update existing quiz title, settings, and questions
 */
export async function updateQuiz(id: string, data: CreateQuizInput) {
  return await prisma.$transaction(async (tx) => {
    // Delete existing questions
    await tx.question.deleteMany({ where: { quizId: id } });

    // Update quiz metadata and recreate questions
    const updated = await tx.quiz.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description || '',
        subject: data.subject || 'General',
        difficulty: data.difficulty || 'Medium',
        timeLimitMinutes: data.timeLimitMinutes || 0,
        isPublished: data.isPublished ?? true,
        questions: {
          create: data.questions.map((q, idx) => {
            const typeStr = (q.type || 'MCQ').toUpperCase();
            const type: QuestionType = typeStr === 'TRUE_FALSE' ? 'TRUE_FALSE' : 'MCQ';
            const options = Array.isArray(q.options) && q.options.length > 0
              ? q.options
              : (type === 'TRUE_FALSE' ? ['True', 'False'] : ['Option A', 'Option B', 'Option C', 'Option D']);
            const correctAnswer = q.correctAnswer || options[0] || 'Option A';

            return {
              questionText: q.questionText || `Question ${idx + 1}`,
              type,
              options,
              correctAnswer,
              explanation: q.explanation || '',
              points: typeof q.points === 'number' ? q.points : 1,
              order: q.order ?? idx
            };
          })
        }
      },
      include: {
        questions: {
          orderBy: { order: 'asc' }
        }
      }
    });

    return updated;
  });
}

/**
 * Toggle quiz publish status
 */
export async function toggleQuizPublish(id: string, isPublished: boolean) {
  return await prisma.quiz.update({
    where: { id },
    data: { isPublished }
  });
}

/**
 * Delete quiz
 */
export async function deleteQuiz(id: string) {
  return await prisma.quiz.delete({
    where: { id }
  });
}

