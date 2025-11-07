import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.TESTMAIL_API_KEY;
    const namespace = process.env.TESTMAIL_NAMESPACE;
    
    const searchParams = request.nextUrl.searchParams;
    const tag = searchParams.get('tag');

    if (!apiKey || !namespace) {
      return NextResponse.json(
        { error: 'API key or namespace not configured' },
        { status: 500 }
      );
    }

    if (!tag) {
      return NextResponse.json(
        { error: 'Tag parameter is required' },
        { status: 400 }
      );
    }

    const url = `https://api.testmail.app/api/json?apikey=${apiKey}&namespace=${namespace}&tag=${tag}&limit=50`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch inbox');
    }

    const data = await response.json();
    
    return NextResponse.json({
      emails: data.emails || [],
      count: data.count || 0,
    });
  } catch (error) {
    console.error('Error fetching inbox:', error);
    return NextResponse.json(
      { error: 'Failed to fetch inbox' },
      { status: 500 }
    );
  }
}
