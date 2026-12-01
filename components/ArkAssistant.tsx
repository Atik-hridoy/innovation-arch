'use client';

import { useState, useRef, useEffect, useCallback, useId } from 'react';
import {
  X,
  Send,
  Volume2,
  VolumeX,
  ArrowUpRight,
} from 'lucide-react';

type Lang = 'en' | 'bn';

interface ChatMsg {
  role: 'user' | 'assistant';
  content: string;
}

interface TourStop {
  id: string;
  labelEn: string;
  labelBn: string;
  guideEn: string;
  guideBn: string;
}

const QUICK_ASKS = [
  { en: 'How do we start?', bn: 'কীভাবে শুরু করবো?' },
  { en: 'Show how a project works', bn: 'কাজের ধাপগুলো দেখান' },
  { en: 'What apps have you built?', bn: 'আপনাদের অ্যাপগুলো কী কী?' },
];

const TOUR_STOPS: TourStop[] = [
  {
    id: 'services',
    labelEn: 'Services',
    labelBn: 'সার্ভিস',
    guideEn:
      'Here are our core services: Web Platforms (Next.js, Django, PostgreSQL) and Cross-Platform & Native Mobile Apps (Flutter, Kotlin, Java). Tell me what you want to build.',
    guideBn:
      'এখানে আমাদের মূল সার্ভিসগুলো রয়েছে: ওয়েব প্ল্যাটফর্ম এবং মোবাইল অ্যাপ ডেভেলপমেন্ট (Flutter ও Native Android)। আপনি কী ধরনের প্রোজেক্ট করতে চান বলুন।',
  },
  {
    id: 'work',
    labelEn: 'Work',
    labelBn: 'প্রোজেক্ট',
    guideEn:
      'This is our Featured Work—including BoiKhoj, Voyanta, Mettro Bazar, plus our 6 live Android apps on Google Play.',
    guideBn:
      'এখানে আমাদের উল্লেখযোগ্য কাজগুলো রয়েছে—যেমন BoiKhoj, Voyanta, Mettro Bazar এবং গুগল প্লে স্টোরের ৬টি লাইভ অ্যাপ।',
  },
  {
    id: 'process',
    labelEn: 'Process',
    labelBn: 'প্রক্রিয়া',
    guideEn:
      'We deliver in 6 clear stages: Requirements, Scope, Design, Development, Review, and Release—with staging previews and a 30-day warranty.',
    guideBn:
      'আমরা ৬টি স্বচ্ছ ধাপে কাজ করি: রিকোয়ারমেন্ট, স্কোপ, ডিজাইন, ডেভেলপমেন্ট, রিভিউ এবং রিলিজ—প্রতিটি ধাপে স্টেজিং প্রিভিউসহ।',
  },
  {
    id: 'book',
    labelEn: 'Book Call',
    labelBn: 'কল বুক',
    guideEn:
      'Ready to discuss your idea? Pick a date and time here to schedule a free scoping call with our team.',
    guideBn:
      'আপনার আইডিয়া নিয়ে কথা বলতে চাইলে এখান থেকেই সুবিধামতো সময় বেছে ফ্রি স্কোপিং কল বুক করতে পারেন।',
  },
  {
    id: 'contact',
    labelEn: 'Contact',
    labelBn: 'যোগাযোগ',
    guideEn:
      'Send your brief directly here—our system immediately analyzes your requirements so our team can respond faster.',
    guideBn:
      'এখানে আপনার প্রোজেক্টের তথ্য পাঠালে আমাদের সিস্টেম সাথে সাথে তা বিশ্লেষণ করে টিমের কাছে পৌঁছে দেবে।',
  },
];

