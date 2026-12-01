'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Sparkles,
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Compass,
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

const TOUR_STOPS: TourStop[] = [
  {
    id: 'services',
    labelEn: 'Services',
    labelBn: 'সার্ভিসসমূহ',
    guideEn:
      'Here are our core services: Web Platforms (Next.js, Django, PostgreSQL) and Cross-Platform & Native Mobile Apps (Flutter, Kotlin, Java). Tell me what you want to build!',
    guideBn:
      'এখানে আমাদের মূল সার্ভিসগুলো রয়েছে: ওয়েব প্ল্যাটফর্ম এবং মোবাইল অ্যাপ ডেভেলপমেন্ট (Flutter ও Native Android)। আপনি কী ধরনের প্রোজেক্ট করতে চান বলুন!',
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
    labelBn: 'কাজের ধাপ',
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
      'Send your brief directly here—our AI immediately analyzes your requirements so our team can respond faster.',
    guideBn:
      'এখানে আপনার প্রোজেক্টের তথ্য পাঠালে আমাদের এআই সাথে সাথে তা বিশ্লেষণ করে টিমের কাছে পৌঁছে দেবে।',
  },
];

export function ArkAssistant() {
  const [open, setOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      content:
        "Hi! I'm Ark, InnovationArk's AI guide. I can walk you through our website, answer questions in English or বাংলা, and help scope your project.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(true);
    }, 1500);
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
      stopAudio();
      setSpeaking(true);
      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, lang: targetLang }),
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
        const utter = new SpeechSynthesisUtterance(text);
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
            ? 'হ্যালো! আমি আর্ক, ইনোভেশনআর্কের এআই অ্যাসিস্ট্যান্ট। এখন আমরা বাংলায় কথা বলতে পারি—ওয়েবসাইট ঘুরে দেখতে চাইলে নিচের যেকোনো সেকশনে ক্লিক করুন বা আপনার প্রশ্ন লিখুন।'
            : "Switched to English! Ask me anything about InnovationArk's web & mobile engineering, or click a section below for a guided tour.",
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
    void speakText(guideText, lang);
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    setInput('');
    const nextMessages: ChatMsg[] = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/ark-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.slice(-8),
          temperature: 0.3,
          max_tokens: 400,
        }),
      });
      const data = await res.json();
      const reply =
        data.reply ||
        (lang === 'bn'
          ? 'দুঃখিত, এই মুহূর্তে উত্তর দিতে পারছি না। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।'
          : 'Sorry, I could not reach Ark AI right now. Please try again in a moment.');
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      const detectedLang: Lang = /[\u0980-\u09FF]/.test(reply) ? 'bn' : lang;
      void speakText(reply, detectedLang);
    } catch {
      const errMsg =
        lang === 'bn'
          ? 'নেটওয়ার্ক সমস্যার কারণে সংযোগ করা যায়নি।'
          : 'Network error while reaching Ark AI.';
      setMessages((prev) => [...prev, { role: 'assistant', content: errMsg }]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    if (typeof window === 'undefined') return;
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) return;

    const rec = new SpeechRec() as {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
    };
    rec.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    rec.onresult = (ev) => {
      const transcript = ev.results?.[0]?.[0]?.transcript;
      if (transcript) {
        void sendMessage(transcript);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* First-impression welcome bubble */}
      {!open && showWelcome && (
        <div className="max-w-[270px] rounded-2xl border border-violet-500/30 bg-[#0d101b]/95 px-4 py-3 text-xs text-slate-200 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-start justify-between gap-2">
            <p className="leading-relaxed">
              {lang === 'bn'
                ? 'হ্যালো! আমি আর্ক—ওয়েবসাইটটি ঘুরে দেখবেন নাকি কিছু জানতে চান?'
                : "Hi! I'm Ark—want a quick tour of InnovationArk or have a question?"}
            </p>
            <button
              type="button"
              onClick={() => setShowWelcome(false)}
              className="text-slate-400 hover:text-white"
              aria-label="Dismiss welcome"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(true);
                setShowWelcome(false);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-violet-500"
            >
              <Compass className="h-3 w-3" />
              {lang === 'bn' ? 'শুরু করুন' : 'Start Tour'}
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className="rounded-lg border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-slate-500"
            >
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>
          </div>
        </div>
      )}

      {/* Expanded Chat Panel */}
      {open && (
        <div className="flex h-[520px] w-[355px] sm:w-[390px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0b0d15]/95 shadow-2xl backdrop-blur-xl">
          {/* Header with animated Avatar */}
          <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#101423] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-md">
                <Sparkles className={`h-4 w-4 ${speaking ? 'animate-pulse' : ''}`} />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#101423] bg-emerald-400" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Ark AI</div>
                <div className="text-[11px] text-slate-400">
                  {speaking
                    ? lang === 'bn'
                      ? 'কথা বলছে...'
                      : 'Speaking...'
                    : lang === 'bn'
                      ? 'ইনোভেশনআর্ক গাইড'
                      : 'InnovationArk Guide'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLanguage}
                className="rounded-md border border-slate-700 px-2 py-1 text-[11px] font-medium text-slate-200 hover:border-violet-400"
              >
                {lang === 'en' ? 'বাংলা' : 'EN'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (voiceEnabled) stopAudio();
                  setVoiceEnabled((v) => !v);
                }}
                className="rounded-md p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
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
                className="rounded-md p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
                aria-label="Close Ark assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Guided Website Tour Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-800/70 bg-[#0d101b] px-3 py-2">
            {TOUR_STOPS.map((stop) => (
              <button
                key={stop.id}
                type="button"
                onClick={() => handleTourStop(stop)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-200 transition hover:border-violet-500/60 hover:text-white"
              >
                <span>{lang === 'bn' ? stop.labelBn : stop.labelEn}</span>
                <ArrowUpRight className="h-3 w-3 text-cyan-400" />
              </button>
            ))}
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs leading-relaxed">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 ${
                    m.role === 'user'
                      ? 'bg-violet-600 text-white'
                      : 'border border-slate-800 bg-[#14192b] text-slate-200'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-slate-800 bg-[#14192b] px-3.5 py-2 text-slate-400">
                  {lang === 'bn' ? 'ভাবছি...' : 'Thinking...'}
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="flex items-center gap-2 border-t border-slate-800/80 bg-[#101423] px-3 py-2.5"
          >
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`rounded-xl p-2 transition ${
                listening
                  ? 'bg-rose-500/20 text-rose-400'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
              aria-label="Voice input"
            >
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'bn' ? 'প্রশ্ন লিখুন বা বলুন...' : 'Ask about our services...'}
              className="flex-1 rounded-xl border border-slate-700 bg-[#0b0d15] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-violet-600 p-2 text-white transition hover:bg-violet-500 disabled:opacity-50"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Animated Avatar Button */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setShowWelcome(false);
        }}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 text-white shadow-xl shadow-violet-900/40 transition-transform hover:scale-105"
        aria-label="Open Ark AI Avatar"
      >
        <span className="absolute inset-0 rounded-full bg-violet-500/40 animate-ping opacity-30" />
        {open ? <X className="relative h-6 w-6" /> : <Sparkles className="relative h-6 w-6" />}
      </button>
    </div>
  );
}
