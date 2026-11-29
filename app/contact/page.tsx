import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactFormClient } from '@/components/sections/ContactFormClient';
import { BookingSection } from '@/components/sections/BookingSection';

export const metadata: Metadata = {
  title: 'Contact & Discovery | Innovation Ark',
  description:
    'Tell us what you want to build or improve, or request a 30-minute discovery call with Innovation Ark.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#070709] text-slate-900 dark:text-slate-100">
      <Header />
      <main className="flex-1 pt-24">
        <section className="site-container pb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
              Contact
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-5xl">
              Tell us what you want to build or improve.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              A rough idea is enough to start the conversation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-96 rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]" />
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>

            <aside className="lg:col-span-5 space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-white/10 dark:bg-[#0d1118] sm:p-8">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                What happens after you write?
              </h2>
              <ol className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex gap-3">
                  <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">01</span>
                  <span>We read your brief and check what you already have in place.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">02</span>
                  <span>We reply with clarifying questions or suggest a 30-minute discovery call.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">03</span>
                  <span>You get a clear first-release scope before committing to development.</span>
                </li>
              </ol>

              <div className="border-t border-slate-200 pt-5 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Direct email
                </p>
                <a
                  href="mailto:hello@innovationark.co"
                  className="mt-1 inline-block text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  hello@innovationark.co
                </a>
              </div>
            </aside>
          </div>
        </section>

        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}
