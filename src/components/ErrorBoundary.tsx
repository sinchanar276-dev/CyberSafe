import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

function parseFriendlyErrorMessage(raw: string): string {
  try {
    const parsed = JSON.parse(raw) as { error?: string; operationType?: string };
    if (parsed && typeof parsed.error === 'string') {
      if (parsed.error.toLowerCase().includes('quota exceeded')) {
        return 'Daily cloud save limit reached. Please try again tomorrow.';
      }
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'Account permission check blocked this action. Please make sure you are signed in with your Google account.';
      }
      return 'Unable to complete this account action right now. Please try again.';
    }
  } catch {
    // non-JSON error
  }
  return raw || 'An unexpected application error occurred.';
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: parseFriendlyErrorMessage(error.message),
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('CyberSafe ErrorBoundary caught error:', error.message, info.componentStack);
  }

  handleReload = (): void => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-100 dark:bg-[#0A0A12] text-slate-900 dark:text-slate-100 p-4">
          <div className="max-w-lg w-full cyber-clip border border-rose-500/60 dark:border-[#FF003C]/70 bg-white dark:bg-[#0E111E] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-rose-700 dark:text-[#FF003C] font-mono text-xs font-bold uppercase">
              <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>CyberSafe Protection Notice</span>
            </div>
            <h1 className="text-xl font-display font-bold text-slate-900 dark:text-white">
              Something interrupted your session
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="cyber-cta-clip inline-flex items-center gap-2 px-5 py-2.5 bg-[#FCEE0A] hover:bg-[#ffe938] text-[#0A0A12] font-display font-bold text-xs uppercase tracking-wider"
            >
              <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Reload CyberSafe</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
