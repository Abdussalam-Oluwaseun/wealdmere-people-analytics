import { connection, type ReviewQuery } from '../connection';
import type { VisualizationSpec } from '@microsoft/fabric-visuals';

import gradeDax from './grade.dax?raw';
import gapGradeSpec from './gap-grade.json';
import femaleShareGradeSpec from './female-share-grade.json';
import siteShiftMixDax from './site-shift-mix.dax?raw';
import siteShiftMixSpec from './site-shift-mix.json';

export const gapGrade: ReviewQuery = {
  connection,
  query: gradeDax,
  columnMetadata: {
    'dim_grade[grade_code]': { name: 'Grade', displayName: 'Grade' },
    '[Men]': { name: 'Men', displayName: 'Men', format: '#,0' },
    '[Women]': { name: 'Women', displayName: 'Women', format: '#,0' },
    '[FemaleShare]': { name: 'FemaleShare', displayName: 'Share who are women', format: '0.0%' },
    '[Gap]': { name: 'Gap', displayName: 'Median pay gap', format: '0.0%' },
  },
  vegaLiteSpec: gapGradeSpec as unknown as VisualizationSpec,
};

export const femaleShareGrade: ReviewQuery = {
  connection,
  query: gradeDax,
  columnMetadata: {
    'dim_grade[grade_code]': { name: 'Grade', displayName: 'Grade' },
    '[Men]': { name: 'Men', displayName: 'Men', format: '#,0' },
    '[Women]': { name: 'Women', displayName: 'Women', format: '#,0' },
    '[FemaleShare]': { name: 'FemaleShare', displayName: 'Share who are women', format: '0.0%' },
    '[Gap]': { name: 'Gap', displayName: 'Median pay gap', format: '0.0%' },
  },
  vegaLiteSpec: femaleShareGradeSpec as unknown as VisualizationSpec,
};

export const siteShiftMix: ReviewQuery = {
  connection,
  query: siteShiftMixDax,
  columnMetadata: {
    'dim_location[site_type]': { name: 'Site', displayName: 'Site type' },
    'fact_headcount_monthly[shift]': { name: 'Shift', displayName: 'Shift' },
    '[FemaleShare]': { name: 'FemaleShare', displayName: 'Share who are women', format: '0.0%' },
    '[Women]': { name: 'Women', displayName: 'Women', format: '#,0' },
    '[Men]': { name: 'Men', displayName: 'Men', format: '#,0' },
  },
  vegaLiteSpec: siteShiftMixSpec as unknown as VisualizationSpec,
};
