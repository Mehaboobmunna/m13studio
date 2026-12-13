import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="m13-fallback">
          <div className="m13-fallback-wrap">
            <header className="m13-fallback-header">
              <div className="m13-fallback-badge" aria-hidden="true">
                M<span>13</span>
              </div>
              <div>
                <h1 className="m13-fallback-title">M13 Studio</h1>
                <p className="m13-fallback-tagline">
                  Fast, lightweight, and engaging mobile apps &amp; games
                </p>
              </div>
            </header>

            <main className="m13-fallback-grid">
              <article className="m13-fallback-card">
                <h2>Turbo Tables : Speed run</h2>
                <p>
                  A 3-lane multiplication speed runner engineered with zero ads and offline-first
                  speed.
                </p>
                <div className="m13-fallback-actions">
                  <a className="m13-fallback-btn" href="./turbotables/index.html">
                    Overview
                  </a>
                  <a
                    className="m13-fallback-btn m13-fallback-btn-sec"
                    href="./turbotables/privacy-policy.html"
                  >
                    Privacy Policy
                  </a>
                </div>
              </article>

              <article className="m13-fallback-card">
                <h2>T13: Quiz on Tekla Structures</h2>
                <p>
                  Master Tekla Structures with 3,632 verified detailing questions across 20
                  structured chapters.
                </p>
                <div className="m13-fallback-actions">
                  <a className="m13-fallback-btn" href="./t13-tekla-quiz/index.html">
                    View App
                  </a>
                  <a
                    className="m13-fallback-btn m13-fallback-btn-sec"
                    href="./t13-tekla-quiz/privacy-policy.html"
                  >
                    Privacy Policy
                  </a>
                </div>
              </article>

              <article className="m13-fallback-card">
                <h2>Money Honey: Money Manager</h2>
                <p>
                  Local-first personal expense tracker with Honey Jar savings goals, bill splits,
                  and A4 PDF reports.
                </p>
                <div className="m13-fallback-actions">
                  <a className="m13-fallback-btn" href="./money-honey/index.html">
                    View App
                  </a>
                  <a
                    className="m13-fallback-btn m13-fallback-btn-sec"
                    href="./money-honey/privacy-policy.html"
                  >
                    Privacy Policy
                  </a>
                </div>
              </article>
            </main>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

try {
  window.sessionStorage.removeItem('m13_asset_reload');
} catch {
  // Ignore storage restrictions in private mobile browsers or WebViews.
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}
