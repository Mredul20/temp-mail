import { NextRequest, NextResponse } from 'next/server';

export async function POST() {
  try {
    const apiKey = process.env.TESTMAIL_API_KEY;
    const namespace = process.env.TESTMAIL_NAMESPACE;

    if (!apiKey || !namespace) {
      return NextResponse.json(
        { error: 'API key or namespace not configured' },
        { status: 500 }
      );
    }

    // Generate a random tag
    const tag = Math.random().toString(36).substring(2, 10);
    const email = `${namespace}.${tag}@inbox.testmail.app`;

    return NextResponse.json({
      email: email,
      tag: tag,
    });
  } catch (error) {
    console.error('Error generating inbox:', error);
    return NextResponse.json(
      { error: 'Failed to generate inbox' },
      { status: 500 }
    );
  }
}
