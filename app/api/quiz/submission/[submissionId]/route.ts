import { NextResponse } from 'next/server';
import { getSubmissionResult } from '@/lib/quiz';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ submissionId: string }> }
) {
  try {
    const { submissionId } = await params;
    const result = await getSubmissionResult(submissionId);

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Submission result not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error fetching submission scorecard:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch submission result.' },
      { status: 500 }
    );
  }
}
