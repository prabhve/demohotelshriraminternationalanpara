import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F5] text-[#1C2420] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E5E0D8] rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-3 text-amber-800 mb-4">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h2 className="text-xl font-semibold">Application Notice</h2>
            </div>
            <p className="text-sm text-[#4A5550] mb-4 leading-relaxed">
              We encountered an issue while processing that action. Your reservation form and direct WhatsApp enquiry links remain available.
            </p>
            <pre className="text-xs bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg p-3 overflow-x-auto text-[#4A5550] mb-6">
              {this.state.errorMessage}
            </pre>
            <button
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B3B2B] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#142C20] transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Return to Hotel Portal</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
