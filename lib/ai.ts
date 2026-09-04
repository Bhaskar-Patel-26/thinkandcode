import { GoogleGenAI } from '@google/genai';

export interface GenerateQuizInput {
  topic: string;
  gradeLevel?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  questionCount?: number;
  sourceText?: string;
  questionTypes?: ('MCQ' | 'TRUE_FALSE')[];
}

export interface GeneratedQuestion {
  questionText: string;
  type: 'MCQ' | 'TRUE_FALSE';
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export interface GeneratedQuizResponse {
  title: string;
  description: string;
  subject: string;
  questions: GeneratedQuestion[];
}

/**
 * Generate a complete MCQ / True-False quiz structure using Google Gemini API.
 */
export async function generateAIQuiz(input: GenerateQuizInput): Promise<GeneratedQuizResponse> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return getFallbackQuiz(input);
  }

  const {
    topic,
    gradeLevel = 'General / High School',
    difficulty = 'Medium',
    questionCount = 5,
    sourceText = '',
    questionTypes = ['MCQ', 'TRUE_FALSE']
  } = input;

  const systemPrompt = `You are an expert AI teacher and assessment creation generator. 
Create a well-structured educational quiz based on the user's requirements.

Output ONLY valid JSON adhering strictly to this schema:
{
  "title": "Clear, engaging title for the quiz",
  "description": "Short summary of what this quiz evaluates",
  "subject": "Main subject area (e.g. Science, Mathematics, History, Programming)",
  "questions": [
    {
      "questionText": "Clear question text",
      "type": "MCQ" | "TRUE_FALSE",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"], // for MCQ (4 options) or TRUE_FALSE (["True", "False"])
      "correctAnswer": "Exact string of the correct option matching one of the options",
      "explanation": "Brief explanation of why this answer is correct",
      "points": 1
    }
  ]
}

DO NOT wrap the output in markdown code blocks like \`\`\`json. Return raw JSON text only.`;

  const userPrompt = `Topic: "${topic}"
Target Grade/Level: "${gradeLevel}"
Difficulty: "${difficulty}"
Number of questions: ${questionCount}
Allowed Question Types: ${questionTypes.join(', ')}
${sourceText ? `\nReference Material/Source Text:\n${sourceText}` : ''}

Generate exactly ${questionCount} quality questions. For MCQ questions, provide 4 distinct choices where exactly 1 choice is correct and matches "correctAnswer". For TRUE_FALSE, options must be ["True", "False"].`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }
      ],
      config: {
        responseMimeType: 'application/json'
      }
    });

    const responseText = response.text || '';
    const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedData: GeneratedQuizResponse = JSON.parse(cleanedText);

    // Validate parsed output
    if (!parsedData.title || !Array.isArray(parsedData.questions)) {
      throw new Error('Invalid JSON structure returned from Gemini AI');
    }

    return parsedData;
  } catch (error) {
    console.error('Error in generateAIQuiz with SDK, attempting REST fallback:', error);
    return await generateAIQuizREST(input, apiKey);
  }
}

/**
 * Direct REST API fallback for Gemini
 */
async function generateAIQuizREST(input: GenerateQuizInput, apiKey: string): Promise<GeneratedQuizResponse> {
  const { topic, difficulty = 'Medium', questionCount = 5 } = input;
  const prompt = `Create a ${difficulty} level quiz on "${topic}" with ${questionCount} questions. 
Return ONLY JSON format:
{
  "title": "Quiz on ${topic}",
  "description": "Assessment covering ${topic}",
  "subject": "${topic}",
  "questions": [
    {
      "questionText": "Question string",
      "type": "MCQ",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Option A",
      "explanation": "Why Option A is correct",
      "points": 1
    }
  ]
}`;

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanedText);
  } catch (err) {
    console.error('REST API fallback failed, returning mock template:', err);
    return getFallbackQuiz(input);
  }
}

/**
 * Mock generator fallback if API key is missing or fails
 */
function getFallbackQuiz(input: GenerateQuizInput): GeneratedQuizResponse {
  const topic = input.topic || 'General Knowledge';
  return {
    title: `Quiz: Fundamentals of ${topic}`,
    description: `A comprehensive diagnostic quiz evaluating key concepts in ${topic}.`,
    subject: topic,
    questions: [
      {
        questionText: `What is the primary core concept of ${topic}?`,
        type: 'MCQ',
        options: [
          `Fundamental Principles of ${topic}`,
          'Unrelated Alternative Concept',
          'Historical Misconception',
          'Secondary Sub-topic'
        ],
        correctAnswer: `Fundamental Principles of ${topic}`,
        explanation: `The foundational baseline of ${topic} is rooted in its core principles.`,
        points: 1
      },
      {
        questionText: `Is ${topic} widely applicable in real-world applications?`,
        type: 'TRUE_FALSE',
        options: ['True', 'False'],
        correctAnswer: 'True',
        explanation: `${topic} has extensive practical utility across various modern fields.`,
        points: 1
      },
      {
        questionText: `Which of the following is essential when working with ${topic}?`,
        type: 'MCQ',
        options: [
          'Consistent practice and understanding of fundamentals',
          'Ignoring core documentation',
          'Relying solely on outdated tools',
          'Skipping error checks'
        ],
        correctAnswer: 'Consistent practice and understanding of fundamentals',
        explanation: 'Deep conceptual understanding and active practice ensure mastery.',
        points: 1
      }
    ]
  };
}
