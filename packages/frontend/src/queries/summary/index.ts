import headlinesDax from './headlines.dax?raw';

export const headlinesQuery = headlinesDax;

const numberFields = [
  'StorePre', 'StorePost', 'StoreChange', 'ComparisonChange', 'ResetEffect',
  'StoresTotal', 'StoresImproved', 'StoresWorse', 'PayHoursPre', 'PayHoursPost',
  'TopReasonPostShare', 'StoreEnpsFirst', 'StoreEnpsLast', 'CompanyTurnover',
  'FirstYearShare', 'FirstYearRate', 'BestSourceRate', 'WorstSourceRate',
  'TopAgeRate', 'AcceptanceExternal', 'BestAcceptRate', 'SlowDays', 'FastDays',
  'AbsenceRate', 'TopAbsenceRate', 'TopQuarter', 'TopQuarterRate', 'PayGap',
  'MedianMale', 'MedianFemale', 'TopGradeGap', 'EntryGradeGap',
  'FemaleShareAll', 'FemaleShareG1', 'FemaleShareSenior',
] as const;

const textFields = [
  'TopReasonPost', 'BestSource', 'WorstSource', 'TopAge', 'BestAcceptSource',
  'SlowFamily', 'FastFamily', 'TopAbsenceSite', 'TopAbsenceShift', 'TopGapGrade',
] as const;

export type Headlines = Record<(typeof numberFields)[number], number> &
  Record<(typeof textFields)[number], string>;

interface QueryTable {
  columns: readonly { name: string }[];
  rows: readonly (readonly unknown[])[];
}

/**
 * Reads the single summary row. Throws when a value is missing: an empty result
 * must show as a problem, never as a zero in a sentence about people.
 */
export function parseHeadlines(table: QueryTable): Headlines {
  const row = table.rows[0];
  if (!row) throw new Error('The summary query returned no data.');
  const value = (field: string) =>
    row[table.columns.findIndex((column) => column.name === `[${field}]`)];
  const result: Record<string, number | string> = {};
  for (const field of numberFields) {
    const cell = value(field);
    if (typeof cell !== 'number' || !Number.isFinite(cell)) {
      throw new Error(`The summary query returned no value for ${field}.`);
    }
    result[field] = cell;
  }
  for (const field of textFields) {
    const cell = value(field);
    if (typeof cell !== 'string' || !cell) {
      throw new Error(`The summary query returned no value for ${field}.`);
    }
    result[field] = cell;
  }
  return result as Headlines;
}
