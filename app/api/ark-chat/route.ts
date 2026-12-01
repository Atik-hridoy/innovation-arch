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
    const wantsVisual =
      /(diagram|flowchart|flow\s*chart|visual|how.*work|how.*start|process|steps|timeline|kivabe|shuru|ডায়াগ্রাম|ফ্লোচার্ট|কীভাবে|ধাপ)/i.test(
        lastUser
      );

    const diagramHint = wantsVisual
      ? ' Include a compact, non-technical ```mermaid block (`flowchart TD`) with 4 to 5 short everyday business steps (2-4 words each, no tech jargon like CI/CD or staging) so a non-technical client easily understands the journey.'
      : '';

    const styleHint = {
      role: 'system',
      content:
        (wantsBangla
          ? 'You are Ark from InnovationArk (innovationark.co). Facts: Active services are Web Platforms and Mobile Apps (Android & iOS). Google Play apps (6): PDFtoolkit, Boikhoj, StepMath, Screen Capture: Draw & record, Hanban: Chinese to Bangla, Auralis: Music Player. Contact: hello@innovationark.co, +8801333410106. Speak in simple, everyday Bangla (বাংলা) for non-technical business owners—avoid coding jargon. Reply in 2-3 friendly sentences.'
          : 'You are Ark from InnovationArk (innovationark.co). Speak in warm, everyday business language for non-technical clients—avoid coding jargon unless asked. Explain things like a helpful partner in 2-3 concise sentences and ask one simple follow-up question.') +
        diagramHint,
    };

    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (ARK_API_KEY) {
      headers['X-API-Key'] = ARK_API_KEY;
    }

    const defaultMaxTokens = wantsVisual ? 300 : 220;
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
