//-----------------------------------------------------------------------
// <copyright company="Microsoft Corporation">
//        Copyright (c) Microsoft Corporation.  All rights reserved.
//        Licensed under the MIT license. See LICENSE file in the project root for full license information.
// </copyright>
//-----------------------------------------------------------------------

import { Moon, Sun } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';

import { HeadlinesContext } from '@/components/review/headlines.context';
import { footerText } from '@/content/review';
import { useTheme } from '@/hooks/theme.context';
import { useSemanticModelQuery } from '@/hooks/use-semantic-model-query';
import { cn } from '@/lib/utils';
import { MethodPage, PlanPage, SummaryPage } from '@/pages/overview.page';
import { ResetPage } from '@/pages/reset.page';
import {
  AbsencePage,
  HiringPage,
  LeaversPage,
  PayPage,
} from '@/pages/topics.page';
import { connection } from '@/queries/connection';
import { headlinesQuery, parseHeadlines } from '@/queries/summary';

const pages: { id: string; label: string; Page: ComponentType }[] = [
  { id: 'summary', label: 'Summary', Page: SummaryPage },
  { id: 'reset', label: 'Reset', Page: ResetPage },
  { id: 'leavers', label: 'Leavers', Page: LeaversPage },
  { id: 'hiring', label: 'Hiring', Page: HiringPage },
  { id: 'absence', label: 'Absence', Page: AbsencePage },
  { id: 'pay', label: 'Pay', Page: PayPage },
  { id: 'plan', label: '2027 plan', Page: PlanPage },
  { id: 'method', label: 'Method', Page: MethodPage },
];

const currentPage = () =>
  pages.find((page) => page.id === window.location.hash.slice(1)) ?? pages[0];

function App() {
  const [page, setPage] = useState(currentPage);
  const main = useRef<HTMLElement>(null);
  const { isDark, toggleTheme } = useTheme();
  const { data, error, refetch } = useSemanticModelQuery({
    connection,
    query: headlinesQuery,
  });

  useEffect(() => {
    const onHashChange = () => {
      setPage(currentPage());
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = `${page.label} | Wealdmere people review`;
  }, [page]);

  const summary = useMemo(() => {
    if (data?.status !== 'success') return { headlines: null, failed: false };
    try {
      return { headlines: parseHeadlines(data.table), failed: false };
    } catch {
      return { headlines: null, failed: true };
    }
  }, [data]);

  const { Page } = page;
  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b border-border bg-card text-card-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-600 gap-y-200 px-500 py-300">
          <p className="font-heading text-500 leading-500 font-semibold">
            Wealdmere people review
          </p>
          <nav aria-label="Review pages" className="order-last w-full lg:order-none lg:w-auto lg:flex-1">
            <ul className="flex flex-wrap gap-x-400 gap-y-100">
              {pages.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={item.id === page.id ? 'page' : undefined}
                    className={cn(
                      'block border-b-2 border-transparent py-200 hover:border-border focus-visible:outline-2 focus-visible:outline-ring',
                      item.id === page.id && 'border-primary font-semibold hover:border-primary'
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Use light theme' : 'Use dark theme'}
            className="ml-auto rounded-lg p-200 hover:bg-hover focus-visible:outline-2 focus-visible:outline-ring"
          >
            {isDark ? <Sun className="icon-size-300" /> : <Moon className="icon-size-300" />}
          </button>
        </div>
      </header>
      <main
        ref={main}
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-500 py-section outline-none"
      >
        {error || summary.failed ? (
          <div role="alert" className="max-w-prose">
            <h1 className="font-heading text-600 leading-600 font-semibold">
              The review could not load its data
            </h1>
            <p className="mt-300 text-400 leading-500">
              Try again. If it still fails, ask the model owner whether you have
              been given access as part of People leadership.
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-500 rounded-lg bg-primary px-500 py-300 font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Try again
            </button>
          </div>
        ) : summary.headlines ? (
          <HeadlinesContext.Provider value={summary.headlines}>
            <Page key={page.id} />
          </HeadlinesContext.Provider>
        ) : (
          <div role="status">
            <p className="text-400 text-muted-foreground">Loading the review…</p>
            <div className="mt-400 h-hero animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
          </div>
        )}
      </main>
      <footer className="border-t border-border">
        <p className="mx-auto w-full max-w-6xl px-500 py-400 text-200 leading-200 text-muted-foreground">
          {footerText}
        </p>
      </footer>
    </div>
  );
}

export default App;
