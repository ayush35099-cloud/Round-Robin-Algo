import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Component } from 'react';

/**
 * Catches unexpected runtime errors in the UI tree and provides a clean recovery path.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof this.props.onReset === 'function') {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-screen items-center justify-center p-6"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            color: 'var(--text-primary)',
          }}
        >
          <div
            className="max-w-md border p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div
              className="flex h-10 w-10 items-center justify-center border"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--text-error)',
                color: 'var(--text-error)',
              }}
            >
              <AlertTriangle className="h-5 w-5" />
            </div>

            <h1
              className="font-serif-heading mt-5 text-3xl font-semibold"
              style={{ color: 'var(--text-heading)' }}
            >
              Unable to render view
            </h1>

            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              {this.state.errorMessage}
            </p>

            <button
              type="button"
              onClick={this.handleReset}
              className="theme-transition mt-6 inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-accent)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-on-accent)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Return to Dashboard</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
