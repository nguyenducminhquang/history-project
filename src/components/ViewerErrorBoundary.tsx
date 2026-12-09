import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ViewerErrorBoundaryProps {
  fallbackMessage: string;
  fallbackImage?: string;
  children: ReactNode;
}

interface ViewerErrorBoundaryState {
  hasError: boolean;
}

export class ViewerErrorBoundary extends Component<
  ViewerErrorBoundaryProps,
  ViewerErrorBoundaryState
> {
  state: ViewerErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ViewerErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error handled gracefully by fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-sm border border-[#D4CEC2] dark:border-[#2E2A24] bg-[#EFECE4] dark:bg-[#191714] p-8 flex flex-col items-center text-center gap-4">
            {this.props.fallbackImage && (
              <img
                src={this.props.fallbackImage}
                alt={this.props.fallbackMessage}
                referrerPolicy="no-referrer"
                className="max-h-72 rounded-sm object-cover border border-[#D4CEC2] dark:border-[#2E2A24]"
              />
            )}
            <p className="text-sm text-[#4A453E] dark:text-[#BEB7AA] max-w-xl">
              {this.props.fallbackMessage}
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function ViewerLoadingFallback({ label }: { label: string }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="h-[520px] rounded-md border border-[#D4CEC2] dark:border-[#2E2A24] bg-[#EAE6DC] dark:bg-[#171613] flex items-center justify-center">
        <p className="text-xs font-mono uppercase tracking-widest text-[#6B6359] dark:text-[#968E83]">
          {label}
        </p>
      </div>
    </div>
  );
}
