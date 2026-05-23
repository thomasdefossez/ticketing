// dashboard.jsx — Réclamations stats dashboard

const ACCENT = '#5B4FE8';

// ─── KPI Card ───────────────────────────────────────────────────────────────
const KpiCard = ({ label, value, delta, deltaKind, sub, progress }) => {
  const dColor = deltaKind === 'success' ? '#10B981'
              : deltaKind === 'danger'  ? '#EF4444'
              : '#6B7280';
  return (
    <div style={dStyles.kpiCard}>
      <div style={dStyles.kpiLabel}>{label}</div>
      <div style={dStyles.kpiValue}>{value}</div>
      <div style={dStyles.kpiDeltaRow}>
        {delta && <span style={{ color: dColor, fontWeight: 500 }}>{delta}</span>}
        {sub && <span style={dStyles.kpiSub}>{sub}</span>}
      </div>
      {progress !== undefined && (
        <div style={dStyles.kpiProgress}>
          <span style={{ ...dStyles.kpiProgressFill, width: `${progress}%` }} />
        </div>
      )}
    </div>
  );
};

// ─── Card shell ─────────────────────────────────────────────────────────────
const Card = ({ children, style }) => (
  <section style={{ ...dStyles.card, ...style }}>{children}</section>
);

const CardTitle = ({ children, after }) => (
  <div style={dStyles.cardTitleRow}>
    <h3 style={dStyles.cardTitle}>{children}</h3>
    {after}
  </div>
);

// ─── Tab pill row (period selector) ─────────────────────────────────────────
const PeriodTabs = ({ value, onChange }) => {
  const tabs = ['7j', '30j', '90j', 'Personnalisé'];
  return (
    <div style={dStyles.periodWrap}>
      {tabs.map(t => {
        const active = t === value;
        return (
          <button
            key={t}
            onClick={() => onChange(t)}
            style={{
              ...dStyles.periodTab,
              ...(active ? dStyles.periodTabActive : null),
            }}
          >{t}</button>
        );
      })}
    </div>
  );
};

