import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = error.message || 'Un problème est survenu.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string };
      if (parsed && parsed.error) {
        readable = `Impossible de charger ou enregistrer les données (${parsed.operationType ?? 'opération'}) : ${parsed.error}`;
      }
    } catch {
      // Standard error message
    }
    return { hasError: true, message: readable };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F3EAD8] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E2D4BC] rounded-[28px] p-8 shadow-sm">
            <div className="flex items-center gap-3 text-[#C8641E] mb-4">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h2 className="text-lg font-bold text-[#0F204B]">
                Un problème est survenu
              </h2>
            </div>
            <p className="text-sm text-[#556075] leading-relaxed mb-6">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#1546C2] text-white text-sm font-semibold rounded-full hover:bg-[#1138A0] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#F7BA41]" />
              Recharger la page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
