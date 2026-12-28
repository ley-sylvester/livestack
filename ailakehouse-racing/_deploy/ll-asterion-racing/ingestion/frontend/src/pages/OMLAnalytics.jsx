import { useState } from 'react';
import './OMLAnalytics.css';
import {
  LineChart, BarChart, Bar, PieChart, Pie, Cell,
  Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend
} from 'recharts';
import { api } from '../utils/api';
import { useData } from '../hooks/useData';
import { formatNumber } from '../utils/format';
import ImportanceModal, { ImportanceButton } from '../components/ImportanceModal';
import { FeatureBadge, SqlBlock, DiagramBox } from '../components/OracleInfoPanel';
import { JetButton, JetProgressCircle, JetSelectSingle } from '../components/JetControls';
import { RegisterOraclePanel } from '../context/OraclePanelContext';
import { IMPORTANCE_CONTENT } from '../content/importanceContent';

// ── Color palette ──────────────────────────────────────
const MOMENTUM_COLORS = {
  mega_viral: '#C74634',
  viral:      '#AA643B',
  rising:     '#AA643B',
  normal:     '#7A736E',
};

const CHART_COLORS = ['#C74634','#4F7D7B','#AA643B','#4C825C','#A36472','#437C94','#796087','#AA643B'];

// ── Tab definitions ────────────────────────────────────
const CLUSTER_COLORS = ['#C74634','#4F7D7B','#AA643B','#4C825C','#A36472','#437C94','#796087','#AA643B','#437C94','#4C825C','#796087','#A36472','#4F7D7B','#5F7D4F','#AA643B'];

const TABS = [
  { key: 'demand',    label: 'Component Demand and Inventory Predictions', buttonLabel: 'Demand Risk',       iconClass: 'oj-fwk-icon-sortrelevancehigh', color: '#AA643B' },
  { key: 'rfm',       label: 'Engineering Team Request Patterns',               buttonLabel: 'Team Request Patterns',    iconClass: 'oj-fwk-icon-users',             color: '#C74634' },
  { key: 'forecast',  label: 'Component Requirements Forecast', buttonLabel: 'Forecast',          iconClass: 'oj-fwk-icon-view',              color: '#4C825C' },
  { key: 'clusters',  label: 'Component K-Means Clustering',            buttonLabel: 'Component K-Means',    iconClass: 'oj-fwk-icon-grid',              color: '#4F7D7B' },
  { key: 'inventory', label: 'Component Availability & Supply Risk',               buttonLabel: 'Inventory',         iconClass: 'oj-fwk-icon-tree-document',     color: '#796087' },
];

const DEMAND_WINDOW_OPTIONS = [
  { value: '168', label: 'Last 7 days' },
  { value: '336', label: 'Last 14 days' },
  { value: '720', label: 'Last 30 days' },
  { value: '2160', label: 'Last 90 days' },
];

const FORECAST_DAY_OPTIONS = [
  { value: '3', label: '+3 day forecast' },
  { value: '7', label: '+7 day forecast' },
  { value: '14', label: '+14 day forecast' },
];

const STOCK_COLORS = {
  OUT_OF_STOCK: '#C74634',
  CRITICAL: '#AA643B',
  LOW: '#AA643B',
  AT_RISK: '#437C94',
  ADEQUATE: '#4C825C',
};

function JetGlyph({ iconClass, className = '', style }) {
  return <span className={`oj-fwk-icon ${iconClass} ${className}`.trim()} aria-hidden="true" style={style} />;
}

// ── Helper components ──────────────────────────────────
function StatCard({ iconClass, label, value, sub, color = '#C74634', badge }) {
  return (
    <div className="stat-card oml-stat-card" style={{ '--oml-accent': color }}>
      <div className="oml-stat-card__copy">
        <p className="oml-stat-card__value">{value}</p>
        <p className="oml-stat-card__label">{label}</p>
        {sub && <p className="oml-stat-card__meta">{sub}</p>}
      </div>
      <div className="oml-stat-card__visual">
        {badge && (
          <span
            className="oml-stat-card__badge"
            style={{ background: `${color}22`, color: 'var(--color-text)', border: `1px solid ${color}33` }}
          >
            {badge}
          </span>
        )}
        <div className="oml-stat-card__icon" style={{ background: `${color}18`, color }}>
          <JetGlyph iconClass={iconClass} className="oml-stat-card__icon-glyph" />
        </div>
      </div>
    </div>
  );
}

const COMPONENT_AXIS_WIDTH = 144;

function ComponentNameTick({ x, y, payload }) {
  return (
    <g className="oml-component-tick">
      <title>{payload.value}</title>
      <foreignObject x={x - COMPONENT_AXIS_WIDTH + 8} y={y - 15} width={COMPONENT_AXIS_WIDTH - 8} height={30}>
        <div title={payload.value}><span>{payload.value}</span></div>
      </foreignObject>
    </g>
  );
}

function MomentumBadge({ flag }) {
  const label = flag === 'mega_viral' ? 'MEGA' : flag?.replace('_', ' ') || '—';
  return (
    <span className={`momentum-badge momentum-${flag}`}>{label}</span>
  );
}

function ConfidenceBar({ pct }) {
  const color = pct >= 80 ? '#4C825C' : pct >= 60 ? '#AA643B' : '#C74634';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full surface-bark-soft">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="text-[10px] font-mono" style={{ color }}>{pct}%</span>
    </div>
  );
}

