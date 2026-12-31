import type { VisualizationSpec } from '@microsoft/fabric-visuals';

import type { DataQuery } from '@/lib/query-factory';

/** Connector name declared in rayfin/rayfin.yml. */
export const connection = 'wealdmere';

export interface ReviewQuery extends DataQuery {
  vegaLiteSpec?: VisualizationSpec;
}
