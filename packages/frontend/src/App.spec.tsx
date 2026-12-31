import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { headlines, headlineTable } from '@/test/headlines.fixture';

const state = vi.hoisted(() => ({ current: {} as Record<string, unknown> }));
vi.mock('@/hooks/use-semantic-model-query', () => ({
  useSemanticModelQuery: () => ({ refetch: vi.fn(), ...state.current }),
  querySemanticModel: () => new Promise(() => {}),
}));
vi.mock('@/components/review/evidence-chart.component', async (original) => ({
  ...(await original<object>()),
  EvidenceChart: ({ title }: { title: string }) => <h3>{title}</h3>,
}));

import App from '@/App';

const loaded = { data: { status: 'success', table: headlineTable(headlines) } };

describe('App', () => {
  beforeEach(() => {
    window.location.hash = '';
    window.scrollTo = vi.fn();
    state.current = loaded;
  });
  afterEach(() => {
    window.location.hash = '';
  });

  it('shows no findings while the data is loading', () => {
    state.current = { isLoading: true };
    render(<App />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading the review');
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('shows an actionable error, without provider details', () => {
    state.current = { error: new Error('secret provider detail') };
    render(<App />);
    expect(screen.getByRole('alert')).toHaveTextContent('could not load its data');
    expect(screen.queryByText(/secret provider detail/)).toBeNull();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeVisible();
  });

  it('treats an empty result as a failure', () => {
    state.current = { data: { status: 'success', table: { columns: [], rows: [] } } };
    render(<App />);
    expect(screen.getByRole('alert')).toBeVisible();
  });

  it('opens on the summary with live figures and the data notice', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Keep the Store Rota');
    expect(screen.getByText('−15.9')).toBeVisible();
    expect(screen.getByText('Synthetic data, DataDNA December 2026 challenge.')).toBeVisible();
  });

  it.each([
    ['reset', 'Store turnover fell 17.4 points'],
    ['leavers', '52% of people who resign'],
    ['hiring', 'Employee Referral is the strongest channel'],
    ['absence', 'Distribution centre nights lose 5.8%'],
    ['pay', 'The 6.3% pay gap'],
    ['plan', 'Six priorities'],
    ['method', 'Every figure is read live'],
  ])('renders #%s', async (id, text) => {
    render(<App />);
    await act(async () => {
      window.location.hash = id;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(text);
  });
});
