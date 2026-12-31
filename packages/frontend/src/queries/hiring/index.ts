import { connection, type ReviewQuery } from '../connection';
import type { VisualizationSpec } from '@microsoft/fabric-visuals';

import daysToFillDax from './days-to-fill.dax?raw';
import daysToFillSpec from './days-to-fill.json';
import channelsDax from './channels.dax?raw';
import acceptanceSpec from './acceptance.json';
import qualitySpec from './quality.json';

export const daysToFill: ReviewQuery = {
  connection,
  query: daysToFillDax,
  columnMetadata: {
    'dim_job[job_family]': { name: 'Family', displayName: 'Job family' },
    '[Days]': { name: 'Days', displayName: 'Median days to fill', format: '#,0.0' },
  },
  vegaLiteSpec: daysToFillSpec as unknown as VisualizationSpec,
};

export const acceptance: ReviewQuery = {
  connection,
  query: channelsDax,
  columnMetadata: {
    'fact_recruitment[recruitment_source]': { name: 'Source', displayName: 'Recruitment source' },
    '[Acceptance]': { name: 'Acceptance', displayName: 'Offer acceptance', format: '0.0%' },
    '[FirstYear]': { name: 'FirstYear', displayName: 'Resigned in first year', format: '0.0%' },
  },
  vegaLiteSpec: acceptanceSpec as unknown as VisualizationSpec,
};

export const quality: ReviewQuery = {
  connection,
  query: channelsDax,
  columnMetadata: {
    'fact_recruitment[recruitment_source]': { name: 'Source', displayName: 'Recruitment source' },
    '[Acceptance]': { name: 'Acceptance', displayName: 'Offer acceptance', format: '0.0%' },
    '[FirstYear]': { name: 'FirstYear', displayName: 'Resigned in first year', format: '0.0%' },
  },
  vegaLiteSpec: qualitySpec as unknown as VisualizationSpec,
};
