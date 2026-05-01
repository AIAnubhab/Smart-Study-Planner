// src/components/common/ErrorBoundary.jsx
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error("ErrorBoundary caught:", error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen flex-col items-center justify-center bg-gray-50 text-gray-800 dark:bg-dark-50 dark:text-gray-100">
          <div className="glass max-w-md rounded-2xl border border-gray-100 px-6 py-5 text-center shadow-lg dark:border-dark-200">
            <h1 className="text-lg font-semibold">Something went wrong</h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              An unexpected error occurred. You can refresh the page to try
              again.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-4 rounded-2xl bg-primary-500 px-4 py-2 text-sm font-medium text-white shadow-md hover:bg-primary-600 dark:bg-primary-400 dark:hover:bg-primary-300"
            >
              Refresh
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;