const Context = ({ claim, accent, density }) => {
  if (!claim) return <aside style={cStyles.col} />;

  const pad = density === 'compact' ? 16 : density === 'comfy' ? 24 : 20;

  return (
    <aside style={cStyles.col}>
      <div style={{ ...cStyles.scrollBody }}>

        {/* Customer card */}
        <section style={{ ...cStyles.card, padding: pad }}>
          <div style={cStyles.customerTop}>
            <div style={{ ...cStyles.bigAvatar, background: claim.avatarColor, color: claim.avatarText || '#fff' }}>
              {claim.initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={cStyles.custName}>{claim.name}</div>
              <div style={cStyles.custMeta}>Abonné depuis nov. 2022</div>
              <div style={cStyles.pillRow}>
                <Pill kind="success">Actif</Pill>
                <Pill kind="violet">VIP · 3 ans</Pill>
              </div>
            </div>
          </div>

          <div style={cStyles.kvList}>
            <KV label="Email" value={claim.email} mono />
            <KV label="Téléphone" value={claim.phone || '—'} mono />
            <KV label="ID abonné" value="SUB-48291" mono accent={accent} />
            <KV label="Adresse" value="12 rue Lafayette, 75009 Paris" />
          </div>

          <button style={{ ...cStyles.viewProfile, color: accent }}>
            Voir la fiche complète <Icons.ArrowRight size={12} stroke={accent} />
          </button>
        </section>

        {/* Subscription */}
        <section style={{ ...cStyles.card, padding: pad }}>
          <SectionTitle>Abonnement actif</SectionTitle>
          <div style={cStyles.subBlock}>
            <div style={cStyles.subTitle}>Le Monde Diplomatique</div>
            <div style={cStyles.subFormula}>Formule papier mensuel</div>
            <div style={cStyles.subFooter}>
              <span style={cStyles.subPrice}>12,50 €<span style={cStyles.subPriceSuffix}>/mois</span></span>
              <Pill kind="success">À jour</Pill>
            </div>
            <div style={cStyles.subProgress}>
              <div style={cStyles.subProgRow}>
                <span>Prochain numéro</span>
                <span style={{ color: '#0A0A0F', fontWeight: 500 }}>04 juin 2026</span>
              </div>
              <div style={cStyles.progBar}>
                <span style={{ ...cStyles.progFill, width: '68%', background: accent }} />
              </div>
            </div>
          </div>
        </section>

        {/* Stats grid */}
        <section style={{ ...cStyles.card, padding: pad, paddingBottom: pad - 4 }}>
          <SectionTitle>Activité</SectionTitle>
          <div style={cStyles.statsGrid}>
            <Stat label="Réclamations" value="3" delta="+1" deltaKind="warn" />
            <Stat label="Résolues" value="89%" delta="↑ 4pts" deltaKind="success" />
            <Stat label="LTV" value="412 €" />
            <Stat label="NPS" value="8" deltaKind="neutral" delta="↑ stable" />
          </div>
        </section>

        {/* AI insights */}
        <section style={{ ...cStyles.card, padding: pad, border: `1px solid ${accent}25`, background: `${accent}08` }}>
          <div style={cStyles.aiTitleRow}>
            <span style={{ ...cStyles.aiTitleBadge, background: accent }}>
              <Icons.Sparkle size={10} color="#fff" />
            </span>
            <span style={cStyles.aiTitleText}>Insights IA</span>
          </div>
          <ul style={cStyles.aiList}>
            <li style={cStyles.aiItem}>
              <span style={{ ...cStyles.aiBullet, background: '#F59E0B' }} />
              <div>
                <div style={cStyles.aiItemTitle}>Problème récurrent</div>
                <div style={cStyles.aiItemBody}>
                  2e réclamation de livraison en 4 mois — vérifier la zone de tournée 75009.
                </div>
              </div>
            </li>
            <li style={cStyles.aiItem}>
              <span style={{ ...cStyles.aiBullet, background: '#EF4444' }} />
              <div>
                <div style={cStyles.aiItemTitle}>Risque churn modéré</div>
                <div style={cStyles.aiItemBody}>
                  Probabilité de résiliation : 34% dans les 90j si non résolu.
                </div>
              </div>
            </li>
            <li style={cStyles.aiItem}>
              <span style={{ ...cStyles.aiBullet, background: '#10B981' }} />
              <div>
                <div style={cStyles.aiItemTitle}>Action recommandée</div>
                <div style={cStyles.aiItemBody}>
                  Geste commercial (1 mois offert) + appel direct sous 24h.
                </div>
              </div>
            </li>
          </ul>
        </section>

        {/* Timeline */}
        <section style={{ ...cStyles.card, padding: pad }}>
          <SectionTitle>Historique</SectionTitle>
          <ol style={cStyles.timeline}>
            <TLItem
              date="23 mai · 14:32"
              title="Nouvelle réclamation"
              body="Numéro de mai non reçu"
              kind="danger"
              first
            />
            <TLItem
              date="04 mai · 09:12"
              title="Expédition n° mai"
              body="Numéro 1234 envoyé"
              kind="neutral"
            />
            <TLItem
              date="14 fév · 11:05"
              title="Réclamation résolue"
              body="Numéro de janvier renvoyé"
              kind="success"
            />
            <TLItem
              date="03 nov 2025"
              title="Renouvellement annuel"
              body="Carte ••5821 — 150,00 €"
              kind="violet"
              last
            />
          </ol>
        </section>

      </div>
    </aside>
  );
};

const SectionTitle = ({ children }) => (
  <div style={cStyles.sectionTitle}>{children}</div>
);

const KV = ({ label, value, mono, accent }) => (
  <div style={cStyles.kvRow}>
    <span style={cStyles.kvLabel}>{label}</span>
    <span
      className={mono ? 'mono' : undefined}
      style={{
        ...cStyles.kvValue,
        fontSize: mono ? 12 : 13,
        color: accent || cStyles.kvValue.color,
        fontWeight: accent ? 500 : 400,
      }}
    >{value}</span>
  </div>
);

const Stat = ({ label, value, delta, deltaKind = 'neutral' }) => {
  const deltaColor = deltaKind === 'success' ? '#10B981' :
                     deltaKind === 'warn'    ? '#F59E0B' :
                     deltaKind === 'danger'  ? '#EF4444' : '#9CA3AF';
  return (
    <div style={cStyles.statCard}>
      <div style={cStyles.statLabel}>{label}</div>
      <div style={cStyles.statValueRow}>
        <span style={cStyles.statValue}>{value}</span>
        {delta && <span style={{ ...cStyles.statDelta, color: deltaColor }}>{delta}</span>}
      </div>
    </div>
  );
};

const TLItem = ({ date, title, body, kind = 'neutral', first, last }) => {
  const dot = PILL_STYLES[kind] || PILL_STYLES.neutral;
  return (
    <li style={cStyles.tlItem}>
      <div style={cStyles.tlDotCol}>
        <span style={{ ...cStyles.tlDot, background: dot.fg }} />
        {!last && <span style={cStyles.tlLine} />}
      </div>
      <div style={{ flex: 1, paddingBottom: last ? 0 : 14 }}>
        <div style={cStyles.tlDate}>{date}</div>
        <div style={cStyles.tlTitle}>{title}</div>
        <div style={cStyles.tlBody}>{body}</div>
      </div>
    </li>
  );
};

const cStyles = {
  col: {
    width: 320,
    minWidth: 320,
    background: '#F9FAFB',
    borderLeft: '1px solid #E5E7EB',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  scrollBody: {
    flex: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    padding: 16,
  },
  card: {
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 8,
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  },
  customerTop: { display: 'flex', gap: 12, alignItems: 'flex-start' },
  bigAvatar: {
    width: 48, height: 48, borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 16, fontWeight: 600, flexShrink: 0,
  },
  custName: { fontSize: 15, fontWeight: 600, color: '#0A0A0F', letterSpacing: '-0.01em' },
  custMeta: { fontSize: 12, color: '#6B7280', marginTop: 1 },
  pillRow: { display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' },

  kvList: {
    marginTop: 16,
    paddingTop: 12,
    borderTop: '1px solid #F3F4F6',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  kvRow: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 },
  kvLabel: { fontSize: 12, color: '#6B7280', fontWeight: 500, flexShrink: 0 },
  kvValue: {
    fontSize: 13, color: '#0A0A0F', textAlign: 'right',
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0,
  },

  viewProfile: {
    marginTop: 14, padding: 0,
    background: 'transparent', border: 'none',
    color: '#5B4FE8', fontSize: 12, fontWeight: 500,
    display: 'inline-flex', alignItems: 'center', gap: 4,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: '#6B7280',
    marginBottom: 12,
  },

  // Subscription
  subBlock: { display: 'flex', flexDirection: 'column' },
  subTitle: { fontSize: 14, fontWeight: 600, color: '#0A0A0F' },
  subFormula: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  subFooter: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, justifyContent: 'space-between' },
  subPrice: { fontSize: 18, fontWeight: 600, color: '#0A0A0F', letterSpacing: '-0.01em' },
  subPriceSuffix: { fontSize: 12, color: '#6B7280', fontWeight: 400, marginLeft: 2 },
  subProgress: { marginTop: 14, paddingTop: 12, borderTop: '1px solid #F3F4F6' },
  subProgRow: {
    display: 'flex', justifyContent: 'space-between',
    fontSize: 12, color: '#6B7280', marginBottom: 6,
  },
  progBar: { height: 4, background: '#F3F4F6', borderRadius: 2, overflow: 'hidden' },
  progFill: { display: 'block', height: '100%', borderRadius: 2 },

  // Stats
  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  statCard: {
    padding: '10px 12px',
    background: '#F9FAFB',
    border: '1px solid #F3F4F6',
    borderRadius: 6,
  },
  statLabel: { fontSize: 11, color: '#6B7280', fontWeight: 500, marginBottom: 4 },
  statValueRow: { display: 'flex', alignItems: 'baseline', gap: 6 },
  statValue: { fontSize: 18, fontWeight: 600, color: '#0A0A0F', letterSpacing: '-0.01em' },
  statDelta: { fontSize: 11, fontWeight: 500 },

  // AI insights
  aiTitleRow: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 },
  aiTitleBadge: {
    width: 18, height: 18, borderRadius: 5,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  },
  aiTitleText: { fontSize: 12, fontWeight: 600, color: '#0A0A0F', textTransform: 'uppercase', letterSpacing: '0.06em' },
  aiList: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 },
  aiItem: { display: 'flex', gap: 10, alignItems: 'flex-start' },
  aiBullet: { width: 6, height: 6, borderRadius: '50%', marginTop: 6, flexShrink: 0 },
  aiItemTitle: { fontSize: 12.5, fontWeight: 600, color: '#0A0A0F' },
  aiItemBody: { fontSize: 12, color: '#6B7280', marginTop: 1, lineHeight: 1.45 },

  // Timeline
  timeline: { listStyle: 'none', padding: 0, margin: 0 },
  tlItem: { display: 'flex', gap: 10 },
  tlDotCol: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    paddingTop: 6, flexShrink: 0, width: 12,
  },
  tlDot: { width: 8, height: 8, borderRadius: '50%', flexShrink: 0 },
  tlLine: { width: 1, flex: 1, background: '#E5E7EB', marginTop: 4, minHeight: 24 },
  tlDate: { fontSize: 11, color: '#9CA3AF', fontWeight: 500 },
  tlTitle: { fontSize: 13, color: '#0A0A0F', fontWeight: 500, marginTop: 1 },
  tlBody: { fontSize: 12, color: '#6B7280', marginTop: 1 },
};

window.Context = Context;
