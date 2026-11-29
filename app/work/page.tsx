import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Portfolio } from '@/components/sections/Portfolio';

export const metadata: Metadata = {
  title: 'Selected Work | Innovation Ark',
  description:
    'Explore web platforms, mobile apps, and software products engineered by Innovation Ark.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#070709] text-slate-900 dark:text-slate-100">
      <Header />
      <main className="flex-1 pt-20">
        <Portfolio headingLevel="h1" />
      </main>
      <Footer />
    </div>
  );
}
