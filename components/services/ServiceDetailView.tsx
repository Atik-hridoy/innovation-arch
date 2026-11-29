'use client';

import { useState } from 'react';
import { ServiceDefinition } from '@/lib/services-catalog';
import { AutomationDemo } from './AutomationDemo';

export function ServiceDetailView({ service }: { service: ServiceDefinition }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="site-container py-12 sm:py-16 lg:py-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <a href="/" className="hover:text-slate-900 dark:hover:text-white">Home</a>
        <span aria-hidden="true">/</span>
        <a href="/services" className="hover:text-slate-900 dark:hover:text-white">Services</a>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-900 dark:text-white">{service.title}</span>
      </nav>

      {/* Hero Intro */}
      <header className="max-w-3xl">
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
          {service.title}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-5xl">
          {service.heroIntro}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {service.oneLiner}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`/contact?service=${service.slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100"
          >
            <span>{service.ctaLabel}</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
          </a>
          <a
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
          >
            <span>All services</span>
          </a>
        </div>
      </header>

      {/* What We Build + Scope + Example First Release */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d1118] sm:p-8">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
            What we can build
          </h2>
          <ul className="mt-4 space-y-2.5">
            {service.whatWeBuild.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                <span className="mt-0.5 text-blue-600 dark:text-blue-400 font-bold" aria-hidden="true">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-7 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Common scope items
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {service.possibleScope.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d1118] sm:p-8">
          <div>
            <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
              What you receive (Deliverables)
            </h2>
            <ul className="mt-4 space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-xl border border-blue-200/80 bg-blue-50/70 p-4 dark:border-blue-500/20 dark:bg-blue-500/10">
            <p className="text-xs font-semibold text-blue-900 dark:text-blue-200">
              {service.firstReleaseExample.heading}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-blue-800 dark:text-blue-300">
              {service.firstReleaseExample.body}
            </p>
          </div>
        </section>
      </div>

      {/* Illustrative Demo (AI & Automation only) */}
      {service.hasAutomationDemo && (
        <section className="mt-10">
          <AutomationDemo />
        </section>
      )}

      {/* Process */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d1118] sm:p-8">
        <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
          How we work from idea to release
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {service.processSteps.map((step, i) => (
            <div
              key={step}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <span className="text-[11px] font-mono font-semibold text-blue-600 dark:text-blue-400">
                0{i + 1}
              </span>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Service FAQs */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
          Common questions about {service.title}
        </h2>
        <div className="mt-4 space-y-2.5">
          {service.faqs.map((faq, idx) => (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0d1118]"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                aria-expanded={openFaq === idx}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-slate-900 dark:text-white pr-4">
                  {faq.question}
                </span>
                <span
                  className={`material-symbols-outlined text-slate-400 transition-transform ${
                    openFaq === idx ? 'rotate-180 text-blue-600' : ''
                  }`}
                  aria-hidden="true"
                >
                  keyboard_arrow_down
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-950 p-7 text-white dark:border-white/10 sm:flex-row sm:items-center sm:p-9">
        <div>
          <h2 className="text-xl font-semibold sm:text-2xl">
            Ready to scope your {service.shortTitle.toLowerCase()}?
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Share what you want to improve—we’ll help define a practical first release.
          </p>
        </div>
        <a
          href={`/contact?service=${service.slug}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-100"
        >
          <span>{service.ctaLabel}</span>
          <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
        </a>
      </section>
    </div>
  );
}
