'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { createContact } from '@/lib/api';
import { getServiceBySlug } from '@/lib/services-catalog';

const NEED_OPTIONS = [
  'Web platform',
  'Mobile app',
  'Automation',
  'Cloud support',
  'Not sure',
];

const BUDGET_OPTIONS = [
  'Need guidance',
  'Under $1,500',
  '$1,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000+',
];

const TIMELINE_OPTIONS = ['Flexible', 'Have a target date'];

const BRIEF_HELPERS: Record<string, string> = {
  'Web platform':
    'For example: We need a portal where customers can place orders and our staff can update delivery status.',
  'Mobile app':
    'For example: We need a student or customer app where users can view schedules, receive updates, and submit requests.',
  Automation:
    'For example: Our accounts team receives supplier invoices as PDFs and manually copies totals into a spreadsheet every day.',
  'Cloud support':
    'For example: We already have a web application and want to organize VPS deployment, automated backups, and uptime alerts.',
  'Not sure':
    'For example: Our team tracks orders in Excel and WhatsApp, and we want a cleaner way to manage stock and customer updates.',
};

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const serviceSlug = searchParams.get('service') || '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState('Web platform');
  const [brief, setBrief] = useState('');
  const [budget, setBudget] = useState('Need guidance');
  const [timeline, setTimeline] = useState('Flexible');
  const [targetDate, setTargetDate] = useState('');
  const [deadlineContext, setDeadlineContext] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    brief?: string;
  }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (!serviceSlug) return;
    const matched = getServiceBySlug(serviceSlug);
    if (matched) {
      setNeed(matched.contactOption);
    }
  }, [serviceSlug]);

  const validate = () => {
    const next: { name?: string; email?: string; brief?: string } = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address so we can reply.';
    }
    if (!brief.trim()) {
      next.brief = 'Please share a short summary of what you want to build or improve.';
    }
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!validate()) return;

    setStatus('sending');
    const timelineLine =
      timeline === 'Have a target date'
        ? `Desired timeline: Target date ${targetDate || 'not specified'}${
            deadlineContext.trim() ? ` (${deadlineContext.trim()})` : ''
          }`
        : `Desired timeline: ${timeline}`;

    const formattedMessage = [
      `What they need: ${need}`,
      `Budget range: ${budget}`,
      timelineLine,
      '',
      brief.trim(),
    ].join('\n');

    try {
      await createContact({
        name: name.trim(),
        email: email.trim(),
        message: formattedMessage,
        service_needed: need,
        budget_range: budget,
        timeline,
        target_date: timeline === 'Have a target date' ? targetDate : '',
        deadline_context:
          timeline === 'Have a target date' ? deadlineContext.trim() : '',
      });
      setStatus('success');
      setName('');
      setEmail('');
      setBrief('');
      setTargetDate('');
      setDeadlineContext('');
      setFieldErrors({});
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
          <span className="material-symbols-outlined text-2xl" aria-hidden="true">check_circle</span>
        </div>
        <h2 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">
          Your enquiry has been received.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          We’ll review your brief and reply with questions or a suggested next step.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-white/15 dark:bg-white/10 dark:text-white"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0d1118] sm:p-8 space-y-5"
    >
      <div className="border-b border-slate-100 pb-3 dark:border-white/10">
        <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
          Written enquiry
        </p>
        <h2 className="mt-1 text-lg font-semibold text-slate-950 dark:text-white">
          Send a project brief
        </h2>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs leading-relaxed text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
        >
          <p className="font-semibold">
            We couldn’t send your enquiry. Your message is still here—please try again.
          </p>
          <p className="mt-1">
            You can also email us directly at{' '}
            <a href="mailto:hello@innovationark.co" className="underline font-semibold">
              hello@innovationark.co
            </a>
            .
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Your name"
            aria-invalid={Boolean(fieldErrors.name)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-white/10 dark:bg-slate-900/60 dark:focus:border-blue-500"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="Where you’d like us to reply"
            aria-invalid={Boolean(fieldErrors.email)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm outline-none focus:border-blue-600 focus:bg-white dark:border-white/10 dark:bg-slate-900/60 dark:focus:border-blue-500"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-need" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
          What do you need?
        </label>
        <select
          id="contact-need"
          value={need}
          onChange={(e) => setNeed(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-blue-600 dark:border-white/10 dark:bg-slate-900"
        >
          {NEED_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-brief" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
          Short brief — What should people be able to do?
        </label>
        <textarea
          id="contact-brief"
          rows={4}
          value={brief}
          onChange={(e) => {
            setBrief(e.target.value);
            if (fieldErrors.brief) setFieldErrors((prev) => ({ ...prev, brief: undefined }));
          }}
          placeholder="Describe your idea in plain words..."
          aria-invalid={Boolean(fieldErrors.brief)}
          aria-describedby="contact-brief-helper"
          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm leading-relaxed outline-none focus:border-blue-600 focus:bg-white dark:border-white/10 dark:bg-slate-900/60 dark:focus:border-blue-500"
        />
        <p id="contact-brief-helper" className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          {BRIEF_HELPERS[need] || BRIEF_HELPERS['Not sure']}
        </p>
        {fieldErrors.brief && (
          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{fieldErrors.brief}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-budget" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Budget range <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <select
            id="contact-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-blue-600 dark:border-white/10 dark:bg-slate-900"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-timeline" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Desired timeline <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <select
            id="contact-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-blue-600 dark:border-white/10 dark:bg-slate-900"
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {timeline === 'Have a target date' && (
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-2">
          <div>
            <label htmlFor="contact-target-date" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Target date
            </label>
            <input
              id="contact-target-date"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 dark:border-white/10 dark:bg-slate-900"
            />
          </div>
          <div>
            <label htmlFor="contact-deadline-context" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Deadline context <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="contact-deadline-context"
              type="text"
              value={deadlineContext}
              onChange={(e) => setDeadlineContext(e.target.value)}
              placeholder="e.g. Preferred launch before Ramadan / event"
              aria-describedby="contact-deadline-helper"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-600 dark:border-white/10 dark:bg-slate-900"
            />
            <p id="contact-deadline-helper" className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Is this a fixed deadline or a preferred launch date?
            </p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100"
      >
        <span>{status === 'sending' ? 'Sending your enquiry…' : 'Send a project brief'}</span>
        <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
      </button>
    </form>
  );
}
