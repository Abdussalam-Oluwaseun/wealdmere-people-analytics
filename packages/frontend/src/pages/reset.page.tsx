import { InteractionManager } from '@microsoft/fabric-interaction-manager';
import {
  InteractionManagerProvider,
  useManagedInteractionSource,
} from '@microsoft/fabric-interaction-manager/react';
import { useState } from 'react';

import {
  ChartError,
  ChartSkeleton,
  EvidenceChart,
  EvidenceFrame,
  Plot,
} from '@/components/review/evidence-chart.component';
import { useHeadlines } from '@/components/review/headlines.context';
import { ReviewPage } from '@/components/review/review-page.component';
import { pct } from '@/content/format';
import { useQueryFactoryTarget } from '@/hooks/use-query-factory-target';
import { useSemanticModelQuery } from '@/hooks/use-semantic-model-query';
import {
  enpsLink,
  enpsTurnover,
  leavingReasons,
  storeChange,
  surveyScores,
  turnoverTrend,
} from '@/queries/reset';

const noParams = {};
const trendSpec = turnoverTrend(noParams).vegaLiteSpec;

function createManager() {
  return new InteractionManager({
    semanticModelId: 'wealdmere',
    fields: {
      Store: { table: 'dim_location', column: 'site_name', dataType: 'string' },
    },
    components: {
      storePicker: {
        kind: 'custom',
        selectableFields: ['Store'],
        sourceEffect: 'filter',
        canFilter: false,
        canHighlight: false,
        receivesInteractionsByDefault: false,
      },
      trend: { kind: 'visual', selectableFields: [], canHighlight: false },
    },
  });
}

function TurnoverTrend() {
  const source = useManagedInteractionSource('storePicker');
  const result = useQueryFactoryTarget('trend', turnoverTrend, noParams);
  const stores = useSemanticModelQuery(storeChange);
  const names =
    stores.data?.status === 'success'
      ? stores.data.table.rows.map((row) => String(row[0]))
      : [];
  const predicate = source.selections[0]?.predicates[0];
  const selected =
    predicate?.type === 'set' && predicate.values[0]?.kind === 'value'
      ? String(predicate.values[0].value)
      : '';

  const choose = (store: string) =>
    source.onInteraction([
      store
        ? {
            action: 'select',
            selections: [
              {
                predicates: [
                  {
                    type: 'set',
                    fieldId: 'Store',
                    values: [{ kind: 'value', value: store }],
                  },
                ],
              },
            ],
          }
        : { action: 'clear' },
    ]);

  return (
    <EvidenceFrame
      wide
      title={
        selected
          ? `Monthly turnover: ${selected} against comparison sites`
          : 'Monthly turnover: all stores against comparison sites'
      }
      note={
        selected
          ? 'One store has few leavers in any month, so expect large swings. The shaded band is the rollout quarter.'
          : 'Comparison sites are the distribution centres and the contact centre. The shaded band is the rollout quarter.'
      }
    >
      <label className="flex flex-wrap items-center gap-200 text-300">
        Show
        <select
          value={selected}
          onChange={(event) => choose(event.target.value)}
          className="rounded-lg border border-input bg-card px-300 py-200 text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <option value="">All stores</option>
          {names.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {source.error ? <ChartError /> : null}
      {result.status === 'error' ? <ChartError /> : null}
      {result.status === 'refresh-error' ? (
        <p role="alert" className="text-300 text-destructive">
          The latest choice could not load. This chart still shows the previous
          one.
        </p>
      ) : null}
      {'data' in result && result.data ? (
        <Plot spec={trendSpec} data={result.data} title="Monthly turnover" height={320} />
      ) : result.status === 'loading' ? (
        <ChartSkeleton height={320} />
      ) : null}
    </EvidenceFrame>
  );
}

function LinkNote() {
  const { data } = useSemanticModelQuery(enpsLink);
  const base =
    'Each dot is one store after one survey. Only stores with at least 10 responses are shown.';
  if (data?.status !== 'success') return base;
  const parts = data.table.rows
    .filter((row) => typeof row[2] === 'number')
    .map(
      (row) =>
        `${(row[2] as number).toFixed(2)} after ${String(row[0]).startsWith('2024') ? 'October 2024' : 'October 2025'} (${String(row[1])} stores)`
    );
  return parts.length
    ? `${base} Correlation: ${parts.join(', ')}. A value nearer −1 means lower eNPS goes with higher turnover.`
    : base;
}

export function ResetPage() {
  const h = useHeadlines();
  const [manager] = useState(createManager);
  return (
    <InteractionManagerProvider manager={manager}>
      <ReviewPage topic="reset">
        <TurnoverTrend />
        <EvidenceChart
          wide
          query={storeChange}
          title={`Turnover fell in ${h.StoresImproved} of ${h.StoresTotal} stores`}
          note="Change in annualised voluntary turnover, before to after the reset, in percentage points."
          height={380}
          minWidth={960}
        />
        <EvidenceChart
          query={leavingReasons}
          title="Why store colleagues left, before and after"
          note={`Turnover for pay and for hours together went from ${pct(h.PayHoursPre)} to ${pct(h.PayHoursPost)}.`}
          height={420}
        />
        <EvidenceChart
          query={surveyScores}
          title="What store colleagues said in each survey"
          note="The axis starts at 2.5, so differences look larger than they would on the full 1 to 5 scale."
          height={420}
        />
        <EvidenceChart
          wide
          query={enpsTurnover}
          title="Store eNPS and turnover over the next six months"
          note={<LinkNote />}
          height={340}
        />
      </ReviewPage>
    </InteractionManagerProvider>
  );
}
