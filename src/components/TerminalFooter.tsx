'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { trenovaSocials } from '@/lib/trenova-socials';

export default function TerminalFooter() {
  const { t } = useLanguage();
  const socialLinks: { label: string; href: string; handle?: string }[] = [
    { label: t('lp_footer_instagram'), ...trenovaSocials.instagram },
    { label: t('lp_footer_discord'), ...trenovaSocials.discord },
    { label: 'Threads', ...trenovaSocials.threads },
    { label: 'Telegram', ...trenovaSocials.telegram },
    { label: 'Email', href: trenovaSocials.email.href, handle: trenovaSocials.email.address },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800 font-mono text-slate-500">
      <div className="container mx-auto px-6 max-w-6xl py-12">
        <div className="grid gap-x-6 gap-y-8 pb-8 border-b border-slate-800 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.1fr)_repeat(3,minmax(0,0.8fr))_minmax(0,1.3fr)]">
          {/* Brand */}
          <div className="sm:col-span-3 lg:col-span-1">
            <div className="text-base font-bold text-neon tracking-[0.08em] mb-2">
              TRENOVA<span className="text-slate-700">{'//'}</span>TERMINAL
            </div>
            <p className="text-[13px] text-slate-600 leading-[1.7] max-w-[260px]">
              {t('lp_footer_brand_desc')}
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:col-span-3 sm:grid-cols-3">
            <div>
              <div className="text-[12px] text-neon/70 tracking-[0.12em] uppercase mb-4">{t('lp_footer_platform')}</div>
              <Link href="#features" className="block text-[13px] text-slate-600 hover:text-slate-300 transition-colors mb-2">{t('lp_footer_features')}</Link>
              <Link href="#how" className="block text-[13px] text-slate-600 hover:text-slate-300 transition-colors mb-2">{t('lp_footer_howit')}</Link>
              <Link href="#pricing" className="block text-[13px] text-slate-600 hover:text-slate-300 transition-colors">{t('lp_footer_pricing')}</Link>
            </div>
            <div>
              <div className="text-[12px] text-neon/70 tracking-[0.12em] uppercase mb-4">{t('lp_footer_support')}</div>
              <Link href="#faq" className="block text-[13px] text-slate-600 hover:text-slate-300 transition-colors mb-2">{t('lp_footer_faq')}</Link>
            </div>
            <div>
              <div className="text-[12px] text-neon/70 tracking-[0.12em] uppercase mb-4">{t('lp_footer_legal')}</div>
              <Link href="/" className="block text-[13px] text-slate-600 hover:text-slate-300 transition-colors mb-2">{t('lp_footer_tos')}</Link>
              <Link href="/" className="block text-[13px] text-slate-600 hover:text-slate-300 transition-colors mb-2">{t('lp_footer_privacy')}</Link>
              <Link href="/" className="block text-[13px] text-slate-600 hover:text-slate-300 transition-colors">{t('lp_footer_refund')}</Link>
            </div>
          </div>

          <nav aria-labelledby="footer-social-heading" className="sm:col-span-3 lg:col-span-1">
            <h2 id="footer-social-heading" className="mb-3 text-[12px] uppercase tracking-[0.12em] text-neon/70">
              {t('lp_footer_socials')}
            </h2>
            <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-1">
              {socialLinks.map(({ label, href, handle }) => {
                const external = href.startsWith('https://');

                return (
                  <li key={href}>
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group inline-flex min-h-11 flex-col justify-center py-1 text-[13px] text-slate-300 transition-colors hover:text-neon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
                    >
                      <span>{label}</span>
                      {handle && <span className="break-all text-[12px] text-slate-400 group-hover:text-neon">{handle}</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-6 text-[12px] text-slate-700 tracking-[0.04em] gap-3 flex-wrap">
          <div>© {new Date().getFullYear()} {t('lp_footer_rights')}</div>
          <div>{t('lp_footer_disclaimer')}</div>
        </div>
      </div>
    </footer>
  );
}
