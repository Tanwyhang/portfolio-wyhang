import { refreshGitHubData } from '@/lib/github';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await refreshGitHubData();
    return NextResponse.json({ message: 'Data refetched successfully' });
  } catch (error) {
    return NextResponse.json({ message: 'Error refetching data', error }, { status: 500 });
  }
}
