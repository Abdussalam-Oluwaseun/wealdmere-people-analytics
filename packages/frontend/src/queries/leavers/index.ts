import { connection, type ReviewQuery } from '../connection';
import type { VisualizationSpec } from '@microsoft/fabric-visuals';

import firstYearSourceDax from './first-year-source.dax?raw';
import firstYearSourceSpec from './first-year-source.json';
import ageBandDax from './age-band.dax?raw';
import ageBandSpec from './age-band.json';

export const firstYearSource: ReviewQuery = {
  connection,
  query: firstYearSourceDax,
  columnMetadata: {
    'dim_employee[recruitment_source]': { name: 'Source', displayName: 'Recruitment source' },
    '[Rate]': { name: 'Rate', displayName: 'Resigned in first year', format: '0.0%' },
    '[Hires]': { name: 'Hires', displayName: 'Hires in cohort', format: '#,0' },
  },
  vegaLiteSpec: firstYearSourceSpec as unknown as VisualizationSpec,
};

export const ageBand: ReviewQuery = {
  connection,
  query: ageBandDax,
  columnMetadata: {
    'fact_headcount_monthly[age_band]': { name: 'Age', displayName: 'Age band' },
    '[Rate]': { name: 'Rate', displayName: 'Annualised voluntary turnover', format: '0.0%' },
    '[Leavers]': { name: 'Leavers', displayName: 'Voluntary leavers', format: '#,0' },
  },
  vegaLiteSpec: ageBandSpec as unknown as VisualizationSpec,
};