// ── Oracle Panel content per tab ───────────────────────
function DemandOraclePanel() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold text-[var(--color-text-dim)] uppercase tracking-wider mb-2">
          DEMAND_SURGE_MODEL — Random Forest Classification
        </p>
        <p className="text-sm text-[var(--color-text)] leading-relaxed">
          Oracle stores <code>DEMAND_SURGE_MODEL</code> as a mining model. The Random Forest is configured for 50 trees.
          Its 12 inputs cover component category and price, signal activity, and order history.
          During training, a component receives the SURGE label if average virality reaches 45, it has a viral or mega-viral mention,
          views reach 50,000, mentions reach three, or requested units reach 25. Other rows receive NORMAL.
          The probability estimates this rule-defined label. It does not confirm future demand.
        </p>
        <p>
          At query time Oracle scores active components with mentions in the selected window.
          PREDICTION returns the class. PREDICTION_PROBABILITY returns the probability of SURGE.
          With probability p on a 0–1 scale, estimated units equal recent units × (1 + 2.5 × p) + 0.5 × recent mentions,
          rounded to a whole unit with a floor of zero.
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <FeatureBadge label="DBMS_DATA_MINING" color="yellow" />
        <FeatureBadge label="ALGO_RANDOM_FOREST" color="yellow" />
        <FeatureBadge label="PREDICTION()" color="orange" />
        <FeatureBadge label="PREDICTION_PROBABILITY()" color="orange" />
        <FeatureBadge label="12 Training Features" color="green" />
        <FeatureBadge label="In-DB Model Persistence" color="purple" />
      </div>
      <SqlBlock code={`-- Illustrative scoring on the training view
SELECT product_id,
       PREDICTION(DEMAND_SURGE_MODEL USING *) AS predicted_surge,
       ROUND(PREDICTION_PROBABILITY(
         DEMAND_SURGE_MODEL, 'SURGE' USING *
       ) * 100, 1) AS surge_probability
FROM oml_demand_training_v
ORDER BY surge_probability DESC
FETCH FIRST 25 ROWS ONLY;`} />
      <div className="oml-model-flow">
        <div className="text-[9px] text-center text-[var(--color-text)] font-bold mb-1">Persisted-model scoring path</div>
        <DiagramBox label="OML_DEMAND_TRAINING_V (engineering components)" sub="12 inputs across component category, price, signal activity and order history" color="#AA643B" />
        <div className="text-center text-[10px] text-[var(--color-text)]">↓ CREATE_MODEL</div>
        <DiagramBox label="DEMAND_SURGE_MODEL (Random Forest)" sub="Configured for 50 trees · automatic preparation" color="#C74634" />
        <div className="text-center text-[10px] text-[var(--color-text)]">↓ PREDICTION()</div>
        <DiagramBox label="Real-Time Scoring in SQL" sub="Class and SURGE probability for eligible components" color="#437C94" />
        <div className="text-center text-[10px] text-[var(--color-text)]">↓ result</div>
        <DiagramBox label="SURGE / NORMAL + probability %" sub="scored inline · no ETL · model persists in DB" color="#4C825C" />
      </div>
    </div>
  );
}

function RFMOraclePanel() {
  return <p>On the model-backed path, CUSTOMER_SEGMENT_MODEL uses K-Means configured for four clusters.
    Its six inputs are lifetime value, days since the last order, order count, total order value, average order value and total units ordered.
    CLUSTER_ID returns the assigned Oracle group. Separately, NTILE(4) ranks recency, frequency and monetary value into quartiles.
    Quartile 1 contains the most recent, most frequent or highest-value records on the respective measure.
    Recency is measured from the latest recorded order date. The SQL fallback derives groups from quartiles.</p>;
}

function ForecastOraclePanel() {
  return <div className="space-y-3">
    <h3>Daily requested component quantities</h3>
    <p>At query time, Oracle SQL sums order-line quantities by order date. The regression uses calendar days elapsed since the first observation in the window.</p>
    <SqlBlock code={`-- Daily input to the quantity regression
SELECT TRUNC(CAST(o.created_at AS DATE)) AS order_day, SUM(oi.quantity) AS units
FROM orders o JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.created_at IS NOT NULL AND oi.quantity IS NOT NULL
GROUP BY TRUNC(CAST(o.created_at AS DATE))`} />
    <p>REGR_SLOPE and REGR_INTERCEPT fit the trend used to project daily units. REGR_R2 measures in-sample fit. The separately persisted REVENUE_PREDICT_MODEL predicts order value. The quantity forecast uses the SQL fit.</p>
  </div>;
}

function ClustersOraclePanel() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold text-[var(--color-text-dim)] uppercase tracking-wider mb-2">
          PRODUCT_CLUSTER_MODEL — K-Means Clustering
        </p>
        <p className="text-sm text-[var(--color-text)] leading-relaxed">
          On the model-backed path, selecting K (3, 5 or 10) rebuilds PRODUCT_CLUSTER_MODEL with that requested cluster count.
          Its eight inputs are unit price, weight in kilograms, units ordered, revenue, order count, total engagement,
          average sentiment and average virality.
        </p>
        <p>
          CLUSTER_ID returns the Oracle cluster identifier. CLUSTER_PROBABILITY returns membership probability.
          The representative is a component with the highest rounded membership probability in its group. The numerical centroid is a point in feature space.
          The SQL fallback forms quantile groups and reports heuristic scores.
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <FeatureBadge label="DBMS_DATA_MINING" color="cyan" />
        <FeatureBadge label="ALGO_KMEANS" color="cyan" />
        <FeatureBadge label="CLUSTER_ID()" color="purple" />
        <FeatureBadge label="CLUSTER_PROBABILITY()" color="purple" />
        <FeatureBadge label="8 Numeric Inputs" color="green" />
        <FeatureBadge label="In-DB Model Persistence" color="yellow" />
      </div>
      <SqlBlock code={`SELECT pcv.product_id,
       CLUSTER_ID(PRODUCT_CLUSTER_MODEL USING *) AS cluster_id,
       ROUND(CLUSTER_PROBABILITY(PRODUCT_CLUSTER_MODEL USING *), 4) AS membership_probability
FROM OML_PRODUCT_CLUSTER_V pcv
ORDER BY cluster_id, membership_probability DESC`} />
      <div className="oml-model-flow">
        <div className="text-[9px] text-center text-[var(--color-text)] font-bold mb-1">DBMS_DATA_MINING K-Means Pipeline</div>
        <DiagramBox label="OML_PRODUCT_CLUSTER_V (engineering components)" sub="Price and weight · order history · signal activity" color="#4F7D7B" />
        <div className="text-center text-[10px] text-[var(--color-text-dim)]">↓ CREATE_MODEL</div>
        <DiagramBox label="PRODUCT_CLUSTER_MODEL (K-Means)" sub="ALGO_KMEANS · selected number of clusters" color="#AA643B" />
        <div className="text-center text-[10px] text-[var(--color-text-dim)]">↓ CLUSTER_ID()</div>
        <DiagramBox label="Cluster Assignment + Probability" sub="assigned cluster · membership probability" color="#796087" />
        <div className="text-center text-[10px] text-[var(--color-text-dim)]">↓ JOIN</div>
        <DiagramBox label="Component details and cluster statistics" sub="size · top category · avg probability" color="#4C825C" />
      </div>
    </div>
  );
}

