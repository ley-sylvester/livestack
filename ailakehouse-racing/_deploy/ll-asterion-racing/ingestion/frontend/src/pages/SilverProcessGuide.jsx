import { useState } from 'react';
import { BarChart3, Database, ExternalLink, GitMerge, Layers } from 'lucide-react';
import CopySecretButton from '../components/CopySecretButton';
import ImportanceModal, { ImportanceButton } from '../components/ImportanceModal';
import { JetButton } from '../components/JetControls';
import LakehouseDataFlow from '../components/LakehouseDataFlow';
import { IMPORTANCE_CONTENT } from '../content/importanceContent';

const PG_USERNAME = 'PG';

const TELEMETRY_STAGES = [
  { stage: 'Bronze', title: 'Iceberg source', detail: 'bronze.telemetry', Icon: Layers, tone: 'tone-sienna' },
  { stage: 'Process', title: 'Oracle Data Transforms', detail: 'Merges the lap-46 observation', Icon: GitMerge, tone: 'tone-teal' },
  { stage: 'Silver', title: 'Oracle target', detail: 'PG.AIEL_PUMP_SOURCE', Icon: Database, tone: 'tone-ocean' },
  { stage: 'Serve Data', title: 'Engineering Operations', detail: 'Reads the curated lap-46 measurements', Icon: BarChart3, tone: 'tone-pine' },
];

export default function SilverProcessGuide({
  dataTransformsUrl,
  hasLakehouseConnection,
  pgPassword,
  worksheetUrl,
  description = 'Prepare the lap-46 fuel-pump telemetry so Engineering Operations can investigate the recorded temperature exceedance.',
  importance = 'silverProcess',
  fullWidthCredentials,
  children,
  extraCredentials = [],
}) {
  const [showImportance, setShowImportance] = useState(false);
  const canCopySeededPgPassword = Boolean(pgPassword);
  const openDataTransforms = () => {
    if (!dataTransformsUrl) return;
    window.open(dataTransformsUrl, '_blank', 'noopener,noreferrer');
  };

  const credentialsPanel = (
    <div className="streaming-osa-credentials" aria-label="Data Transforms login credentials">
      <strong className="streaming-osa-credentials__title">Login information</strong>
      <div>
        <span>Username</span>
        <div className="credential-copy-row">
          <strong>{PG_USERNAME}</strong>
          <CopySecretButton
            value={PG_USERNAME}
            label="PG username"
            disabled={!PG_USERNAME}
            unavailableTitle="PG username is not available to copy"
          />
        </div>
      </div>
      <div>
        <span>Password</span>
        <div className="credential-copy-row">
          <strong>{canCopySeededPgPassword ? '••••••••' : 'From DBPASSWORD'}</strong>
          <CopySecretButton
            value={pgPassword}
            label="PG password"
            disabled={!canCopySeededPgPassword}
            unavailableTitle="Connect to ADB first to copy the seeded PG password"
          />
        </div>
      </div>
      {extraCredentials.map(({ label, value, unavailableTitle }) => (
        <div key={label}>
          <span>{label}</span>
          <div className="credential-copy-row">
            <strong>{value || 'Unavailable'}</strong>
            <CopySecretButton
              value={value}
              label={label}
              disabled={!value}
              unavailableTitle={unavailableTitle || `${label} is not available to copy`}
            />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bronze-guide-page loading-workshop-page fade-in">
      <section className={`bronze-guide-hero ${fullWidthCredentials ? 'bronze-guide-hero--full-width-credentials' : ''}`}>
        <div className="bronze-guide-hero__copy">
          <p className="section-kicker">Process</p>
          <p>{description}</p>
        </div>
        <div className="bronze-guide-actions">
          <div className="bronze-guide-action-row">
            <ImportanceButton onClick={() => setShowImportance(true)} />
            <JetButton
              label="Open Data Transforms"
              iconClass="oj-fwk-icon oj-fwk-icon-arrow-end"
              chroming="callToAction"
              disabled={!hasLakehouseConnection || !dataTransformsUrl}
              className="bronze-guide-open-button silver-guide-open-button"
              onAction={openDataTransforms}
              title={hasLakehouseConnection ? 'Open Data Transforms in a new tab' : 'Connect to ADB first'}
            />
          </div>
          {worksheetUrl && (
            <a className="loading-workshop-worksheet" href={worksheetUrl} target="_blank" rel="noreferrer">
              Open SQL worksheet to inspect AIEL_PUMP_SOURCE
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}
          {!fullWidthCredentials && credentialsPanel}
        </div>
        {fullWidthCredentials && credentialsPanel}
      </section>

      <ImportanceModal
        open={showImportance}
        onClose={() => setShowImportance(false)}
        content={IMPORTANCE_CONTENT[importance]}
      />

      {children ?? <LakehouseDataFlow title="Fuel-pump telemetry flow" stages={TELEMETRY_STAGES} />}
    </div>
  );
}