function MermaidDiagram({ code }: { code: string }) {
  const uid = useId().replace(/:/g, '');
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function renderDiagram() {
      try {
        const mermaid = (await import('mermaid')).default;
        const isDark = document.documentElement.classList.contains('dark');
        mermaid.initialize({
          startOnLoad: false,
          theme: isDark ? 'dark' : 'neutral',
          securityLevel: 'strict',
        });
        const { svg: rendered } = await mermaid.render(`ark-m-${uid}`, code.trim());
        if (!cancelled) {
          setSvg(rendered);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    }
    void renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [code, uid]);

  if (failed) {
    return (
      <pre className="mt-2 overflow-x-auto rounded-xl border border-slate-200/70 bg-slate-900 p-2.5 text-[11px] text-slate-100 dark:border-white/10">
        {code}
      </pre>
    );
  }

  if (!svg) {
    return (
      <div className="mt-2 rounded-xl border border-slate-200/70 bg-white/70 p-3 text-[11px] text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
        Rendering diagram...
      </div>
    );
  }

  return (
    <div
      className="mt-2 overflow-x-auto rounded-xl border border-slate-200/80 bg-white p-2.5 dark:border-white/10 dark:bg-[#0b0e14] [&_svg]:max-w-full [&_svg]:h-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

function MessageContent({ content }: { content: string }) {
  const parts = content.split(/```mermaid\s*\n([\s\S]*?)```/gi);
  if (parts.length === 1) {
    return <>{content}</>;
  }
  return (
    <div className="space-y-2">
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <MermaidDiagram key={idx} code={part} />
        ) : part.trim() ? (
          <div key={idx} className="whitespace-pre-wrap">
            {part.trim()}
          </div>
        ) : null
      )}
    </div>
  );
}

