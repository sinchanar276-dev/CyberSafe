import { useState } from 'react';
import {
  ExternalLink,
  Globe,
  Lock,
  Menu,
  Moon,
  PhoneCall,
  Sun,
  X,
} from 'lucide-react';
import type { ActiveView, AuthUser, Language, ThemeMode } from '../types/cybersafe';
import type { TranslationCopy } from '../data/translations';

interface NavbarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  currentUser: AuthUser | null;
  copy: TranslationCopy;
}

export function Navbar({
  activeView,
  onNavigate,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  currentUser,
  copy,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: ActiveView; label: string }> = [
    { id: 'home', label: copy.nav.home },
    { id: 'url-checker', label: copy.nav.urlChecker },
    { id: 'message-analyzer', label: copy.nav.scamAnalyzer },
    { id: 'password-checker', label: copy.nav.passwordChecker },
    { id: 'wifi-safety', label: copy.nav.wifiSafety },
    { id: 'app-safety', label: copy.nav.appSafety },
  ];

  const handleSelect = (view: ActiveView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  const helplineShortLabel =
    language === 'hi' ? 'साइबर हेल्पलाइन' : language === 'kn' ? 'ಸೈಬರ್ ಸಹಾಯವಾಣಿ' : 'Cyber Helpline';

  return (
    <header className="sticky top-0 z-40 w-full pt-[env(safe-area-inset-top)] bg-white/95 dark:bg-[#0A0A12]/95 backdrop-blur-md border-b border-cyan-600/30 dark:border-[#00F0FF]/40">
      {/* Row 1: Brand + Direct Helpline Quick-Access + Right-side Utilities & Emergency CTA */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="inline-flex items-center gap-1.5 sm:gap-2 h-9 text-slate-900 dark:text-white font-display font-extrabold text-sm sm:text-xl tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
        >
          <img
            src="/src/assets/images/cybersafe_logo_mark_1797351867240.jpg"
            alt="CyberSafe logo"
            referrerPolicy="no-referrer"
            className="w-7 h-7 sm:w-8 sm:h-8 cyber-clip-sm object-cover border border-cyan-600/45 dark:border-[#00F0FF]/55 bg-[#0A0A12] shrink-0"
          />
          <span>CyberSafe</span>
        </button>

        {/* Center Fill: Direct Indian Cyber Helpline Quick-Access */}
        <div className="hidden md:flex items-center justify-center flex-1 min-w-0 overflow-hidden gap-2 lg:gap-3 px-2">
          <a
            href="tel:1930"
            className="cyber-clip-sm inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 lg:px-3 border border-emerald-500/50 dark:border-emerald-400/45 bg-emerald-50/80 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-xs font-mono whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="font-bold tabular-nums">1930</span>
            <span className="text-[11px] opacity-85 hidden xl:inline">· {helplineShortLabel}</span>
          </a>

          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex cyber-clip-sm items-center gap-1.5 h-8 sm:h-9 px-2.5 lg:px-3 border border-cyan-600/35 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#101322] text-cyan-800 dark:text-[#00F0FF] hover:border-cyan-700 dark:hover:border-[#FCEE0A] text-[11px] font-mono whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
          >
            <span>cybercrime.gov.in</span>
            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Right Utilities (Language, Theme, Account) + Primary CTA + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Selector */}
          <div className="cyber-clip-sm inline-flex items-center gap-1 h-8 sm:h-9 px-1.5 sm:px-2 bg-slate-50 dark:bg-[#101322] border border-slate-300 dark:border-[#00F0FF]/40 focus-within:ring-2 focus-within:ring-[#00F0FF] shrink-0">
            <Globe
              className="w-3.5 h-3.5 text-cyan-700 dark:text-[#00F0FF] shrink-0"
              aria-hidden="true"
            />
            <label htmlFor="cybersafe-lang-select" className="sr-only">
              {copy.toolbar.languageLabel}
            </label>
            <select
              id="cybersafe-lang-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              aria-label={copy.toolbar.languageLabel}
              className="bg-transparent text-slate-800 dark:text-slate-100 text-[11px] sm:text-xs font-mono font-medium focus:outline-none cursor-pointer max-w-[64px] sm:max-w-none pr-0.5"
            >
              <option value="en" className="bg-white dark:bg-[#0A0A12]">EN</option>
              <option value="hi" className="bg-white dark:bg-[#0A0A12]">हिन्दी</option>
              <option value="kn" className="bg-white dark:bg-[#0A0A12]">ಕನ್ನಡ</option>
            </select>
          </div>

          {/* Theme Toggle (desktop/tablet; also in mobile drawer on <640px) */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? copy.toolbar.themeLight : copy.toolbar.themeDark}
            aria-label={theme === 'dark' ? copy.toolbar.themeLight : copy.toolbar.themeDark}
            className="hidden sm:inline-flex cyber-clip-sm items-center justify-center w-9 h-9 bg-slate-50 dark:bg-[#101322] border border-slate-300 dark:border-[#00F0FF]/40 text-slate-800 dark:text-[#00F0FF] hover:border-cyan-600 dark:hover:border-[#FCEE0A] shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FCEE0A] shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-cyan-700 shrink-0" aria-hidden="true" />
            )}
          </button>

          {/* Account / Sign In */}
          <button
            type="button"
            onClick={() => handleSelect('account')}
            className={`hidden sm:inline-flex cyber-clip-sm items-center justify-center gap-1.5 h-9 px-2.5 lg:px-3 border text-xs font-semibold max-w-[124px] lg:max-w-[155px] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
              activeView === 'account'
                ? 'border-cyan-600 bg-cyan-600 text-white dark:border-[#00F0FF] dark:bg-[#00F0FF] dark:text-[#0A0A12]'
                : 'bg-slate-50 dark:bg-[#101322] border-slate-300 dark:border-[#00F0FF]/40 text-slate-800 dark:text-[#00F0FF] hover:border-cyan-600 dark:hover:border-[#00F0FF]'
            }`}
          >
            <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {currentUser
                ? `${currentUser.role === 'admin' ? copy.nav.adminPrefix : copy.nav.accountPrefix}: ${currentUser.displayName}`
                : copy.nav.accountBtn}
            </span>
          </button>

          {/* Primary Emergency CTA */}
          <button
            type="button"
            onClick={() => handleSelect('emergency')}
            className={`cyber-cta-clip inline-flex items-center justify-center h-8 sm:h-9 px-2.5 sm:px-3.5 text-[11px] sm:text-xs font-display font-bold tracking-wide whitespace-nowrap max-w-[112px] sm:max-w-[140px] lg:max-w-none shrink-0 transition-colors duration-150 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
              activeView === 'emergency'
                ? 'bg-[#B8002B] text-white ring-2 ring-rose-300 dark:ring-white/80'
                : 'bg-[#D90033] hover:bg-[#b8002b] dark:bg-[#E10035] dark:hover:bg-[#c2002d] text-white'
            }`}
          >
            <span className="truncate">{copy.nav.emergencyCta}</span>
          </button>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 cyber-clip-sm border border-cyan-600/40 dark:border-[#00F0FF]/50 text-slate-800 dark:text-[#00F0FF] hover:bg-slate-100 dark:hover:bg-[#00F0FF]/10 transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Row 2: Dedicated spacious navigation bar (desktop/laptop) */}
      <div className="hidden lg:block border-t border-slate-200/80 dark:border-[#00F0FF]/20 bg-slate-50/70 dark:bg-[#080911]/90">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-center gap-5 xl:gap-9 h-11"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex items-center h-full px-1 text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                    isActive
                      ? 'text-cyan-700 dark:text-[#00F0FF]'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-[#00F0FF]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-cyan-600 dark:bg-[#00F0FF]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-cyan-600/30 dark:border-[#00F0FF]/30 bg-white dark:bg-[#0A0A12] px-3 py-3 space-y-1 max-h-[75dvh] overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-2.5 text-sm font-semibold tracking-wide transition-colors cyber-clip-sm ${
                  isActive
                    ? 'bg-cyan-50 text-cyan-800 dark:bg-[#00F0FF]/15 dark:text-[#00F0FF]'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-2 mt-2 border-t border-slate-200 dark:border-[#00F0FF]/20 space-y-1.5 sm:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-semibold cyber-clip-sm text-slate-700 dark:text-[#00F0FF] hover:bg-slate-100 dark:hover:bg-slate-800/70"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#FCEE0A] shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-cyan-700 shrink-0" aria-hidden="true" />
              )}
              <span>{theme === 'dark' ? copy.toolbar.themeLight : copy.toolbar.themeDark}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelect('account')}
              className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm font-semibold cyber-clip-sm ${
                activeView === 'account'
                  ? 'bg-cyan-600 text-white dark:bg-[#00F0FF] dark:text-[#0A0A12]'
                  : 'text-slate-700 dark:text-[#00F0FF] hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {currentUser
                  ? `${currentUser.role === 'admin' ? copy.nav.adminPrefix : copy.nav.accountPrefix}: ${currentUser.displayName}`
                  : copy.nav.accountBtn}
              </span>
            </button>
          </div>

          <p className="px-3 pt-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            {copy.toolbar.localModeNote}
          </p>
        </div>
      )}
    </header>
  );
}
