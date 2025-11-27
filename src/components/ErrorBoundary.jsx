import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });
    console.error('Uncaught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-4 text-center">
          <h1 className="text-4xl font-bold text-[var(--accent-neon)] mb-4">
            Something went wrong.
          </h1>
          <p className="text-gray-400 mb-8 max-w-md">
            The application encountered an unexpected error. Please try refreshing the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-[var(--accent-neon)] text-black font-bold rounded-full hover:opacity-90 transition-opacity"
          >
            Refresh Page
          </button>
          {import.meta.env.DEV && this.state.error && (
            <div className="mt-8 p-4 bg-gray-900 rounded text-left overflow-auto max-w-2xl w-full border border-gray-800">
              <p className="text-red-400 font-mono text-sm mb-2">{this.state.error.toString()}</p>
              <pre className="text-gray-500 font-mono text-xs whitespace-pre-wrap">
                {this.state.errorInfo.componentStack}
              </pre>
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
