import type { ActiveView } from '../types/cybersafe';
import type { TranslationCopy } from '../data/translations';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterProps {
  onNavigate: (view: ActiveView) => void;
  copy: TranslationCopy;
}

export function Footer({ onNavigate, copy }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-cyan-600/30 dark:border-[#00F0FF]/35 bg-white/95 dark:bg-[#0A0A12]/95 mt-10 sm:mt-16">
      <div className="h-1.5 w-full cyber-hazard-stripe opacity-80" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 font-display font-bold text-lg tracking-wide text-slate-900 dark:text-white">
              <img
                src="/src/assets/images/cybersafe_logo_mark_1797351867240.jpg"
                alt="CyberSafe logo"
                referrerPolicy="no-referrer"
                className="w-7 h-7 cyber-clip-sm object-cover border border-cyan-600/45 dark:border-[#00F0FF]/55 bg-[#0A0A12] shrink-0"
              />
              <span>CyberSafe</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">
              {copy.footer.tagline}
            </p>
            <p className="text-xs font-mono text-cyan-700 dark:text-[#00F0FF]/75 tracking-wide">
              CyberSafe · Public Awareness
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#FCEE0A]">
              {copy.footer.modulesHeading}
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('url-checker')}
                  className="hover:text-cyan-700 dark:hover:text-[#00F0FF] transition-colors text-xs sm:text-sm font-medium"
                >
                  {copy.nav.urlChecker}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('message-analyzer')}
                  className="hover:text-cyan-700 dark:hover:text-[#00F0FF] transition-colors text-xs sm:text-sm font-medium"
                >
                  {copy.nav.scamAnalyzer}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('password-checker')}
                  className="hover:text-cyan-700 dark:hover:text-[#00F0FF] transition-colors text-xs sm:text-sm font-medium"
                >
                  {copy.nav.passwordChecker}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wifi-safety')}
                  className="hover:text-cyan-700 dark:hover:text-[#00F0FF] transition-colors text-xs sm:text-sm font-medium"
                >
                  {copy.nav.wifiSafety}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('app-safety')}
                  className="hover:text-cyan-700 dark:hover:text-[#00F0FF] transition-colors text-xs sm:text-sm font-medium"
                >
                  {copy.nav.appSafety}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]">
              {copy.footer.noticeHeading}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {copy.footer.noticeBody}
            </p>
            <div>
              <PWAInstallButton />
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-[#00F0FF]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <span>{copy.footer.bottomLeft}</span>
          <span>{copy.footer.bottomRight}</span>
        </div>
      </div>
    </footer>
  );
}