export function ArkAssistant() {
  const [open, setOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      content:
        "Hi, I'm Ark from Innovation Ark. I can walk you through our work, answer questions in English or বাংলা, and help scope your project.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const speakText = useCallback(
    async (text: string, targetLang: Lang) => {
      if (!voiceEnabled) return;
      const cleanForSpeech = text.replace(/```mermaid[\s\S]*?```/gi, '').trim();
      if (!cleanForSpeech) return;
      stopAudio();
      setSpeaking(true);
      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleanForSpeech, lang: targetLang }),
        });
        if (res.ok) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          audioRef.current = audio;
          audio.onended = () => {
            URL.revokeObjectURL(url);
            setSpeaking(false);
          };
          audio.onerror = () => {
            URL.revokeObjectURL(url);
            setSpeaking(false);
          };
          await audio.play();
          return;
        }
      } catch {
        // Fallback to browser SpeechSynthesis below
      }

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(cleanForSpeech);
        utter.lang = targetLang === 'bn' ? 'bn-BD' : 'en-US';
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utter);
      } else {
        setSpeaking(false);
      }
    },
    [voiceEnabled, stopAudio]
  );

  const toggleLanguage = () => {
    const next: Lang = lang === 'en' ? 'bn' : 'en';
    setLang(next);
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content:
          next === 'bn'
            ? 'হ্যালো! আমি আর্ক, ইনোভেশনআর্ক থেকে। এখন আমরা বাংলায় কথা বলতে পারি—ওয়েবসাইট ঘুরে দেখতে নিচের যেকোনো সেকশনে ক্লিক করুন বা আপনার প্রশ্ন লিখুন।'
            : "Switched to English. Ask anything about Innovation Ark's web & mobile work, or pick a section above for a quick tour.",
      },
    ]);
  };

  const handleTourStop = (stop: TourStop) => {
    const el = document.getElementById(stop.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const guideText = lang === 'bn' ? stop.guideBn : stop.guideEn;
    setMessages((prev) => [...prev, { role: 'assistant', content: guideText }]);
    if (voiceEnabled) {
      void speakText(guideText, lang);
    }
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    if (!textOverride) setInput('');
    const nextMessages: ChatMsg[] = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/ark-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.slice(-8),
          lang,
          temperature: 0.3,
        }),
      });
      const data = await res.json();
      const reply =
        data.reply ||
        (lang === 'bn'
          ? 'দুঃখিত, এই মুহূর্তে উত্তর দিতে পারছি না। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।'
          : 'Sorry, I could not connect right now. Please try again in a moment.');
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      if (voiceEnabled) {
        const detectedLang: Lang = /[\u0980-\u09FF]/.test(reply) ? 'bn' : lang;
        void speakText(reply, detectedLang);
      }
    } catch {
      const errMsg =
        lang === 'bn'
          ? 'নেটওয়ার্ক সমস্যার কারণে সংযোগ করা যায়নি।'
          : 'Network error while reaching Ark.';
      setMessages((prev) => [...prev, { role: 'assistant', content: errMsg }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 font-sans">
      {/* Subtle, editorial first-impression welcome card */}
      {!open && showWelcome && (
        <div className="max-w-[280px] rounded-2xl border border-slate-200/90 bg-white/95 p-4 text-xs text-slate-700 shadow-xl shadow-slate-950/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#0b0e14]/95 dark:text-slate-200 dark:shadow-black/50">
          <div className="flex items-start justify-between gap-2.5">
            <p className="leading-relaxed">
              {lang === 'bn'
                ? 'হ্যালো, আমি আর্ক। ওয়েবসাইটটি ঘুরে দেখবেন নাকি প্রোজেক্ট নিয়ে কথা বলবেন?'
                : "Hi, I'm Ark. Want a quick tour of our studio or help scoping a project?"}
            </p>
            <button
              type="button"
              onClick={() => setShowWelcome(false)}
              className="rounded-md p-0.5 text-slate-400 transition hover:text-slate-900 dark:hover:text-white"
              aria-label="Dismiss welcome"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(true);
                setShowWelcome(false);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              {lang === 'bn' ? 'কথা বলুন' : 'Talk to Ark'}
              <ArrowUpRight className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 transition hover:border-slate-400 hover:text-slate-900 dark:border-white/15 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>
          </div>
        </div>
      )}

      {/* Architectural Chat Panel matching Innovation Ark design system */}
      {open && (
        <div className="flex h-[530px] w-[355px] sm:w-[395px] flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xl shadow-slate-950/15 backdrop-blur-xl dark:border-white/12 dark:bg-[#07090d]/95 dark:shadow-black/70">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-xs">
                <img
                  src="/images/logo_mark.png"
                  alt="Innovation Ark"
                  className="h-full w-full object-contain"
                />
                <span
                  className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#07090d] ${
                    speaking ? 'bg-blue-500 animate-pulse' : 'bg-emerald-500'
                  }`}
                />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                  Ark
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {speaking
                    ? lang === 'bn'
                      ? 'কথা বলছে...'
                      : 'Speaking...'
                    : lang === 'bn'
                      ? 'ইনোভেশনআর্ক স্টুডিও'
                      : 'Innovation Ark Studio'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLanguage}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/30"
              >
                {lang === 'en' ? 'বাংলা' : 'EN'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (voiceEnabled) stopAudio();
                  setVoiceEnabled((v) => !v);
                }}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label="Toggle voice"
              >
                {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopAudio();
                  setOpen(false);
                }}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label="Close Ark"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Guided Tour Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200/70 bg-white/60 px-3 py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden dark:border-white/10 dark:bg-white/[0.02]">
            {TOUR_STOPS.map((stop) => (
              <button
                key={stop.id}
                type="button"
                onClick={() => handleTourStop(stop)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
              >
                <span>{lang === 'bn' ? stop.labelBn : stop.labelEn}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </button>
            ))}
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-[13px] leading-relaxed"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 ${
                    m.role === 'user'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                      : 'border border-slate-200/70 bg-slate-100/80 text-slate-800 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200'
                  }`}
                >
                  <MessageContent content={m.content} />
                </div>
              </div>
            ))}
            {messages.length <= 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_ASKS.map((q) => {
                  const label = lang === 'bn' ? q.bn : q.en;
                  return (
                    <button
                      key={q.en}
                      type="button"
                      onClick={() => void sendMessage(label)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/30"
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}
            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200/70 bg-slate-100/80 px-3.5 py-2.5 text-slate-500 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" />
                </div>
              </div>
            )}
          </div>

          {/* Input Bar (Clean, no mic icon) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="flex items-center gap-2 border-t border-slate-200/80 bg-slate-50/70 px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.02]"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'bn' ? 'আপনার প্রশ্ন লিখুন...' : 'Ask about services, flow, or work...'}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-slate-400 focus:outline-none dark:border-white/10 dark:bg-[#0b0e14] dark:text-white dark:placeholder-slate-500 dark:focus:border-white/30"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-slate-900 p-2 text-white transition hover:bg-slate-800 disabled:opacity-40 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Clean Brand Launcher Button using Innovation Ark's real logo_mark.png */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setShowWelcome(false);
        }}
        className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/95 px-3.5 text-xs font-medium text-slate-900 shadow-lg shadow-slate-950/10 backdrop-blur-xl transition-all hover:border-slate-300 hover:shadow-xl dark:border-white/15 dark:bg-[#0d1118]/95 dark:text-white dark:shadow-black/60 dark:hover:border-white/30"
        aria-label="Toggle Ark Assistant"
      >
        {open ? (
          <X className="h-4 w-4" />
        ) : (
          <>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/80 bg-white p-1">
              <img
                src="/images/logo_mark.png"
                alt=""
                className="h-full w-full object-contain"
              />
            </span>
            <span className="pr-1 tracking-tight">Ask Ark</span>
          </>
        )}
      </button>
    </div>
  );
}
