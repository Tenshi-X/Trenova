'use client';

import Link from 'next/link';
import { Play } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import TerminalDemo from './TerminalDemo';

export default function TerminalHero() {
  const { t } = useLanguage();

  return (
    <section className="bg-background px-6 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-12">
        <div className="min-w-0">
          <h1 className="font-mono text-[clamp(1.5rem,7.6vw,3rem)] font-bold leading-[1.12] tracking-tight text-foreground lg:text-[clamp(2rem,3.6vw,3rem)]">
            {t('lp_hero_title_prefix')}<span className="text-slate-500">{'//'}</span><wbr /><span className="text-neon">{t('lp_hero_title_accent')}</span>
          </h1>
          <p className="mt-4 text-xl font-semibold text-foreground sm:text-2xl">
            {t('lp_hero_intro')}
          </p>
          <p className="mt-3 max-w-[43ch] text-base leading-relaxed text-slate-400">
            {t('lp_hero_intro_desc')}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="#pricing" className="inline-flex min-h-11 items-center justify-center rounded-sm bg-neon px-4 py-2 text-sm font-bold text-background hover:bg-neon-dark">
              {t('lp_hero_btn_start')}
            </Link>
            <Link href="#demo" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-slate-700 px-4 py-2 text-sm font-semibold text-foreground hover:border-neon hover:text-neon">
              <Play size={15} aria-hidden="true" /> {t('lp_hero_btn_how')}
            </Link>
            <Link href="/sign-in" className="inline-flex min-h-11 items-center rounded-sm px-2 py-2 text-sm font-semibold text-slate-400 hover:text-foreground hover:underline">
              {t('nav_login')}
            </Link>
          </div>
        </div>

        <TerminalDemo />
      </div>
    </section>
  );
}
