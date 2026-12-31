import { VegaVisual, useCssTheme } from '@microsoft/fabric-visuals';
import type { DataTable } from '@microsoft/fabric-visuals-core';
import { useMemo, type ReactNode } from 'react';

import { useSemanticModelQuery } from '@/hooks/use-semantic-model-query';
import { toDataTable } from '@/lib/to-data-table';
import { cn } from '@/lib/utils';
import type { ReviewQuery } from '@/queries/connection';

interface FrameProps {
  title: string;
  note?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}

export function EvidenceFrame({ title, note, wide, children }: FrameProps) {
  return (
    <figure
      className={cn(
        'm-0 flex min-w-0 flex-col gap-300 border-t border-foreground pt-300',
        wide && 'lg:col-span-2'
      )}
    >
      <figcaption>
        <h3 className="text-400 leading-400 font-semibold">{title}</h3>
        {note ? (
          <p className="mt-100 text-300 leading-300 text-muted-foreground">
            {note}
          </p>
        ) : null}
      </figcaption>
      {children}
    </figure>
  );
}

export function ChartSkeleton({ height }: { height: number }) {
  return (
    <div
      role="status"
      aria-label="Loading chart"
      style={{ height }}
      className="animate-pulse rounded-lg bg-muted motion-reduce:animate-none"
    />
  );
}

export function ChartError({ onRetry }: { onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded-lg bg-muted p-400 text-300 leading-300">
      <p>This chart could not load its data.</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-200 font-semibold text-primary underline underline-offset-4"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}

// Entrance motion tags marks with private properties that Vega 6.4.6 rejects,
// which stops the chart drawing. Keep it off until fabric-visuals supports it.
// Show every category, value label and legend entry: a hidden one could mislead.
const capabilities = {
  motion: 'none',
  disableCategoricalScroll: true,
  disableTextTruncation: true,
  disableLegendTruncation: true,
} as const;

interface PlotProps {
  spec: ReviewQuery['vegaLiteSpec'];
  data: DataTable;
  title: string;
  height: number;
  minWidth?: number;
}

export function Plot({ spec, data, title, height, minWidth }: PlotProps) {
  const theme = useCssTheme();
  if (!spec || data.rows.length === 0) {
    return (
      <p className="text-300 text-muted-foreground">
        There is no data for this chart.
      </p>
    );
  }
  return (
    <div
      className="overflow-x-auto"
      role="group"
      aria-label={title}
      tabIndex={minWidth ? 0 : undefined}
    >
      <div style={{ height, minWidth }}>
        <VegaVisual
          spec={spec}
          data={data}
          theme={theme}
          capabilities={capabilities}
          style={{ height: '100%' }}
          containerRootClassName="h-full"
        />
      </div>
    </div>
  );
}

interface EvidenceChartProps extends Omit<FrameProps, 'children'> {
  query: ReviewQuery;
  height?: number;
  minWidth?: number;
}

export function EvidenceChart({
  query,
  height = 280,
  minWidth,
  ...frame
}: EvidenceChartProps) {
  const { data, error, refetch } = useSemanticModelQuery(query);
  const table = useMemo(
    () =>
      data?.status === 'success'
        ? toDataTable(data.table, query.columnMetadata)
        : undefined,
    [data, query]
  );
  return (
    <EvidenceFrame {...frame}>
      {error ? (
        <ChartError onRetry={() => void refetch()} />
      ) : table ? (
        <Plot
          spec={query.vegaLiteSpec}
          data={table}
          title={frame.title}
          height={height}
          minWidth={minWidth}
        />
      ) : (
        <ChartSkeleton height={height} />
      )}
    </EvidenceFrame>
  );
}
