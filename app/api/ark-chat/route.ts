import { NextRequest, NextResponse } from 'next/server';

const ARK_API_URL = process.env.ARK_API_URL || 'https://ark.innovationark.co/v1/chat';
const ARK_API_KEY = process.env.ARK_API_KEY || '';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (ARK_API_KEY) {
      headers['X-API-Key'] = ARK_API_KEY;
    }

    const upstream = await fetch(ARK_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: 'ark-ai',
        messages: body.messages ?? [],
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.3,
        max_tokens: typeof body.max_tokens === 'number' ? body.max_tokens : 400,
      }),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return NextResponse.json(
        { error: data?.detail || 'Ark AI request failed' },
        { status: upstream.status }
      );
    }
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unable to reach Ark AI' },
      { status: 502 }
    );
  }
}
