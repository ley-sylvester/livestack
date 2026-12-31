import { Cloud, Database, GitMerge, ListTree } from 'lucide-react';
import LakehouseDataFlow from '../components/LakehouseDataFlow';
import SilverProcessGuide from './SilverProcessGuide';

const PUBLICATION_STAGES = [
  { stage: 'Oracle source', title: 'Prepared Oracle data', detail: 'PG.AIEL_PUMP_SOURCE and PG.GOLD_PRODUCTS', Icon: Database, tone: 'tone-ocean' },
  { stage: 'Publish', title: 'Oracle Data Transforms', detail: 'Writes the prepared rows to Iceberg', Icon: GitMerge, tone: 'tone-teal' },
  { stage: 'Gold', title: 'Iceberg tables', detail: 'gold namespace, with data files in OCI Object Storage', Icon: Cloud, tone: 'tone-sienna' },
];

export default function LoadToIcebergGuide({ dataTransformsUrl, hasLakehouseConnection, pgPassword }) {
  return (
    <SilverProcessGuide
      dataTransformsUrl={dataTransformsUrl}
      hasLakehouseConnection={hasLakehouseConnection}
      pgPassword={pgPassword}
      description="Publish prepared Asterion Racing data in Apache Iceberg so compatible tools can discover it through the REST catalog."
      importance="icebergCatalogServer"
    >
      <LakehouseDataFlow title="Iceberg publication flow" stages={PUBLICATION_STAGES}>
        <div className="lakehouse-data-flow__metadata">
          <ListTree className="tone-ocean" size={20} aria-hidden="true" />
          <div>
            <strong>Iceberg REST catalog</strong>
            <p className="lakehouse-data-flow__detail">Provides schema and snapshot metadata for the Gold tables.</p>
          </div>
        </div>
      </LakehouseDataFlow>
    </SilverProcessGuide>
  );
}
