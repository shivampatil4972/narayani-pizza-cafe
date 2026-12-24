import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RotateCw, Trash2 } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Prevents blank white screens during unexpected runtime errors or stale HMR reloads.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unknown render error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render error:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      window.localStorage.removeItem('narayani_pizza_cafe_cart_v1');
      window.localStorage.removeItem('narayani_last_order_v1');
      window.localStorage.removeItem('narayani_lang_v1');
    } catch {
      // Ignore storage errors.
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-[#FCF8F2] px-6 text-center text-[#282321]">
          <div className="max-w-md rounded-3xl border border-[#E7DAC8] bg-white p-8 shadow-sm">
            <h1 className="font-editorial text-2xl font-bold text-[#282321]">
              Something interrupted loading
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#777777]">
              Reload the page to continue browsing Narayani Pizza House &amp; Cafe.
            </p>
            {this.state.errorMessage && (
              <pre className="mt-4 overflow-x-auto rounded-xl border border-[#EAE3DA] bg-[#FCF8F2] p-3 text-left font-mono text-[11px] whitespace-pre-wrap text-[#B8202D]">
                {this.state.errorMessage}
              </pre>
            )}
            <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#B8202D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                <span>Reload Page</span>
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#E7DAC8] bg-white px-5 text-xs font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Local Cache</span>
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
