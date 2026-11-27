import { Metadata } from 'next';
import prisma from '@/lib/prisma';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const cleanCode = code ? code.toUpperCase().trim() : '';

  try {
    const quiz = await prisma.quiz.findUnique({
      where: { code: cleanCode },
      select: {
        title: true,
        description: true,
        subject: true,
        difficulty: true,
        isPublished: true,
      },
    });

    if (!quiz || !quiz.isPublished) {
      return {
        title: 'Quiz Assessment | Think And Code',
        robots: { index: false, follow: false },
      };
    }

    const title = `${quiz.title} (${quiz.subject || 'Online Assessment'}) | Think And Code`;
    const description =
      quiz.description ||
      `Take this interactive quiz on ${quiz.title}. Difficulty: ${quiz.difficulty || 'Medium'}. Test your knowledge and get instant automated scoring.`;

    return {
      title,
      description,
      alternates: {
        canonical: `/quiz/take/${cleanCode}`,
      },
      openGraph: {
        title,
        description,
        url: `https://thinkandcode.in/quiz/take/${cleanCode}`,
        siteName: 'Think And Code',
        type: 'website',
        images: [
          {
            url: '/logo_white.png',
            width: 1200,
            height: 630,
            alt: quiz.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: ['/logo_white.png'],
      },
    };
  } catch (error) {
    return {
      title: 'Online Quiz Assessment | Think And Code',
    };
  }
}

export default function TakeQuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
