import React, { Component, ErrorInfo, ReactNode } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

interface ErrorBoundaryProps {
  children?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

// ErrorBoundary class handles catching rendering errors in the application
/**
 * Fix: Use React.Component to ensure that this.state, this.props, and this.setState 
 * are correctly inherited and recognized by TypeScript.
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    // Fix: Initializing state in the constructor via the base Component class.
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null 
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  // Lifecycle method to catch errors in child components
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    // Fix: Calling this.setState which is correctly inherited from the base React.Component class.
    this.setState({ error, errorInfo });
  }

  render() {
    // Fix: Accessing state property which is now correctly recognized as existing on the ErrorBoundary type.
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-red-50 flex flex-col items-center justify-center p-6 text-red-900 font-sans">
          <div className="max-w-2xl w-full bg-white p-8 rounded-2xl shadow-xl border border-red-100">
            <h1 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-600">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" x2="12" y1="8" y2="12"/>
                <line x1="12" x2="12.01" y1="16" y2="16"/>
              </svg>
              Something went wrong
            </h1>
            <p className="text-lg text-red-700 mb-6">The application encountered an unexpected error and cannot continue.</p>
            
            {this.state.error && (
              <div className="mb-6">
                <p className="font-bold text-sm uppercase tracking-wider text-red-500 mb-2">Error Details</p>
                <pre className="bg-red-50 p-4 rounded-lg text-sm font-mono overflow-auto border border-red-200 text-red-800 max-h-64">
                  {this.state.error.toString()}
                  <br />
                  {this.state.errorInfo?.componentStack}
                </pre>
              </div>
            )}
            
            <button 
              onClick={() => window.location.reload()} 
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-lg hover:shadow-red-500/20"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    // Fix: Accessing props.children correctly from the base Component class.
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);