function InventoryOraclePanel() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold text-[var(--color-text-dim)] uppercase tracking-wider mb-2">
          DEMAND_SURGE_MODEL × Inventory — Availability Risk Intelligence
        </p>
        <p className="text-sm text-[var(--color-text)] leading-relaxed">
          This query screens inventory at active sites. On the model-backed path, each component’s SURGE probability
          can repeat across facilities. The query reads the latest stored forecast for the component, using forecast ID to break date ties.
          It compares site stock with an estimated requirement. A flagged row indicates a need for review.
        </p>
        <p>
          For probability p on a 0–1 scale, the site calculation uses units ordered × (1 + 2.5 × p),
          plus half the mention count and 75% of reserved units. If stored demand is missing, it also adds 65% of the reorder point.
          Estimated demand is the greater of this rounded calculation and stored demand (zero if missing).
          Days of coverage divides on-hand units by one seventh of positive estimated demand. With zero estimated demand, coverage is unavailable.
          The SQL fallback uses a heuristic demand score.
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <FeatureBadge label="DEMAND_SURGE_MODEL" color="purple" />
        <FeatureBadge label="PREDICTION_PROBABILITY()" color="purple" />
        <FeatureBadge label="demand_forecasts table" color="violet" />
        <FeatureBadge label="inventory × fulfillment_centers" color="cyan" />
        <FeatureBadge label="Days of Coverage" color="green" />
      </div>
      <SqlBlock code={`-- Inventory endpoint excerpt: stock status and days of coverage
CASE
  WHEN quantity_on_hand = 0 THEN 'OUT_OF_STOCK'
  WHEN quantity_on_hand < reorder_point * 0.5 THEN 'CRITICAL'
  WHEN quantity_on_hand < reorder_point THEN 'LOW'
  WHEN quantity_on_hand < predicted_demand THEN 'AT_RISK'
  ELSE 'ADEQUATE'
END AS stock_status,
CASE WHEN predicted_demand > 0
  THEN ROUND(quantity_on_hand / (predicted_demand / 7), 1)
  ELSE NULL
END AS days_of_supply`} />
      <div className="oml-model-flow">
        <div className="text-[9px] text-center text-[var(--color-text)] font-bold mb-1">Component Availability & Supply Risk Pipeline</div>
        <DiagramBox label="Latest stored forecast + live component score + site inventory" sub="One forecast per component · site reservations and reorder point" color="#796087" />
        <div className="text-center text-[10px] text-[var(--color-text-dim)]">↓ estimate</div>
        <DiagramBox label="Estimated site demand" sub="Greater of stored demand and the calculated site estimate" color="#A36472" />
        <div className="text-center text-[10px] text-[var(--color-text-dim)]">↓ compare with on-hand stock</div>
        <DiagramBox label="Stock status and days of coverage" sub="OUT_OF_STOCK · CRITICAL · LOW · AT_RISK · ADEQUATE" color="#C74634" />
      </div>
    </div>
  );
}

