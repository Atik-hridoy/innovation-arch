import { NextRequest, NextResponse } from 'next/server';

const ARK_API_URL = process.env.ARK_API_URL || 'https://ark.innovationark.co/v1/chat';
const ARK_API_KEY = process.env.ARK_API_KEY || '';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawMessages: Array<{ role: string; content: string }> = Array.isArray(body.messages)
      ? body.messages
      : [];
    const lastUser = [...rawMessages].reverse().find((m) => m.role === 'user')?.content || '';
    const wantsBangla = body.lang === 'bn' || /[\u0980-\u09FF]/.test(lastUser);

    const styleHint = {
      role: 'system',
      content: wantsBangla
        ? 'Reply warmly and naturally in fluent Bangla (বাংলা) like a helpful human studio advisor. Keep answers concise and conversational, and end with one helpful next step or question.'
        : 'Reply warmly and naturally like a helpful human studio advisor. Avoid robotic templates, keep answers concise, and when someone asks how to start, briefly explain the discovery/scoping step before asking one focused follow-up question.',
    };

    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (ARK_API_KEY) {
      headers['X-API-Key'] = ARK_API_KEY;
    }

    const upstream = await fetch(ARK_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: 'ark-ai',
        messages: [styleHint, ...rawMessages.filter((m) => m.role !== 'system')],
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.35,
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
