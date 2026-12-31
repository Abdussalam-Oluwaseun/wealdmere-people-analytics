import { connection, type ReviewQuery } from '../connection';
import type { VisualizationSpec } from '@microsoft/fabric-visuals';
import type { ManagedQueryFactoryParams } from '@microsoft/fabric-interaction-manager';
import { insertInteractionFilters } from '@/lib/query-factory';
import turnoverTrendDax from './turnover-trend.dax?raw';
import turnoverTrendSpec from './turnover-trend.json';

import storeChangeDax from './store-change.dax?raw';
import storeChangeSpec from './store-change.json';
import leavingReasonsDax from './leaving-reasons.dax?raw';
import leavingReasonsSpec from './leaving-reasons.json';
import surveyScoresDax from './survey-scores.dax?raw';
import surveyScoresSpec from './survey-scores.json';
import enpsTurnoverDax from './enps-turnover.dax?raw';
import enpsTurnoverSpec from './enps-turnover.json';
import enpsLinkDax from './enps-link.dax?raw';

export const storeChange: ReviewQuery = {
  connection,
  query: storeChangeDax,
  columnMetadata: {
    'dim_location[site_name]': { name: 'Store', displayName: 'Store' },
    '[Before]': { name: 'Before', displayName: 'Before reset', format: '0.0%' },
    '[After]': { name: 'After', displayName: 'After reset', format: '0.0%' },
    '[Change]': { name: 'Change', displayName: 'Change in turnover, points', format: '+0.0;-0.0;0.0' },
  },
  vegaLiteSpec: storeChangeSpec as unknown as VisualizationSpec,
};

export const leavingReasons: ReviewQuery = {
  connection,
  query: leavingReasonsDax,
  columnMetadata: {
    'dim_employee[leaver_reason]': { name: 'Reason', displayName: 'Leaving reason' },
    'dim_date[reset_period]': { name: 'Period', displayName: 'Period' },
    '[Leavers]': { name: 'Leavers', displayName: 'Leavers', format: '#,0' },
    '[Turnover]': { name: 'Turnover', displayName: 'Annualised turnover', format: '0.0%' },
    '[Share]': { name: 'Share', displayName: 'Share of leavers', format: '0.0%' },
  },
  vegaLiteSpec: leavingReasonsSpec as unknown as VisualizationSpec,
};

export const surveyScores: ReviewQuery = {
  connection,
  query: surveyScoresDax,
  columnMetadata: {
    'fact_engagement_survey[wave_close_date]': { name: 'Wave', displayName: 'Survey closed' },
    '[eNPS score]': { name: 'eNPS', displayName: 'eNPS', format: '0.0' },
    '[Rota]': { name: 'Rota and hours', displayName: 'Rota and hours', format: '0.00' },
    '[FairPay]': { name: 'Fair pay', displayName: 'Fair pay', format: '0.00' },
    '[Career]': { name: 'Career', displayName: 'Career', format: '0.00' },
    '[Manager]': { name: 'Manager', displayName: 'Manager', format: '0.00' },
    '[Wellbeing]': { name: 'Wellbeing', displayName: 'Wellbeing', format: '0.00' },
  },
  vegaLiteSpec: surveyScoresSpec as unknown as VisualizationSpec,
};

export const enpsTurnover: ReviewQuery = {
  connection,
  query: enpsTurnoverDax,
  columnMetadata: {
    'dim_location[site_name]': { name: 'Store', displayName: 'Store' },
    'fact_engagement_survey[wave_close_date]': { name: 'Wave', displayName: 'Survey closed' },
    '[eNPS score]': { name: 'eNPS', displayName: 'Store eNPS', format: '0' },
    '[NextSixMonths]': { name: 'NextSixMonths', displayName: 'Turnover in next six months', format: '0.0%' },
  },
  vegaLiteSpec: enpsTurnoverSpec as unknown as VisualizationSpec,
};

export const enpsLink: ReviewQuery = {
  connection,
  query: enpsLinkDax,
  columnMetadata: {
    'fact_engagement_survey[wave_close_date]': { name: 'Wave', displayName: 'Survey closed' },
    '[Stores]': { name: 'Stores', displayName: 'Stores', format: '#,0' },
    '[Correlation]': { name: 'Correlation', displayName: 'Correlation', format: '0.00' },
  },
};

/** Monthly turnover. A chosen store narrows the store line; the comparison line never changes. */
export function turnoverTrend({
  interactionFilters = [],
}: ManagedQueryFactoryParams): ReviewQuery {
  return {
    connection,
    query: insertInteractionFilters(
      turnoverTrendDax,
      interactionFilters,
      '/*__FILTER_ARGUMENTS__*/',
      'beforeMeasures'
    ),
    columnMetadata: {
      'dim_date[month_end_date]': { name: 'Month', displayName: 'Month' },
      'dim_date[reset_period]': { name: 'Period', displayName: 'Period' },
      '[Stores]': { name: 'StoreRate', displayName: 'Stores', format: '0.0%' },
      '[Comparison sites]': {
        name: 'ComparisonRate',
        displayName: 'Comparison sites',
        format: '0.0%',
      },
    },
    vegaLiteSpec: turnoverTrendSpec as unknown as VisualizationSpec,
  };
}