// ── Main page ──────────────────────────────────────────
export default function OMLAnalytics() {
  const [activeTab, setActiveTab]       = useState('demand');
  const [demandHours, setDemandHours]   = useState(720);
  const [forecastDays, setForecastDays] = useState(7);
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [clusterK, setClusterK]         = useState(5);
  const [showImportance, setShowImportance] = useState(false);

  const { data: summary, loading: summaryLoading } = useData(() => api.ml.summary());
  const { data: demandData, loading: demandLoading, error: demandError, refetch: refetchDemand } =
    useData(() => api.ml.demandForecast({ hours: demandHours }), [demandHours]);
  const { data: segData, loading: segLoading, error: segError } = useData(() => api.ml.customerSegments());
  const { data: forecastData, loading: forecastLoading, error: forecastError, refetch: refetchForecast } =
    useData(() => api.ml.revenueForecast({ metric: 'units', days: 30, forecast: forecastDays }), [forecastDays]);
  const { data: clusterData, loading: clusterLoading, error: clusterError, refetch: refetchClusters } =
    useData(() => api.ml.vectorClusters(clusterK), [clusterK], { autoFetch: activeTab === 'clusters' });
  const { data: invData, loading: invLoading, error: invError, refetch: refetchInv } =
    useData(() => api.ml.inventoryIntelligence());

  const products   = demandData?.products  || [];
  const customers  = segData?.customers    || [];
  const historical = forecastData?.historical || [];
  const forecast   = forecastData?.forecast   || [];
  const model      = forecastData?.model;
  const activeMeta = { demand: demandData?.meta, clusters: clusterData?.meta, inventory: invData?.meta, rfm: segData?.meta, forecast: model }[activeTab];
  const activeError = { demand: demandError, forecast: forecastError, clusters: clusterError, inventory: invError }[activeTab];
  const summaryFit = forecastLoading || forecastError ? null : model?.r_squared;
  const chartData = [...historical, ...forecast].map(row => ({
    ...row, date: Date.parse(row.DAY + 'T00:00:00Z'),
  }));
  const axisDate = value => new Date(value).toISOString().slice(5, 10);

  return (
    <div className="oml-predictions space-y-6 fade-in">

      {/* ── Header ──────────────────────────────── */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <JetGlyph iconClass="oj-fwk-icon-view" className="oml-header-glyph tone-plum" /> Procurement & Inventory Predictions
          </h2>
          <p className="text-sm text-[var(--color-text-dim)] mt-1">
            Oracle in-database analytics — <span className="tone-plum">
              Random Forest · K-Means · Linear regression · PREDICTION() · CLUSTER_ID() · Oracle AI Database 26ai
            </span>
          </p>
        </div>
        <ImportanceButton onClick={() => setShowImportance(true)} />
      </div>

      <ImportanceModal
        open={showImportance}
        onClose={() => setShowImportance(false)}
        content={IMPORTANCE_CONTENT.oml}
      />

      {/* ── Oracle Panel — switches content based on active tab ── */}
      <RegisterOraclePanel title="Procurement & Inventory Predictions">
        {activeTab === 'demand'   && <DemandOraclePanel />}
        {activeTab === 'rfm'      && <RFMOraclePanel />}
        {activeTab === 'forecast' && <ForecastOraclePanel />}
        {activeTab === 'clusters' && <ClustersOraclePanel />}
        {activeTab === 'inventory' && <InventoryOraclePanel />}
      </RegisterOraclePanel>

      {activeError && <p role="alert">{activeError}</p>}
      {activeMeta?.fallback && <p role="status">Oracle returned an analytical SQL fallback. Displayed scores are heuristic measures.</p>}
      {/* ── Summary stat cards ─────────────────── */}
      <div className="oml-stat-grid">
        <StatCard
          iconClass="oj-fwk-icon-sortrelevancehigh"
          label="Components classified as surge"
          value={summaryLoading ? '…' : formatNumber(summary?.PRODUCTS_WITH_SURGE || summary?.products_with_surge || 0)}
          sub="Random Forest PREDICTION()"
          color="#AA643B"
          badge="RF"
        />
        <StatCard
          iconClass="oj-fwk-icon-users"
          label="Requesting teams"
          value={summaryLoading ? '…' : formatNumber(summary?.TOTAL_CUSTOMERS ?? summary?.total_customers ?? 0)}
          sub="K-Means CLUSTER_ID() + RFM"
          color="#C74634"
          badge="KM"
        />
        <StatCard
          iconClass="oj-fwk-icon-view"
          label="Requested quantity trend R²"
          value={forecastLoading ? '…' : (summaryFit != null
            ? `${(summaryFit * 100).toFixed(1)}%`
            : '—')}
          sub="Oracle REGR_R2 · observed order days"
          color="#4C825C"
          badge="OLS"
        />
        <StatCard
          iconClass="oj-fwk-icon-grid"
          label="Reported Mining Models"
          value={summaryLoading ? '…' : (summary?.MODELS_ACTIVE ?? summary?.models_active ?? '—')}
          sub="Non-ONNX models in this schema. The primary response substitutes 4 for a zero or missing count."
          color="#4F7D7B"
          badge="In-DB"
        />
      </div>

      {/* ── Tab Bar ────────────────────────────── */}
      <div className="oml-tabbar" role="tablist" aria-label="OML analytics views">
        {TABS.map(tab => {
          const isActive = activeTab === tab.key;
          return (
            <JetButton
              key={tab.key}
              id={`oml-tab-${tab.key}`}
              label={tab.buttonLabel}
              iconClass={`oj-fwk-icon ${tab.iconClass}`}
              chroming={isActive ? 'callToAction' : 'outlined'}
              role="tab"
              ariaSelected={isActive ? 'true' : 'false'}
              ariaControls={`oml-panel-${tab.key}`}
              className="oml-tab-jet-button"
              onAction={() => setActiveTab(tab.key)}
            />
          );
        })}
      </div>

      {/* ══════════════════════════════════════════
          Tab 1 — Component demand risk
      ══════════════════════════════════════════ */}
      {activeTab === 'demand' && (
        <section
          id="oml-panel-demand"
          role="tabpanel"
          aria-labelledby="oml-tab-demand"
          className="glass-card"
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="text-base font-bold flex items-center gap-2">
                <JetGlyph iconClass="oj-fwk-icon-sortrelevancehigh" className="tone-sienna" />
                Component demand risk
              </h3>
              <p className="text-xs text-[var(--color-text-dim)] mt-0.5">
                On the model-backed path, the Random Forest estimates the probability of the rule-defined SURGE label. The chart shows a request estimate based on recent units, surge probability and mentions.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <JetSelectSingle
                value={String(demandHours)}
                options={DEMAND_WINDOW_OPTIONS}
                ariaLabel="Demand scoring window"
                className="oml-inline-select"
                onValueChange={(value) => setDemandHours(Number(value))}
              />
              <JetButton
                label={demandLoading ? 'Scoring' : 'Refresh'}
                iconClass="oj-fwk-icon oj-fwk-icon-arrowtail-e"
                chroming="outlined"
                disabled={demandLoading}
                onAction={refetchDemand}
              />
            </div>
          </div>

          {demandLoading ? (
            <p className="text-sm text-[var(--color-text-dim)] py-4 text-center">Scoring via PREDICTION(DEMAND_SURGE_MODEL)…</p>
          ) : products.length === 0 ? (
            <p className="text-sm text-[var(--color-text-dim)] py-4 text-center">No components with sufficient signal intensity in this window.</p>
          ) : (
            <div className="oml-demand-results">
              {/* Bar chart — predicted demand */}
              <div>
                <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-2">
                  Estimated request quantities for the 10 highest surge probabilities.
                </p>
                <ResponsiveContainer width="100%" height={330}>
                  <BarChart data={products.slice(0, 10)} layout="vertical" margin={{ left: 0, right: 16 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(49,45,42,0.12)" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 10, fill: '#697778' }} />
                    <YAxis type="category" dataKey="PRODUCT_NAME" width={COMPONENT_AXIS_WIDTH} tick={<ComponentNameTick />} interval={0} />
                    <Tooltip
                      contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 11, color: 'var(--color-text)' }}
                      itemStyle={{ color: 'var(--color-text)' }}
                      labelStyle={{ color: 'var(--color-text)' }}
                      cursor={{ fill: 'rgba(49,45,42,0.08)' }}
                      formatter={(v, n) => [formatNumber(v), n === 'PREDICTED_DEMAND' ? 'Estimated requested units' : n]}
                    />
                    <Bar dataKey="PREDICTED_DEMAND" radius={[0, 4, 4, 0]}>
                      {products.slice(0, 10).map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider border-b border-[var(--color-border)]">
                      <th className="text-left py-2 px-2">Component</th>
                      <th className="text-right py-2 px-2">Signal intensity</th>
                      <th className="text-right py-2 px-2">Predicted Demand</th>
                      <th className="py-2 px-2">Surge probability</th>
                      <th className="text-center py-2 px-2">Signal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, i) => (
                      <tr key={i} className="border-b border-[var(--color-border)]/30 hover:bg-[var(--color-surface-hover)] transition-colors">
                        <td className="py-2 px-2">
                          <div className="font-medium break-words">{p.PRODUCT_NAME}</div>
                          <div className="text-[9px] text-[var(--color-text-dim)]">{p.CATEGORY}</div>
                        </td>
                        <td className="py-2 px-2 text-right font-mono" style={{ color: MOMENTUM_COLORS[p.PEAK_MOMENTUM] || '#697778' }}>
                          {p.AVG_VIRALITY}
                        </td>

                        <td className="py-2 px-2 text-right font-bold">{formatNumber(p.PREDICTED_DEMAND)}</td>
                        <td className="py-2 px-2 min-w-[90px]">
                          {demandData.meta?.fallback ? <span>Heuristic score {p.CONFIDENCE_PCT}</span> : <ConfidenceBar pct={p.SURGE_PROBABILITY} />}
                        </td>
                        <td className="py-2 px-2 text-center">
                          <MomentumBadge flag={p.PEAK_MOMENTUM} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Model explanation */}
          <div className="rounded-lg p-3 text-[10px] flex flex-wrap gap-x-6 gap-y-1"
            style={{ background: 'rgba(170,100,59,0.06)', border: '1px dashed rgba(170,100,59,0.3)', color: 'var(--color-text)' }}>
            <span><strong>Model:</strong> DEMAND_SURGE_MODEL (ALGO_RANDOM_FOREST, configured for 50 trees)</span>
            <span><strong>Scoring:</strong> PREDICTION() / PREDICTION_PROBABILITY()</span>
            <span><strong>Features:</strong> category, unit_price, total_posts, avg_sentiment, total_likes, total_shares, total_views, avg_virality, viral_posts, rising_posts, units_sold, revenue</span>
            <span><strong>Engine:</strong> Oracle DBMS_DATA_MINING — trained model persists in database</span>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════
          Tab 2 — Engineering Team Request Patterns
      ══════════════════════════════════════════ */}
      {activeTab === 'rfm' && (
        <section
          id="oml-panel-rfm"
          role="tabpanel"
          aria-labelledby="oml-tab-rfm"
          className="glass-card"
        >
          <div>
              <h3 className="text-base font-bold flex items-center gap-2">
                <JetGlyph iconClass="oj-fwk-icon-users" className="tone-plum" />
                Engineering Team Request Patterns
              </h3>
            <p className="text-xs text-[var(--color-text-dim)] mt-0.5">
              Model-backed path: CUSTOMER_SEGMENT_MODEL (K-Means, four requested clusters) via DBMS_DATA_MINING +{' '}
              <code className="tone-plum">NTILE(4)</code> analytical ranks alongside CLUSTER_ID() scoring
            </p>
          </div>

          {segLoading ? <p>Reading engineering team requests…</p> : segError ? <p role="alert">{segError}</p> : !customers.length ? <p>No requesting teams returned.</p> : <>
            <p>Compare request frequency and days since the last request. The existing model also uses procurement value and quantity. Cluster numbers describe similar input records.</p>
            <label className="oml-team-filter">Cluster <select value={selectedSegment ?? ''} onChange={e => setSelectedSegment(e.target.value || null)}><option value="">All clusters</option>
              {[...new Set(customers.map(c => c.OML_CLUSTER_ID).filter(n => n != null))].sort((a,b)=>a-b).map(id => <option key={id}>{id}</option>)}</select></label>
            <div className="overflow-x-auto">
              <table className="w-full text-left"><thead><tr><th>Requesting team</th><th>Orders</th><th>Days since last request</th><th>Oracle cluster</th></tr></thead>
              <tbody>{customers.filter(c => !selectedSegment || String(c.OML_CLUSTER_ID) === selectedSegment).map(c => <tr key={c.CUSTOMER_ID}><td>{c.FULL_NAME}</td><td>{c.ORDER_COUNT}</td><td>{c.DAYS_SINCE_LAST_ORDER}</td><td>{segData.meta?.algorithm === 'ALGO_KMEANS' ? c.OML_CLUSTER_ID : 'Unavailable'}</td></tr>)}</tbody></table>
            </div>
          </>}
        </section>
      )}

      {/* ══════════════════════════════════════════
          Tab 3 — Component Requirements Forecast
      ══════════════════════════════════════════ */}
      {activeTab === 'forecast' && (
        <section id="oml-panel-forecast" role="tabpanel" aria-labelledby="oml-tab-forecast" className="glass-card">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h3 className="font-semibold">Component Requirements Forecast</h3>
              <p>Requested units per day across components with recorded order lines.</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <JetSelectSingle value={String(forecastDays)} options={FORECAST_DAY_OPTIONS}
                ariaLabel="Quantity forecast horizon" className="oml-inline-select"
                onValueChange={value => setForecastDays(Number(value))} />
              <JetButton label="Refresh" chroming="outlined" disabled={forecastLoading} onAction={refetchForecast} />
            </div>
          </div>
          {forecastLoading ? <p role="status">Reading order lines…</p> : forecastError
            ? <p role="alert">{forecastError}</p> : <>
            <p><strong>{model?.observations ?? 0} observed days</strong> · {forecastDays}-day horizon · R² {summaryFit == null ? 'unavailable' : summaryFit.toFixed(3)}</p>
            <p>The {model?.lookback_days ?? 30}-day window ends on the latest recorded order-line date. Days without records have unknown demand. A low R² means the time trend explains little of the observed variation. The estimate has no confidence band.</p>
            {historical.length > 0 && <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData} margin={{ top: 8, right: 24, bottom: 4, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="date" domain={['dataMin','dataMax']} scale="time" tickFormatter={axisDate} />
                <YAxis /><Legend /><Tooltip labelFormatter={axisDate} formatter={(value,name) => [Number(value).toFixed(1) + ' units',name]} />
                <Line dataKey="ACTUAL_UNITS" name="Observed" stroke="#4F7D7B" strokeWidth={0} dot={{ r: 3, fill: '#4F7D7B' }} isAnimationActive={false} />
                <Line dataKey="FORECAST_UNITS" name="Projected" stroke="#AA643B" strokeDasharray="5 3" isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>}
            {forecast.length ? <details><summary>Daily projected units</summary>
              <table><thead><tr><th>Date</th><th>Units per day</th></tr></thead><tbody>
                {forecast.map(row => <tr key={row.DAY}><td>{row.DAY}</td><td>{row.FORECAST_UNITS.toFixed(1)}</td></tr>)}
              </tbody></table>
              <p>These are unconstrained trend estimates. A negative projection indicates the trend has gone outside the feasible quantity range.</p>
            </details> : <p>At least two observed dates are needed for a projection.</p>}
          </>}
        </section>
      )}

      {/* ══════════════════════════════════════════
          Tab 4 — Component K-Means Clustering
      ══════════════════════════════════════════ */}
      {activeTab === 'clusters' && (
        <section
          id="oml-panel-clusters"
          role="tabpanel"
          aria-labelledby="oml-tab-clusters"
          className="glass-card"
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="text-base font-bold flex items-center gap-2">
                <JetGlyph iconClass="oj-fwk-icon-grid" className="tone-teal" />
                Component K-Means Clustering
              </h3>
              <p className="text-xs text-[var(--color-text-dim)] mt-0.5">
                Group components by measured attributes and request activity. Oracle K-Means assigns similar feature records to a cluster. A representative is a member, not the numerical centroid.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] text-[var(--color-text-dim)]">Number of clusters (K)</span>
              {[3, 5, 10].map(kVal => (
                <JetButton
                  key={kVal}
                  label={String(kVal)}
                  chroming={clusterK === kVal ? 'callToAction' : 'outlined'}
                  className="oml-k-button"
                  onAction={() => setClusterK(kVal)}
                />
              ))}
              <JetButton
                label={clusterLoading ? 'Clustering' : 'Refresh'}
                iconClass="oj-fwk-icon oj-fwk-icon-arrowtail-e"
                chroming="outlined"
                disabled={clusterLoading}
                onAction={refetchClusters}
              />
            </div>
          </div>

          {clusterLoading ? (
            <div className="py-8 text-center">
              <JetProgressCircle className="oml-loading-progress" ariaLabel="Grouping components" />
              <p className="text-sm text-[var(--color-text-dim)]">Running Oracle clustering (K={clusterK})…</p>
            </div>
          ) : !clusterData?.clusters?.length ? (
            <p className="text-sm text-[var(--color-text-dim)] py-4 text-center">No cluster data available.</p>
          ) : (
            <>
              {/* Cluster summary bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Clusters (K)', value: clusterData.k, color: '#4F7D7B' },
                  { label: 'Components grouped', value: clusterData.total_products, color: '#C74634' },
                  { label: 'Input features', value: clusterData.meta?.features?.length ?? '—', color: '#AA643B' },
                  { label: 'Method', value: clusterData.meta?.fallback ? 'SQL quantiles' : 'Oracle K-Means', color: '#4C825C' },
                ].map((m, i) => (
                  <div key={i} className="rounded-lg p-3 text-center"
                    style={{ background: `${m.color}11`, border: `1px solid ${m.color}33` }}>
                    <p className="text-[10px] text-[var(--color-text-dim)] mb-1">{m.label}</p>
                    <p className="text-sm font-bold" style={{ color: m.color }}>{m.value}</p>
                  </div>
                ))}
              </div>

              {/* Cluster size overview */}
              <div>
                <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-2">Cluster Distribution</p>
                <div className="flex gap-1 h-8 rounded-lg overflow-hidden">
                  {clusterData.clusters.map((cl, i) => (
                    <div
                      key={cl.cluster_id}
                      className="relative group flex items-center justify-center text-[9px] font-bold transition-all hover:opacity-90"
                      style={{
                        width: `${Math.max((cl.size / clusterData.total_products) * 100, 3)}%`,
                        background: CLUSTER_COLORS[i % CLUSTER_COLORS.length],
                      }}
                    >
                      {cl.size}
                      <div className="absolute -top-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded px-2 py-1 text-[9px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        Cluster {cl.cluster_id}: {cl.size} components · {cl.top_category}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cluster cards */}
              <div className="space-y-3">
                {clusterData.clusters.map((cl, i) => {
                  const color = CLUSTER_COLORS[i % CLUSTER_COLORS.length];
                  return (
                    <details key={cl.cluster_id} className="rounded-xl overflow-hidden"
                      style={{ border: `1px solid ${color}33` }}>
                      {/* Cluster header */}
                      <summary className="flex items-center justify-between px-4 py-2.5 cursor-pointer"
                        style={{ background: `${color}11` }}>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                            style={{ background: `${color}33`, color }}>
                            {cl.cluster_id}
                          </div>
                          <div>
                            <p className="text-sm font-semibold" style={{ color }}>
                              Cluster {cl.cluster_id} — {cl.top_category}
                            </p>
                            <p className="text-[10px] text-[var(--color-text-dim)]">
                              {cl.size} components · {clusterData.meta?.fallback ? 'Average fallback score' : 'Average membership probability'}: <span className="font-mono" style={{ color }}>{(cl.avg_similarity * 100).toFixed(1)}%</span>
                              {' · '}Representative component: <span className="text-[var(--color-text)]">{cl.centroid_product}</span>
                            </p>
                          </div>
                        </div>
                        {/* Category breakdown pills */}
                        <div className="flex gap-1 flex-wrap justify-end">
                          {Object.entries(cl.category_breakdown)
                            .sort(([,a],[,b]) => b - a)
                            .slice(0, 4)
                            .map(([cat, cnt]) => (
                              <span key={cat} className="text-[9px] px-1.5 py-0.5 rounded-full"
                                style={{ background: `${color}22`, color, border: `1px solid ${color}33` }}>
                                {cat} ({cnt})
                              </span>
                            ))}
                        </div>
                      </summary>
                      {/* Products grid */}
                      <div className="px-4 py-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
                        {cl.products.map(p => (
                          <div key={p.product_id}
                            className="flex items-center gap-2 px-2 py-1.5 rounded text-[11px] hover:surface-bark-soft transition-colors"
                            style={p.is_centroid ? { background: `${color}11`, border: `1px solid ${color}33` } : {}}>
                            <div className="flex-1 min-w-0">
                              <span className="font-medium break-words block">
                                {p.is_centroid && <span style={{ color }} className="mr-1">★</span>}
                                {p.product_name}
                              </span>
                              <span className="text-[9px] text-[var(--color-text-dim)]">
                                {p.brand_name} · {p.category}
                              </span>
                            </div>
                            <div className="flex-shrink-0 w-12 text-right">
                              <span className="text-[10px] font-mono font-bold"
                                style={{ color: p.similarity >= 0.7 ? '#4C825C' : p.similarity >= 0.5 ? '#AA643B' : '#437C94' }}>
                                {(p.similarity * 100).toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </details>
                  );
                })}
              </div>

              {/* Model explanation */}
              <div className="rounded-lg p-3 text-[10px] flex flex-wrap gap-x-6 gap-y-1"
                style={{ background: 'rgba(79,125,123,0.06)', border: '1px dashed rgba(79,125,123,0.3)', color: 'var(--color-text)' }}>
                <span>{clusterData.meta?.model} · {clusterData.meta?.scoring}</span>
                <span><strong>K:</strong> {clusterData.k} clusters · {clusterData.total_products} components</span>
              </div>
            </>
          )}
        </section>
      )}

      {/* ══════════════════════════════════════════
          Tab 5 — Component Availability & Supply Risk
      ══════════════════════════════════════════ */}
      {activeTab === 'inventory' && (
        <section
          id="oml-panel-inventory"
          role="tabpanel"
          aria-labelledby="oml-tab-inventory"
          className="glass-card"
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="text-base font-bold flex items-center gap-2">
                <JetGlyph iconClass="oj-fwk-icon-tree-document" className="tone-plum" />
                Component Availability & Supply Risk
              </h3>
              <p className="text-xs text-[var(--color-text-dim)] mt-0.5">
                DEMAND_SURGE_MODEL predictions x live inventory - compares stock at each facility with component demand and reorder levels
              </p>
            </div>
            <JetButton
              label={invLoading ? 'Scoring' : 'Refresh'}
              iconClass="oj-fwk-icon oj-fwk-icon-arrowtail-e"
              chroming="outlined"
              disabled={invLoading}
              onAction={refetchInv}
            />
          </div>

          {invLoading ? (
            <p className="text-sm text-[var(--color-text-dim)] py-4 text-center">Scoring inventory via PREDICTION(DEMAND_SURGE_MODEL)…</p>
          ) : !invData?.alerts?.length ? (
            <p className="text-sm text-[var(--color-text-dim)] py-4 text-center">No capacity intelligence data available.</p>
          ) : (
            <>
              {/* Summary cards */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="rounded-lg p-3 text-center" style={{ background: '#C7463411', border: '1px solid #C7463433' }}>
                  <p className="text-[10px] text-[var(--color-text-dim)] mb-1">Critical or out of stock</p>
                  <p className="text-xl font-bold text-[#C74634]">{invData.summary.critical_count}</p>
                </div>
                <div className="rounded-lg p-3 text-center" style={{ background: '#437C9411', border: '1px solid #437C9433' }}>
                  <p className="text-[10px] text-[var(--color-text-dim)] mb-1">At Risk (above stock, after reorder checks)</p>
                  <p className="text-xl font-bold text-[#437C94]">{invData.summary.at_risk_count}</p>
                </div>
                <div className="rounded-lg p-3 text-center" style={{ background: '#AA643B11', border: '1px solid #AA643B33' }}>
                  <p className="text-[10px] text-[var(--color-text-dim)] mb-1">Returned rows classified as surge</p>
                  <p className="text-xl font-bold text-[#AA643B]">{invData.summary.surge_products}</p>
                </div>
      
                <div className="rounded-lg p-3 text-center" style={{ background: '#4C825C11', border: '1px solid #4C825C33' }}>
                  <p className="text-[10px] text-[var(--color-text-dim)] mb-1">Component-location rows returned (up to 100)</p>
                  <p className="text-xl font-bold text-[#4C825C]">{invData.summary.total_alerts}</p>
                </div>
              </div>

              <div className="oml-inventory-charts">
                {/* Capacity status distribution */}
                <div>
                  <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-2 text-center">
                    Capacity Status Distribution
                  </p>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={invData.statusDistribution}
                        cx="50%" cy="50%"
                        innerRadius={45} outerRadius={75}
                        dataKey="count" nameKey="status"
                      >
                        {invData.statusDistribution.map((d, i) => (
                          <Cell key={i} fill={STOCK_COLORS[d.status] || '#7A736E'} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 11, color: 'var(--color-text)' }}
                        itemStyle={{ color: 'var(--color-text)' }}
                        labelStyle={{ color: 'var(--color-text)' }}
                        cursor={false}
                        formatter={(v, n, p) => [`${v} items`, p.payload.status.replace('_', ' ')]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {invData.statusDistribution.map((d, i) => (
                      <span key={i} className="text-[9px] px-1.5 py-0.5 rounded"
                        style={{ background: `${STOCK_COLORS[d.status] || '#7A736E'}22`, color: STOCK_COLORS[d.status] || '#7A736E' }}>
                        {d.status.replace('_', ' ')} ({d.count})
                      </span>
                    ))}
                  </div>
                </div>

                {/* Center summary */}
                <div>
                  <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-2">
                    Alerts by fulfillment site
                  </p>
                  <div className="space-y-1 max-h-[240px] overflow-y-auto">
                    {invData.centerSummary.map((c, i) => (
                      <div key={i} className="flex items-center justify-between text-[10px] rounded px-2 py-1.5 hover:surface-bark-soft">
                        <div>
                          <span className="font-medium">{c.center}</span>
                          <span className="text-[var(--color-text-dim)] ml-1">({c.city})</span>
                        </div>
                        <div className="flex gap-2">
                          {c.critical > 0 && (
                            <span className="text-[#C74634] font-bold">{c.critical} critical</span>
                          )}
                          {c.surges > 0 && (
                            <span className="text-[#AA643B]">{c.surges} surges</span>
                          )}
                          <span className="text-[var(--color-text-dim)]">{c.alerts} total</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top surge probability products */}
                <div>
                  <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-2">
                    Highest Surge Probability
                  </p>
                  <ResponsiveContainer width="100%" height={270}>
                    <BarChart
                      data={invData.alerts.filter(a => a.OML_SURGE_PREDICTION === 'SURGE').slice(0, 8)}
                      layout="vertical" margin={{ left: 0, right: 8 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(49,45,42,0.12)" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 9, fill: '#697778' }} domain={[0, 100]} />
                      <YAxis type="category" dataKey="PRODUCT_NAME" width={COMPONENT_AXIS_WIDTH} tick={<ComponentNameTick />} interval={0} />
                      <Tooltip
                        contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 11, color: 'var(--color-text)' }}
                        itemStyle={{ color: 'var(--color-text)' }}
                        labelStyle={{ color: 'var(--color-text)' }}
                        cursor={{ fill: 'rgba(49,45,42,0.08)' }}
                        formatter={v => [`${v}%`, 'Surge Probability']}
                      />
                      <Bar dataKey="OML_SURGE_PROBABILITY" radius={[0, 4, 4, 0]}>
                        {invData.alerts.filter(a => a.OML_SURGE_PREDICTION === 'SURGE').slice(0, 8).map((_, i) => (
                          <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Alerts table */}
              <div>
                <p>Surge scores use component-level features and can repeat across facilities. Coverage divides on-hand units by one seventh of the component demand estimate.</p>
                <p className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider mb-2">
                  Inventory records — Sorted by OML Surge Probability
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wider border-b border-[var(--color-border)]">
                        <th className="text-left py-2 px-2">Component</th>
                        <th className="text-left py-2 px-2">Facility</th>
                        <th className="text-right py-2 px-2">Available</th>
                        <th className="text-right py-2 px-2">Predicted Demand</th>
                        <th className="text-right py-2 px-2">Surge %</th>
                        <th className="text-center py-2 px-2">Status</th>
                        <th className="text-right py-2 px-2">Days Coverage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invData.alerts.slice(0, 30).map((a, i) => (
                        <tr key={i} className="border-b border-[var(--color-border)]/30 hover:bg-[var(--color-surface-hover)] transition-colors">
                          <td className="py-2 px-2">
                            <div className="font-medium break-words">{a.PRODUCT_NAME}</div>
                            <div className="text-[9px] text-[var(--color-text-dim)]">{a.CATEGORY} · {a.BRAND_NAME}</div>
                          </td>
                          <td className="py-2 px-2 text-[10px]">
                            <div className="break-words">{a.CENTER_NAME}</div>
                          </td>
                          <td className="py-2 px-2 text-right font-mono">{a.QUANTITY_ON_HAND}</td>
                          <td className="py-2 px-2 text-right font-mono tone-sienna">{a.PREDICTED_DEMAND}</td>
                          <td className="py-2 px-2 text-right">
                            <span className="font-bold" style={{
                              color: a.OML_SURGE_PROBABILITY >= 70 ? '#C74634' :
                                     a.OML_SURGE_PROBABILITY >= 40 ? '#AA643B' : '#4C825C'
                            }}>
                              {a.OML_SURGE_PROBABILITY}%
                            </span>
                          </td>
                          <td className="py-2 px-2 text-center">
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                              style={{
                                background: `${STOCK_COLORS[a.STOCK_STATUS] || '#7A736E'}22`,
                                color: STOCK_COLORS[a.STOCK_STATUS] || '#7A736E'
                              }}>
                              {a.STOCK_STATUS?.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-2 px-2 text-right font-mono" style={{
                            color: a.DAYS_OF_SUPPLY != null && a.DAYS_OF_SUPPLY < 3 ? '#C74634' :
                                   a.DAYS_OF_SUPPLY != null && a.DAYS_OF_SUPPLY < 7 ? '#AA643B' : '#4C825C'
                          }}>
                            {a.DAYS_OF_SUPPLY != null ? `${a.DAYS_OF_SUPPLY}d` : '—'}
                          </td>
                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Model explanation */}
              <div className="rounded-lg p-3 text-[10px] flex flex-wrap gap-x-6 gap-y-1"
                style={{ background: 'rgba(121,96,135,0.06)', border: '1px dashed rgba(121,96,135,0.3)', color: 'var(--color-text)' }}>
                <span><strong>Model:</strong> DEMAND_SURGE_MODEL (ALGO_RANDOM_FOREST, configured for 50 trees)</span>
                <span><strong>Scoring:</strong> Component-level surge probability alongside facility stock</span>
                <span><strong>Data:</strong> Latest stored component forecast, inventory and fulfillment_centers</span>
                <span><strong>Engine:</strong> Oracle DBMS_DATA_MINING - component demand classification and inventory analysis</span>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
