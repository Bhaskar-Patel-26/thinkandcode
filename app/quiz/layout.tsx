import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interactive Coding & Academic Quizzes | Think And Code',
  description:
    'Test your knowledge with interactive quizzes across programming, web development, computer science, and competitive exams. Instant automated evaluation and teacher assessments.',
  alternates: {
    canonical: '/quiz',
  },
  openGraph: {
    title: 'Interactive Coding & Academic Quizzes | Think And Code',
    description:
      'Take interactive quizzes or create AI-powered assessments for students with instant results on Think And Code.',
    url: 'https://thinkandcode.in/quiz',
    siteName: 'Think And Code',
    type: 'website',
    images: [
      {
        url: '/logo_white.png',
        width: 1200,
        height: 630,
        alt: 'Think And Code Quizzes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interactive Coding & Academic Quizzes | Think And Code',
    description: 'Practice programming and exam quizzes with instant scoring and explanation.',
    images: ['/logo_white.png'],
  },
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
