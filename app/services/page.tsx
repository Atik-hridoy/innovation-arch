import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SERVICES_CATALOG } from '@/lib/services-catalog';

export const metadata: Metadata = {
  title: 'Services | Innovation Ark',
  description:
    'Web platforms, mobile apps, AI workflow automation, and cloud infrastructure—scoped around your business needs.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#070709] text-slate-900 dark:text-slate-100">
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <div className="site-container">
          <header className="max-w-3xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
              Services
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-5xl">
              Choose what fits your business stage.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              You don’t need to know the technical stack before reaching out. Start with the everyday problem you want to solve.
            </p>
          </header>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES_CATALOG.map((service, index) => (
              <article
                key={service.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d1118] sm:p-8"
              >
                <div>
                  <span className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                    0{index + 1}
                  </span>
                  <p className="mt-3 text-xs font-medium italic text-slate-500 dark:text-slate-400">
                    {service.clientNeed}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.oneLiner}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {service.whatWeBuild.slice(0, 3).map((useCase) => (
                      <li key={useCase} className="flex items-center gap-2">
                        <span className="text-blue-600 dark:text-blue-400" aria-hidden="true">•</span>
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                  <a
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <span>{service.exploreLabel}</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                  </a>
                  <a
                    href={`/contact?service=${service.slug}`}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    {service.ctaLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-[#0d1118] sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                Not sure which service fits?
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Tell us what you want to improve. We’ll help clarify the next step.
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100"
            >
              <span>Discuss your requirements</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
