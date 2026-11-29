'use client';

import { useEffect, useRef, useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SERVICES_CATALOG } from '@/lib/services-catalog';

export function Services() {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll, manage focus, trap Tab, and restore focus on close
  useEffect(() => {
    if (active === null) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActive(null);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [active]);

  return (
    <section id="services" className="section-shell border-t border-slate-200/70 bg-[#f2f7fb] transition-colors dark:border-white/10 dark:bg-[#0a1019]">
      <div className="site-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Services"
            title="Choose what fits your business stage."
            description="Start from the problem you want to solve—we help you scope the simplest first release."
          />
          <a
            href="/services"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <span>Compare all services</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SERVICES_CATALOG.map((service, index) => (
            <div
              key={service.slug}
              className="group relative isolate flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#0d1118] dark:hover:border-blue-500/40 sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-xs font-semibold">
                  <span className="font-mono text-blue-600 dark:text-blue-400">0{index + 1}</span>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Quick view: ${service.title}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-blue-400"
                  >
                    <span>Quick view</span>
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">open_in_new</span>
                  </button>
                </div>

                <p className="text-xs font-medium italic text-slate-500 dark:text-slate-400">
                  {service.clientNeed}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.oneLiner}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.whatWeBuild.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                <a
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  <span>{service.exploreLabel}</span>
                  <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
                <a
                  href={`/contact?service=${service.slug}`}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                >
                  {service.ctaLabel}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Unsure CTA */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d1118] sm:flex-row sm:items-center sm:p-7">
          <div>
            <h3 className="text-base font-semibold text-slate-950 dark:text-white sm:text-lg">
              Not sure which service fits?
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Tell us what you want to improve. We’ll help clarify the next step.
            </p>
          </div>
          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100"
          >
            <span>Discuss your requirements</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </div>

      {/* Accessible Quick-View Modal */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-950/75 p-0 sm:p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-dialog-title"
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-2xl dark:border-white/10 dark:bg-[#0d1118] text-slate-950 dark:text-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-white/10">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                  Service overview
                </p>
                <h3 id="service-dialog-title" className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight">
                  {SERVICES_CATALOG[active].title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActive(null)}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label="Close service details"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">close</span>
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {SERVICES_CATALOG[active].heroIntro}
            </p>

            <div className="mt-5 rounded-xl border border-blue-200/70 bg-blue-50/60 p-4 dark:border-blue-500/20 dark:bg-blue-500/10">
              <p className="text-xs font-semibold text-blue-900 dark:text-blue-200">
                {SERVICES_CATALOG[active].firstReleaseExample.heading}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-blue-800 dark:text-blue-300">
                {SERVICES_CATALOG[active].firstReleaseExample.body}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Typical deliverables
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {SERVICES_CATALOG[active].deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300">
                    <span className="text-blue-600 dark:text-blue-400 font-bold" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
              <a
                href={`/services/${SERVICES_CATALOG[active].slug}`}
                className="flex-1 text-center rounded-xl border border-slate-300 py-3 px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
              >
                {SERVICES_CATALOG[active].exploreLabel}
              </a>
              <a
                href={`/contact?service=${SERVICES_CATALOG[active].slug}`}
                className="flex-1 text-center rounded-xl bg-slate-950 py-3 px-4 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100"
              >
                {SERVICES_CATALOG[active].ctaLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Services;