// ─── Main Dashboard ─────────────────────────────────────────────────────────
const Dashboard = () => {
  const [period, setPeriod] = React.useState('30j');

  // Line chart data
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai'];
  const series = [
    { name: 'Reçues',  color: '#5B4FE8', data: [142, 156, 138, 170, 183] },
    { name: 'Résolues', color: '#10B981', data: [128, 144, 130, 158, 167] },
  ];

  // Donut data
  const donut = [
    { label: 'Livraison',    value: 45, color: '#5B4FE8' },
    { label: 'Facturation',  value: 22, color: '#F59E0B' },
    { label: 'Numérique',    value: 18, color: '#6366F1' },
    { label: 'Résiliation',  value: 10, color: '#EF4444' },
    { label: 'Autre',        value: 5,  color: '#9CA3AF' },
  ];

  // Agents
  const agents = [
    { name: 'Alice Bernard',  initials: 'AB', color: '#5B4FE8',
      handled: 47, firstReply: '38 min', resolve: '22h', rate: 96, ai: 41 },
    { name: 'Pierre Lambert', initials: 'PL', color: '#F59E0B',
      handled: 39, firstReply: '52 min', resolve: '1j 6h', rate: 88, ai: 28 },
    { name: 'Camille Roux',   initials: 'CR', color: '#10B981',
      handled: 31, firstReply: '44 min', resolve: '1j 2h', rate: 92, ai: 35 },
  ];

  // Top tags
  const tags = [
    { label: 'livraison',   value: 67 },
    { label: 'facturation', value: 40 },
    { label: 'numérique',   value: 33 },
    { label: 'urgent',      value: 18 },
    { label: 'portage',     value: 12 },
  ];
  const tagsMax = tags[0].value;

  return (
    <div style={dStyles.shell}>
      <Sidebar active="reports" />
      <main style={dStyles.main}>
        {/* HEADER */}
        <header style={dStyles.header}>
          <div>
            <h1 style={dStyles.h1}>Réclamations</h1>
            <div style={dStyles.subtitle}>Le Monde · Mai 2026</div>
          </div>
          <div style={dStyles.headerActions}>
            <PeriodTabs value={period} onChange={setPeriod} />
            <button style={dStyles.exportBtn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
              Exporter
            </button>
          </div>
        </header>

        {/* ROW 1 — KPIs */}
        <section style={dStyles.kpiRow}>
          <KpiCard label="Réclamations reçues"   value="183"   delta="↑ +8%"  deltaKind="success" sub="vs mois dernier" />
          <KpiCard label="1ère réponse moyenne"  value="47 min" delta="↓ −12%" deltaKind="success" sub="vs mois dernier" />
          <KpiCard label="Résolution moyenne"    value="1j 4h"  delta="↑ +5%"  deltaKind="danger"  sub="vs mois dernier" />
          <KpiCard label="Taux de résolution"    value="91%"    delta="↑ +3pts" deltaKind="success" sub="vs mois dernier" progress={91} />
          <KpiCard label="Réponses IA"           value="34%"    sub="11 envois auto" />
        </section>

        {/* ROW 2 — Évolution + Par type */}
        <section style={dStyles.row2}>
          <Card style={{ flex: 3, minWidth: 0 }}>
            <CardTitle
              after={
                <div style={dStyles.legend}>
                  <span style={dStyles.legendItem}>
                    <span style={{ ...dStyles.legendDot, background: '#5B4FE8' }} />
                    Reçues
                  </span>
                  <span style={dStyles.legendItem}>
                    <span style={{ ...dStyles.legendDot, background: '#10B981' }} />
                    Résolues
                  </span>
                </div>
              }
            >Évolution mensuelle</CardTitle>
            <div style={{ marginTop: 8 }}>
              <LineChart series={series} labels={months} width={720} height={260} />
            </div>
          </Card>

          <Card style={{ flex: 2, minWidth: 0 }}>
            <CardTitle>Par type</CardTitle>
            <div style={dStyles.donutLayout}>
              <Donut size={180} thickness={22} segments={donut} centerLabel="183" centerSub="Total" />
              <ul style={dStyles.donutLegend}>
                {donut.map((s, i) => (
                  <li key={i} style={dStyles.donutLegendItem}>
                    <span style={{ ...dStyles.donutLegendDot, background: s.color }} />
                    <span style={dStyles.donutLegendLabel}>{s.label}</span>
                    <span style={dStyles.donutLegendValue}>{s.value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </section>

        {/* ROW 3 — Agents */}
        <section style={{ padding: '0 40px' }}>
          <Card>
            <CardTitle>Performance par agent</CardTitle>
            <div style={{ marginTop: 8, marginInline: -20 }}>
              <table style={dStyles.table}>
                <thead>
                  <tr>
                    <th style={{ ...dStyles.th, paddingLeft: 20 }}>Agent</th>
                    <th style={{ ...dStyles.th, textAlign: 'right' }}>Traités</th>
                    <th style={{ ...dStyles.th, textAlign: 'right' }}>1ère réponse</th>
                    <th style={{ ...dStyles.th, textAlign: 'right' }}>Résolution</th>
                    <th style={{ ...dStyles.th, width: 220 }}>Taux résolution</th>
                    <th style={{ ...dStyles.th, paddingRight: 20, textAlign: 'right' }}>IA utilisée</th>
                  </tr>
                </thead>
                <tbody>
                  {agents.map((a, i) => (
                    <tr key={i} style={dStyles.tr}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ ...dStyles.td, paddingLeft: 20 }}>
                        <div style={dStyles.agentCell}>
                          <span style={{ ...dStyles.agentAvatar, background: a.color }}>{a.initials}</span>
                          <span style={dStyles.agentName}>{a.name}</span>
                        </div>
                      </td>
                      <td style={{ ...dStyles.td, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{a.handled}</td>
                      <td style={{ ...dStyles.td, textAlign: 'right', color: '#6B7280' }}>{a.firstReply}</td>
                      <td style={{ ...dStyles.td, textAlign: 'right', color: '#6B7280' }}>{a.resolve}</td>
                      <td style={dStyles.td}>
                        <div style={dStyles.rateCell}>
                          <span style={dStyles.rateBar}>
                            <span style={{ ...dStyles.rateFill, width: `${a.rate}%` }} />
                          </span>
                          <span style={dStyles.rateLabel}>{a.rate}%</span>
                        </div>
                      </td>
                      <td style={{ ...dStyles.td, paddingRight: 20, textAlign: 'right', color: '#6B7280' }}>{a.ai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        {/* ROW 4 — Tags + Alertes */}
        <section style={dStyles.row4}>
          <Card style={{ flex: 3, minWidth: 0 }}>
            <CardTitle>Top tags</CardTitle>
            <ul style={dStyles.tagsList}>
              {tags.map((t, i) => (
                <li key={i} style={dStyles.tagRow}>
                  <span style={dStyles.tagLabel}>{t.label}</span>
                  <span style={dStyles.tagBar}>
                    <span style={{ ...dStyles.tagFill, width: `${(t.value / tagsMax) * 100}%` }} />
                  </span>
                  <span style={dStyles.tagValue}>{t.value}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card style={{ flex: 2, minWidth: 0 }}>
            <CardTitle
              after={<span style={dStyles.alertBadge}>2</span>}
            >Alertes actives</CardTitle>
            <ul style={dStyles.alertList}>
              <li style={dStyles.alertItem}>
                <div style={dStyles.alertContent}>
                  <div style={dStyles.alertTitle}>3 tickets ouverts depuis + de 48h</div>
                  <div style={dStyles.alertBody}>Plus long délai constaté : 67h sur REC-2812</div>
                </div>
                <button style={dStyles.alertBtn}>Voir</button>
              </li>
              <li style={dStyles.alertItem}>
                <div style={dStyles.alertContent}>
                  <div style={dStyles.alertTitle}>Temps de réponse en hausse +23%</div>
                  <div style={dStyles.alertBody}>Tendance hebdomadaire sur les 7 derniers jours</div>
                </div>
                <button style={dStyles.alertBtn}>Voir</button>
              </li>
            </ul>
          </Card>
        </section>

        <div style={{ height: 40 }} />
      </main>
    </div>
  );
};

const dStyles = {
  shell: { display: 'flex', minHeight: '100vh', background: '#F9FAFB' },
  main: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' },

  header: {
    padding: '32px 40px 24px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 24,
    flexWrap: 'wrap',
  },
  h1: {
    margin: 0,
    fontSize: 24,
    lineHeight: '28px',
    fontWeight: 600,
    color: '#0A0A0F',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 6,
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  periodWrap: {
    display: 'inline-flex',
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 6,
    padding: 2,
  },
  periodTab: {
    background: 'transparent',
    border: 'none',
    padding: '6px 12px',
    fontSize: 13,
    fontWeight: 500,
    color: '#6B7280',
    borderRadius: 4,
    transition: 'background 120ms, color 120ms',
  },
  periodTabActive: {
    background: '#F5F4FF',
    color: '#5B4FE8',
  },
  exportBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: '#FFFFFF',
    color: '#374151',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    padding: '8px 14px',
    fontSize: 14,
    fontWeight: 500,
  },

  // KPI row
  kpiRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: 16,
    padding: '0 40px',
  },
  kpiCard: {
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 8,
    padding: 20,
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  },
  kpiLabel: {
    fontSize: 12,
    fontWeight: 500,
    color: '#6B7280',
    marginBottom: 10,
  },
  kpiValue: {
    fontSize: 28,
    lineHeight: '32px',
    fontWeight: 700,
    color: '#0A0A0F',
    letterSpacing: '-0.02em',
    fontVariantNumeric: 'tabular-nums',
  },
  kpiDeltaRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 6,
    fontSize: 13,
  },
  kpiSub: { color: '#6B7280', fontSize: 12 },
  kpiProgress: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0,
    height: 3,
    background: '#F3F4F6',
  },
  kpiProgressFill: {
    display: 'block',
    height: '100%',
    background: '#5B4FE8',
    borderRadius: '0 2px 2px 0',
  },

  // Card generic
  card: {
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 8,
    padding: 20,
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  },
  cardTitleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardTitle: {
    margin: 0,
    fontSize: 13,
    fontWeight: 600,
    color: '#0A0A0F',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },

  // Row 2
  row2: {
    display: 'flex',
    gap: 24,
    padding: '24px 40px 0',
    alignItems: 'stretch',
  },
  legend: { display: 'flex', gap: 14, fontSize: 12, color: '#6B7280' },
  legendItem: { display: 'inline-flex', alignItems: 'center', gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: '50%' },

  // Donut
  donutLayout: {
    display: 'flex',
    alignItems: 'center',
    gap: 28,
    marginTop: 16,
    justifyContent: 'space-between',
  },
  donutLegend: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    flex: 1,
    minWidth: 0,
  },
  donutLegendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 13,
  },
  donutLegendDot: { width: 8, height: 8, borderRadius: '50%', flexShrink: 0 },
  donutLegendLabel: { flex: 1, color: '#374151' },
  donutLegendValue: { fontWeight: 600, color: '#0A0A0F', fontVariantNumeric: 'tabular-nums' },

  // Table
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 13,
  },
  th: {
    textAlign: 'left',
    fontSize: 11,
    fontWeight: 600,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    padding: '12px 16px',
    borderBottom: '1px solid #E5E7EB',
    background: 'transparent',
  },
  tr: { transition: 'background 100ms', height: 48 },
  td: {
    padding: '0 16px',
    borderBottom: '1px solid #F3F4F6',
    color: '#0A0A0F',
    verticalAlign: 'middle',
    height: 48,
  },
  agentCell: { display: 'flex', alignItems: 'center', gap: 10 },
  agentAvatar: {
    width: 28, height: 28, borderRadius: '50%',
    color: '#FFFFFF',
    fontSize: 11, fontWeight: 600,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  agentName: { fontWeight: 500, color: '#0A0A0F' },
  rateCell: { display: 'flex', alignItems: 'center', gap: 10 },
  rateBar: {
    flex: 1,
    height: 6,
    background: '#F3F4F6',
    borderRadius: 999,
    overflow: 'hidden',
    maxWidth: 140,
  },
  rateFill: { display: 'block', height: '100%', background: '#5B4FE8', borderRadius: 999 },
  rateLabel: { fontSize: 13, fontWeight: 500, color: '#0A0A0F', fontVariantNumeric: 'tabular-nums', width: 36, textAlign: 'right' },

  // Row 4
  row4: {
    display: 'flex',
    gap: 24,
    padding: '24px 40px 0',
    alignItems: 'stretch',
  },
  tagsList: {
    listStyle: 'none',
    padding: 0,
    margin: '16px 0 0',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  tagRow: {
    display: 'grid',
    gridTemplateColumns: '110px 1fr 40px',
    alignItems: 'center',
    gap: 14,
    fontSize: 13,
  },
  tagLabel: { color: '#374151', fontWeight: 500 },
  tagBar: { height: 6, background: '#EEF0FD', borderRadius: 999, overflow: 'hidden' },
  tagFill: { display: 'block', height: '100%', background: '#5B4FE8', borderRadius: 999 },
  tagValue: { fontWeight: 600, color: '#0A0A0F', fontVariantNumeric: 'tabular-nums', textAlign: 'right' },

  // Alerts
  alertBadge: {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    minWidth: 22, height: 18,
    padding: '0 7px',
    background: '#FEF2F2',
    color: '#EF4444',
    borderRadius: 999,
    fontSize: 11, fontWeight: 600,
  },
  alertList: {
    listStyle: 'none',
    padding: 0,
    margin: '16px 0 0',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  alertItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    background: '#FFFBEB',
    borderLeft: '3px solid #F59E0B',
    borderRadius: '0 6px 6px 0',
  },
  alertContent: { flex: 1, minWidth: 0 },
  alertTitle: { fontSize: 13, fontWeight: 600, color: '#92400E', lineHeight: 1.35 },
  alertBody: { fontSize: 12, color: '#9A6A1A', marginTop: 2 },
  alertBtn: {
    background: '#FFFFFF',
    border: '1px solid #FCD34D',
    color: '#92400E',
    borderRadius: 6,
    padding: '5px 12px',
    fontSize: 12,
    fontWeight: 500,
    flexShrink: 0,
  },
};

ReactDOM.createRoot(document.getElementById('root')).render(<Dashboard />);
