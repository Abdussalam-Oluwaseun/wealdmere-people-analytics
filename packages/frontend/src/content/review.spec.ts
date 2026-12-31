import { describe, expect, it } from 'vitest';

import { turnoverTrend } from '@/queries/reset';
import { parseHeadlines } from '@/queries/summary';
import { headlines, headlineTable } from '@/test/headlines.fixture';

import { priorities, statement, topics } from './review';

describe('findings follow the data', () => {
  it('states the claim while the data supports it', () => {
    for (const topic of Object.values(topics)) {
      expect(statement(topic, headlines)).toBe(topic.claim(headlines));
    }
    expect(priorities.every((priority) => priority.holds(headlines))).toBe(true);
  });

  it.each([
    ['reset', { StoreChange: 2 }],
    ['reset', { ResetEffect: 0.5 }],
    ['leavers', { FirstYearShare: 0.2 }],
    ['hiring', { BestSource: 'Social Media' }],
    ['absence', { TopAbsenceRate: 0.03 }],
    ['pay', { EntryGradeGap: 0.05 }],
    ['pay', { PayGap: -0.01 }],
    ['pay', { FemaleShareSenior: 0.7 }],
  ] as const)('uses neutral wording for %s when %o', (id, change) => {
    const h = { ...headlines, ...change };
    expect(statement(topics[id], h)).toBe(topics[id].neutral(h));
  });
});

describe('parseHeadlines', () => {
  it('reads the summary row', () => {
    expect(parseHeadlines(headlineTable(headlines))).toEqual(headlines);
  });

  it('rejects missing and blank values', () => {
    expect(() => parseHeadlines({ columns: [], rows: [] })).toThrow('no data');
    const table = headlineTable(headlines);
    table.rows[0][0] = null as never;
    expect(() => parseHeadlines(table)).toThrow('StorePre');
  });
});

describe('turnoverTrend', () => {
  it('inserts the store filter once and leaves no marker', () => {
    const filter = 'TREATAS({"Hull"}, dim_location[site_name])';
    const { query } = turnoverTrend({ interactionFilters: [filter] });
    expect(query.split(filter)).toHaveLength(2);
    expect(query).not.toContain('__FILTER_ARGUMENTS__');
  });
});
