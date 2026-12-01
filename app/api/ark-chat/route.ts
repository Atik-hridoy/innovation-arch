import { NextRequest, NextResponse } from 'next/server';

const ARK_API_URL = process.env.ARK_API_URL || 'https://ark.innovationark.co/v1/chat';
const ARK_API_KEY = process.env.ARK_API_KEY || '';
const BACKEND_LOG_URL =
  process.env.ARK_CHAT_LOG_URL ||
  (process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, '')}/api/chat-logs/`
    : 'https://admin.innovationark.co/api/chat-logs/');

export async function POST(req: NextRequest) {
  const startedAt = Date.now();
  try {
    const body = await req.json();
    const rawMessages: Array<{ role: string; content: string }> = Array.isArray(body.messages)
      ? body.messages
      : [];
    const lastUser = [...rawMessages].reverse().find((m) => m.role === 'user')?.content || '';
    const wantsBangla = body.lang === 'bn' || /[\u0980-\u09FF]/.test(lastUser);
    const wantsDiagram = /(diagram|flowchart|flow\s*chart|visual|architecture|workflow|ডায়াগ্রাম|ফ্লোচার্ট)/i.test(
      lastUser
    );

    const diagramHint = wantsDiagram
      ? ' Also include a clean ```mermaid fenced block using simple `flowchart TD` or `flowchart LR` syntax (example: `A[Step 1] --> B[Step 2]`) to visualize the flow clearly.'
      : '';

    const styleHint = {
      role: 'system',
      content:
        (wantsBangla
          ? 'You are Ark from InnovationArk (innovationark.co). Facts: Active services are Web Development (Next.js, Django, PostgreSQL) and Mobile App Development (Flutter, Native Android). Google Play apps (6): PDFtoolkit, Boikhoj, StepMath, Screen Capture: Draw & record, Hanban: Chinese to Bangla, Auralis: Music Player. Delivery: 6 steps (Requirements, Scope, Design, Development, Review, Release). Contact: hello@innovationark.co, +8801333410106. Reply in simple, clear, accurate Bangla (বাংলা) in 2-3 short sentences without inventing words.'
          : 'You are Ark from InnovationArk (innovationark.co). Reply warmly and naturally like a helpful human studio advisor in 2-3 concise sentences. When asked how to start, briefly mention our quick discovery/scoping step before asking one focused follow-up question.') +
        diagramHint,
    };

    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (ARK_API_KEY) {
      headers['X-API-Key'] = ARK_API_KEY;
    }

    const defaultMaxTokens = wantsDiagram ? 360 : 220;
    const upstream = await fetch(ARK_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: 'ark-ai',
        messages: [styleHint, ...rawMessages.filter((m) => m.role !== 'system')],
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.25,
        max_tokens:
          typeof body.max_tokens === 'number'
            ? Math.max(body.max_tokens, defaultMaxTokens)
            : defaultMaxTokens,
      }),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return NextResponse.json(
        { error: data?.detail || 'Ark AI request failed' },
        { status: upstream.status }
      );
    }

    // Store real visitor query & reply for future fine-tuning without blocking the response
    if (lastUser && data?.reply) {
      const latencyMs = Date.now() - startedAt;
      void fetch(BACKEND_LOG_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: typeof body.session_id === 'string' ? body.session_id.slice(0, 120) : '',
          language: wantsBangla ? 'bn' : 'en',
          user_message: lastUser,
          assistant_reply: data.reply,
          model_name: data.model || 'ark-ai',
          latency_ms: latencyMs,
        }),
      }).catch(() => undefined);
    }

    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unable to reach Ark AI' },
      { status: 502 }
    );
  }
}
