import { connection, type ReviewQuery } from '../connection';
import type { VisualizationSpec } from '@microsoft/fabric-visuals';

import siteShiftDax from './site-shift.dax?raw';
import siteShiftSpec from './site-shift.json';
import quarterDax from './quarter.dax?raw';
import quarterSpec from './quarter.json';

export const siteShift: ReviewQuery = {
  connection,
  query: siteShiftDax,
  columnMetadata: {
    'dim_location[site_type]': { name: 'Site', displayName: 'Site type' },
    'fact_headcount_monthly[shift]': { name: 'Shift', displayName: 'Shift' },
    '[Rate]': { name: 'Rate', displayName: 'Sickness absence rate', format: '0.0%' },
    '[DaysLost]': { name: 'DaysLost', displayName: 'Working days lost', format: '#,0' },
  },
  vegaLiteSpec: siteShiftSpec as unknown as VisualizationSpec,
};

export const quarter: ReviewQuery = {
  connection,
  query: quarterDax,
  columnMetadata: {
    'dim_date[quarter_of_year]': { name: 'Quarter', displayName: 'Quarter' },
    '[Rate]': { name: 'Rate', displayName: 'Sickness absence rate', format: '0.0%' },
  },
  vegaLiteSpec: quarterSpec as unknown as VisualizationSpec,
};
