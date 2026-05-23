// admin.jsx — Administration › Réclamations › Messagerie

const ACCENT = '#5B4FE8';

// ── Inputs ─────────────────────────────────────────────────────────────────
const Field = ({ label, hint, children }) => (
  <div style={aStyles.field}>
    <label style={aStyles.label}>{label}</label>
    {hint && <div style={aStyles.hint}>{hint}</div>}
    {children}
  </div>
);

const TextInput = (props) => {
  const [focused, setFocused] = React.useState(false);
  return (
    <input
      type="text"
      {...props}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
      onBlur={(e)  => { setFocused(false); props.onBlur?.(e); }}
      style={{
        ...aStyles.input,
        ...(focused ? aStyles.inputFocus : null),
        ...props.style,
      }}
    />
  );
};

const Select = ({ value, onChange, options }) => {
  const [focused, setFocused] = React.useState(false);
  return (
    <div style={{ position: 'relative', display: 'inline-block', minWidth: 180 }}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...aStyles.input,
          ...(focused ? aStyles.inputFocus : null),
          appearance: 'none',
          paddingRight: 32,
          cursor: 'pointer',
        }}
      >
        {options.map(o => (
          <option key={o.value || o} value={o.value || o}>{o.label || o}</option>
        ))}
      </select>
      <svg style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
        width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
};

const Toggle = ({ value, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!value)}
    style={{
      ...aStyles.toggle,
      background: value ? ACCENT : '#D1D5DB',
    }}
    aria-pressed={value}
  >
    <span style={{
      ...aStyles.toggleKnob,
      transform: value ? 'translateX(16px)' : 'translateX(2px)',
    }} />
  </button>
);

const NumberInput = ({ value, onChange, suffix, min = 0, max = 365 }) => {
  const [focused, setFocused] = React.useState(false);
  return (
    <div style={{
      ...aStyles.numberWrap,
      ...(focused ? { borderColor: ACCENT, boxShadow: `0 0 0 2px ${ACCENT}33` } : null),
    }}>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(parseInt(e.target.value, 10) || 0)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={aStyles.numberInput}
      />
      {suffix && <span style={aStyles.numberSuffix}>{suffix}</span>}
    </div>
  );
};

// ── Setting row (label/desc left + control right) ──────────────────────────
const SettingRow = ({ title, desc, control, last }) => (
  <div style={{ ...aStyles.settingRow, ...(last ? { borderBottom: 'none' } : null) }}>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={aStyles.settingTitle}>{title}</div>
      <div style={aStyles.settingDesc}>{desc}</div>
    </div>
    <div style={{ flexShrink: 0 }}>{control}</div>
  </div>
);

// ── Section header ─────────────────────────────────────────────────────────
const SectionHead = ({ children, after }) => (
  <div style={aStyles.sectionHead}>
    <span style={aStyles.sectionLabel}>{children}</span>
    <span style={aStyles.sectionLine} />
    {after}
  </div>
);

// ── Email provider logos (mini) ────────────────────────────────────────────
const GmailLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <path fill="#EA4335" d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" opacity=".0" />
    <path fill="#4285F4" d="M3 7v10a2 2 0 0 0 2 2h2V11.5L3 7z" />
    <path fill="#34A853" d="M21 7v10a2 2 0 0 1-2 2h-2V11.5L21 7z" />
    <path fill="#FBBC04" d="M5 5h14L12 11 5 5z" />
    <path fill="#EA4335" d="M3 7l9 7 9-7v-.2A1.8 1.8 0 0 0 17.2 5H6.8A1.8 1.8 0 0 0 5 6.8L3 7z" opacity=".0" />
    <path fill="#C5221F" d="M3 7l4 3.2V19H5a2 2 0 0 1-2-2V7z" opacity=".0" />
    <path fill="#FBBC04" d="M3 7l4 3.2V19H5a2 2 0 0 1-2-2V7z" />
  </svg>
);

const OutlookLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <rect x="2" y="6" width="13" height="12" rx="1.5" fill="#0078D4" />
    <text x="8.5" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" fontFamily="Inter">O</text>
    <path fill="#50D9FF" d="M15 8h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6z" />
    <path fill="#28A8EA" d="M15 12l3.5 2 3.5-2v3a1 1 0 0 1-1 1h-6z" />
  </svg>
);

const MahaloMailLogo = () => (
  <div style={{
    width: 22, height: 22, borderRadius: 6,
    background: '#F5F4FF',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  </div>
);

// ── Tabs ───────────────────────────────────────────────────────────────────
const Tabs = ({ tabs, active, onChange }) => (
  <div style={aStyles.tabsWrap}>
    <nav style={aStyles.tabs}>
      {tabs.map(t => {
        const isActive = t === active;
        return (
          <button
            key={t}
            onClick={() => onChange(t)}
            style={{
              ...aStyles.tab,
              ...(isActive ? aStyles.tabActive : null),
            }}
          >{t}</button>
        );
      })}
    </nav>
  </div>
);

// ─── Main ──────────────────────────────────────────────────────────────────
const Admin = () => {
  const [tab, setTab] = React.useState('Messagerie');
  const [connected, setConnected] = React.useState(true);
  const [routageOpen, setRoutageOpen] = React.useState(true);
  const [reopen, setReopen] = React.useState(true);
  const [closeDays, setCloseDays] = React.useState(7);
  const [syncFreq, setSyncFreq] = React.useState('5min');
  const [senderName, setSenderName] = React.useState('Service Abonnés Le Monde');
  const [replyAddr, setReplyAddr] = React.useState('abonnements@lemonde.fr');

  const TABS = ['Messagerie', 'Templates', 'Tags', 'Automatisation', 'Agents', 'Notifications', 'API & Webhooks'];

  return (
    <div style={aStyles.shell}>
      <Sidebar active="admin" />
      <main style={aStyles.main}>
        {/* HEADER */}
        <header style={aStyles.header}>
          <nav style={aStyles.crumb}>
            <span>Administration</span>
            <span style={aStyles.crumbSep}>/</span>
            <span style={{ color: '#0A0A0F' }}>Réclamations</span>
          </nav>
          <h1 style={aStyles.h1}>Réclamations</h1>
          <Tabs tabs={TABS} active={tab} onChange={setTab} />
        </header>

        {/* BODY — only render the Messagerie tab content */}
        <div style={aStyles.content}>
          {tab === 'Messagerie' ? (
            <MessagerieTab
              connected={connected}
              setConnected={setConnected}
              routageOpen={routageOpen}
              setRoutageOpen={setRoutageOpen}
              reopen={reopen}
              setReopen={setReopen}
              closeDays={closeDays}
              setCloseDays={setCloseDays}
              syncFreq={syncFreq}
              setSyncFreq={setSyncFreq}
              senderName={senderName}
              setSenderName={setSenderName}
              replyAddr={replyAddr}
              setReplyAddr={setReplyAddr}
            />
          ) : tab === 'API & Webhooks' ? (
            <ApiTab />
          ) : (
            <div style={aStyles.emptyTab}>
              <div style={aStyles.emptyTitle}>{tab}</div>
              <div style={aStyles.emptyDesc}>Cette section sera bientôt disponible.</div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// ─── Messagerie content ────────────────────────────────────────────────────
const MessagerieTab = (p) => {
  return (
    <div style={aStyles.tabBody}>
      {/* CONNEXION EMAIL */}
      <section>
        <SectionHead
          after={
            <button
              onClick={() => p.setConnected(!p.connected)}
              style={aStyles.toggleStateLink}
              title="Toggle (demo) — bascule l'état Connecté/Non connecté"
            >
              {p.connected ? 'Voir état non connecté' : 'Voir état connecté'}
            </button>
          }
        >Connexion email</SectionHead>

        {p.connected ? (
          <div style={aStyles.card}>
            <div style={aStyles.connRow}>
              <GmailLogo />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={aStyles.connEmail}>abonnements@lemonde.fr</div>
                <div style={aStyles.connSub}>Dernière sync : il y a 2 min</div>
              </div>
              <span style={{ ...aStyles.pill, background: '#ECFDF5', color: '#10B981' }}>
                <span style={{ ...aStyles.pillDot, background: '#10B981' }} />
                Connecté
              </span>
            </div>
            <div style={aStyles.cardFooter}>
              <a href="#" onClick={(e) => e.preventDefault()} style={aStyles.linkGray}>Reconnecter</a>
              <span style={aStyles.linkSep}>·</span>
              <a href="#" onClick={(e) => e.preventDefault()} style={aStyles.linkDanger}>Déconnecter</a>
            </div>
          </div>
        ) : (
          <div style={aStyles.connectGrid}>
            <ConnectCard logo={<GmailLogo />} name="Gmail" desc="OAuth Google" ctaKind="primary" cta="Connecter" />
            <ConnectCard logo={<OutlookLogo />} name="Outlook" desc="OAuth Microsoft" ctaKind="primary" cta="Connecter" />
            <ConnectCard
              logo={<MahaloMailLogo />}
              name="Adresse Mahalo"
              desc={<span className="mono" style={aStyles.monoAddr}>support+lemonde@mahalo.app</span>}
              ctaKind="secondary"
              cta="Activer"
              badge={{ label: 'Aucune config.', bg: '#ECFDF5', fg: '#10B981' }}
            />
          </div>
        )}
      </section>

      {/* IDENTITÉ EXPÉDITEUR */}
      <section style={{ marginTop: 32 }}>
        <SectionHead>Identité expéditeur</SectionHead>
        <div style={aStyles.fieldStack}>
          <Field label="Nom affiché">
            <TextInput value={p.senderName} onChange={(e) => p.setSenderName(e.target.value)} />
          </Field>
          <Field label="Adresse de réponse">
            <TextInput value={p.replyAddr} onChange={(e) => p.setReplyAddr(e.target.value)} />
          </Field>
          <Field label="Signature">
            <SignatureEditor />
          </Field>
        </div>
      </section>

      {/* COMPORTEMENT */}
      <section style={{ marginTop: 32 }}>
        <SectionHead>Comportement</SectionHead>
        <div style={aStyles.settingsGroup}>
          <SettingRow
            title="Fréquence de synchro"
            desc="À quelle fréquence récupérer les nouveaux emails."
            control={
              <Select
                value={p.syncFreq}
                onChange={p.setSyncFreq}
                options={[
                  { value: 'realtime', label: 'Temps réel' },
                  { value: '5min',     label: 'Toutes les 5 min' },
                  { value: '15min',    label: 'Toutes les 15 min' },
                ]}
              />
            }
          />
          <SettingRow
            title="Clôture automatique"
            desc="Clôturer un ticket sans réponse de l'abonné après un délai."
            control={
              <NumberInput value={p.closeDays} onChange={p.setCloseDays} suffix="jours" />
            }
          />
          <SettingRow
            last
            title="Réouverture automatique"
            desc="Rouvrir si l'abonné répond à un ticket clôturé."
            control={<Toggle value={p.reopen} onChange={p.setReopen} />}
          />
        </div>
      </section>

      {/* ROUTAGE */}
      <section style={{ marginTop: 32 }}>
        <SectionHead>Routage</SectionHead>
        <button
          type="button"
          onClick={() => p.setRoutageOpen(!p.routageOpen)}
          style={aStyles.collapseHeader}
        >
          <svg
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            style={{
              transform: p.routageOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 160ms ease',
            }}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
          <span style={aStyles.collapseTitle}>Règles de routage</span>
          <span style={aStyles.rulesPill}>2 règles</span>
        </button>

        {p.routageOpen && (
          <div style={aStyles.rulesList}>
            <RuleRow text={<>Si <Token>objet</Token> contient <Token mono>« facture »</Token> → <Token avatar="SL">Sophie Laurent</Token></>} />
            <RuleRow text={<>Si <Token>expéditeur</Token> inconnu → <Token>Round-robin</Token></>} />
            <button style={aStyles.addRuleBtn}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Ajouter une règle
            </button>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer style={aStyles.footer}>
        <button style={aStyles.btnSaveSecondary}>Annuler</button>
        <button style={aStyles.btnSave}>Enregistrer les modifications</button>
      </footer>
    </div>
  );
};

// ─── small building blocks ─────────────────────────────────────────────────
const Token = ({ children, mono, avatar }) => (
  <span style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 4,
    padding: avatar ? '1px 8px 1px 3px' : '1px 6px',
    fontSize: 12,
    color: '#374151',
    fontFamily: mono ? 'JetBrains Mono, monospace' : 'inherit',
    fontWeight: avatar ? 500 : 400,
  }}>
    {avatar && (
      <span style={{
        width: 16, height: 16, borderRadius: '50%',
        background: '#5B4FE8', color: '#fff',
        fontSize: 9, fontWeight: 600,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>{avatar}</span>
    )}
    {children}
  </span>
);

const RuleRow = ({ text }) => (
  <div style={aStyles.ruleRow}>
    <div style={aStyles.ruleDrag}>
      <svg width="12" height="14" viewBox="0 0 24 24" fill="#9CA3AF">
        <circle cx="9" cy="5" r="1.5"/><circle cx="15" cy="5" r="1.5"/>
        <circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>
        <circle cx="9" cy="19" r="1.5"/><circle cx="15" cy="19" r="1.5"/>
      </svg>
    </div>
    <div style={{ flex: 1, lineHeight: 1.7 }}>{text}</div>
    <div style={aStyles.ruleActions}>
      <button style={aStyles.ruleIconBtn} title="Modifier">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h4l10.5-10.5a2.12 2.12 0 0 0-3-3L5 17v3z"/></svg>
      </button>
      <button style={aStyles.ruleIconBtn} title="Supprimer">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"/></svg>
      </button>
    </div>
  </div>
);

const ConnectCard = ({ logo, name, desc, cta, ctaKind, badge }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      style={{
        ...aStyles.card,
        cursor: 'pointer',
        borderColor: hover ? ACCENT : '#E5E7EB',
        transition: 'border-color 120ms, box-shadow 120ms',
        boxShadow: hover ? `0 0 0 1px ${ACCENT}, 0 4px 10px rgba(91,79,232,0.08)` : '0 1px 3px rgba(0,0,0,0.04)',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        {logo}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#0A0A0F' }}>{name}</div>
          <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{desc}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 12 }}>
        {badge && (
          <span style={{ ...aStyles.pill, background: badge.bg, color: badge.fg }}>
            <span style={{ ...aStyles.pillDot, background: badge.fg }} />
            {badge.label}
          </span>
        )}
        <button style={ctaKind === 'primary' ? aStyles.btnSm : aStyles.btnSmSecondary}>{cta}</button>
      </div>
    </div>
  );
};

const SignatureEditor = () => {
  const [val, setVal] = React.useState(
    "Service Abonnés Le Monde\nDu lundi au vendredi · 9h–18h\nabonnements@lemonde.fr · 01 57 28 20 00"
  );
  return (
    <div style={aStyles.sigWrap}>
      <div style={aStyles.sigToolbar}>
        <button style={aStyles.sigBtn} title="Gras">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round"><path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/></svg>
        </button>
        <button style={aStyles.sigBtn} title="Italique">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round"><path d="M10 5h8M6 19h8M14 5l-4 14"/></svg>
        </button>
        <span style={aStyles.sigSep} />
        <button style={aStyles.sigBtn} title="Lien">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>
        </button>
        <button style={aStyles.sigBtn} title="Image">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="m3 17 5-5 4 4 3-3 6 6"/></svg>
        </button>
      </div>
      <textarea
        value={val}
        onChange={(e) => setVal(e.target.value)}
        style={aStyles.sigTextarea}
      />
    </div>
  );
};

// ── styles ─────────────────────────────────────────────────────────────────
const aStyles = {
  shell: { display: 'flex', minHeight: '100vh', background: '#F9FAFB' },
  main: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' },

  header: { padding: '32px 40px 0' },
  crumb: { fontSize: 13, color: '#6B7280', display: 'flex', alignItems: 'center', gap: 6 },
  crumbSep: { color: '#D1D5DB' },
  h1: { margin: '6px 0 0', fontSize: 24, lineHeight: '28px', fontWeight: 600, color: '#0A0A0F', letterSpacing: '-0.02em' },

  // Tabs
  tabsWrap: { marginTop: 24, borderBottom: '1px solid #E5E7EB' },
  tabs: { display: 'flex', gap: 8 },
  tab: {
    background: 'transparent',
    border: 'none',
    padding: '10px 12px',
    fontSize: 13,
    fontWeight: 500,
    color: '#6B7280',
    borderBottom: '2px solid transparent',
    marginBottom: -1,
    transition: 'color 120ms, border-color 120ms',
  },
  tabActive: {
    color: ACCENT,
    borderBottomColor: ACCENT,
  },

  // Body
  content: { padding: '32px 40px' },
  tabBody: { maxWidth: 720, width: '100%' },

  // Section head
  sectionHead: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    flexShrink: 0,
  },
  sectionLine: {
    flex: 1,
    height: 1,
    background: '#E5E7EB',
  },
  toggleStateLink: {
    background: 'transparent',
    border: 'none',
    padding: 0,
    fontSize: 11,
    color: '#9CA3AF',
    cursor: 'pointer',
    textDecoration: 'underline',
    flexShrink: 0,
  },

  // Card (connected state)
  card: {
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 8,
    padding: 20,
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  },
  connRow: { display: 'flex', alignItems: 'center', gap: 12 },
  connEmail: { fontSize: 14, fontWeight: 500, color: '#0A0A0F' },
  connSub: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  cardFooter: {
    marginTop: 12,
    paddingTop: 12,
    borderTop: '1px solid #F3F4F6',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontSize: 13,
  },
  linkGray: { color: '#6B7280', textDecoration: 'none', fontWeight: 500 },
  linkSep: { color: '#D1D5DB' },
  linkDanger: { color: '#EF4444', textDecoration: 'none', fontWeight: 500 },

  // Pill
  pill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    padding: '2px 8px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
  },
  pillDot: { width: 6, height: 6, borderRadius: '50%' },

  // Connect grid (not connected)
  connectGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 16,
  },
  monoAddr: { fontSize: 11, color: '#6B7280', background: '#F9FAFB', padding: '2px 6px', borderRadius: 4, display: 'inline-block' },

  btnSm: {
    background: ACCENT,
    color: '#FFFFFF',
    border: 'none',
    borderRadius: 6,
    padding: '6px 12px',
    fontSize: 13,
    fontWeight: 500,
  },
  btnSmSecondary: {
    background: '#FFFFFF',
    color: '#374151',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    padding: '6px 12px',
    fontSize: 13,
    fontWeight: 500,
  },

  // Fields
  fieldStack: { display: 'flex', flexDirection: 'column', gap: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: {
    fontSize: 12,
    fontWeight: 500,
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  hint: { fontSize: 12, color: '#6B7280' },
  input: {
    width: '100%',
    background: '#FFFFFF',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    padding: '8px 12px',
    fontSize: 14,
    color: '#0A0A0F',
    outline: 'none',
    transition: 'border-color 120ms, box-shadow 120ms',
  },
  inputFocus: {
    borderColor: ACCENT,
    boxShadow: `0 0 0 2px ${ACCENT}33`,
  },

  // Settings group
  settingsGroup: {
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 8,
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    overflow: 'hidden',
  },
  settingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '16px 20px',
    borderBottom: '1px solid #F3F4F6',
    minHeight: 64,
  },
  settingTitle: { fontSize: 14, fontWeight: 500, color: '#0A0A0F' },
  settingDesc: { fontSize: 12, color: '#6B7280', marginTop: 2 },

  // Toggle
  toggle: {
    position: 'relative',
    width: 34,
    height: 18,
    borderRadius: 999,
    border: 'none',
    padding: 0,
    transition: 'background 160ms',
  },
  toggleKnob: {
    position: 'absolute',
    top: 2,
    left: 0,
    width: 14,
    height: 14,
    borderRadius: '50%',
    background: '#FFFFFF',
    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
    transition: 'transform 160ms ease',
  },

  // Number
  numberWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    background: '#FFFFFF',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    transition: 'border-color 120ms, box-shadow 120ms',
  },
  numberInput: {
    width: 60,
    border: 'none',
    background: 'transparent',
    padding: '8px 8px 8px 12px',
    fontSize: 14,
    color: '#0A0A0F',
    outline: 'none',
    fontFamily: 'inherit',
    MozAppearance: 'textfield',
  },
  numberSuffix: { fontSize: 13, color: '#6B7280', paddingRight: 12 },

  // Collapse / routage
  collapseHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    background: 'transparent',
    border: 'none',
    padding: '4px 0',
    textAlign: 'left',
  },
  collapseTitle: { fontSize: 14, fontWeight: 500, color: '#0A0A0F' },
  rulesPill: {
    background: '#F3F4F6',
    color: '#6B7280',
    fontSize: 11,
    fontWeight: 500,
    padding: '2px 8px',
    borderRadius: 999,
  },
  rulesList: {
    marginTop: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  ruleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: '#F9FAFB',
    border: '1px solid #E5E7EB',
    borderRadius: 6,
    padding: '10px 12px 10px 8px',
    fontSize: 13,
    color: '#374151',
  },
  ruleDrag: { color: '#9CA3AF', display: 'flex', alignItems: 'center', flexShrink: 0, cursor: 'grab' },
  ruleActions: { display: 'flex', gap: 2, flexShrink: 0 },
  ruleIconBtn: { background: 'transparent', border: 'none', padding: 4, borderRadius: 4, display: 'flex' },
  addRuleBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: '#FFFFFF',
    color: ACCENT,
    border: `1px dashed ${ACCENT}80`,
    borderRadius: 6,
    padding: '7px 12px',
    fontSize: 13,
    fontWeight: 500,
    alignSelf: 'flex-start',
  },

  // Signature
  sigWrap: {
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    background: '#FFFFFF',
    overflow: 'hidden',
  },
  sigToolbar: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    padding: '6px 8px',
    borderBottom: '1px solid #F3F4F6',
    background: '#F9FAFB',
  },
  sigBtn: { background: 'transparent', border: 'none', padding: 6, borderRadius: 4, display: 'flex' },
  sigSep: { width: 1, height: 16, background: '#E5E7EB', margin: '0 4px' },
  sigTextarea: {
    width: '100%',
    minHeight: 100,
    border: 'none',
    padding: 12,
    fontSize: 14,
    color: '#374151',
    resize: 'vertical',
    outline: 'none',
    fontFamily: 'inherit',
    lineHeight: 1.5,
    background: '#FFFFFF',
  },

  // Footer
  footer: {
    marginTop: 32,
    paddingTop: 20,
    paddingBottom: 0,
    borderTop: '1px solid #E5E7EB',
    display: 'flex',
    gap: 8,
    justifyContent: 'flex-end',
  },
  btnSave: {
    background: ACCENT,
    color: '#FFFFFF',
    border: 'none',
    borderRadius: 6,
    padding: '8px 16px',
    fontSize: 14,
    fontWeight: 500,
  },
  btnSaveSecondary: {
    background: '#FFFFFF',
    color: '#374151',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    padding: '8px 16px',
    fontSize: 14,
    fontWeight: 500,
  },

  // Empty other tabs
  emptyTab: {
    maxWidth: 720,
    padding: '40px 0',
    textAlign: 'center',
    color: '#6B7280',
  },
  emptyTitle: { fontSize: 16, fontWeight: 600, color: '#0A0A0F', marginBottom: 4 },
  emptyDesc: { fontSize: 13 },
};

// ─── API & Webhooks tab ────────────────────────────────────────────────────
const ApiTab = () => {
  const [secretVisible, setSecretVisible] = React.useState(false);
  const [webhookEnabled, setWebhookEnabled] = React.useState(true);
  const [signing, setSigning] = React.useState(true);
  const [environment, setEnvironment] = React.useState('production');
  const [editorRef] = React.useState('LEMONDE-FR');
  const [tenantId] = React.useState('mhl_tnt_4f8d2a91');
  const [apiToken] = React.useState('mhl_live_pk_8f4a92e3d71c0b6e5d2a91f8c4e07b3d');
  const [webhookUrl, setWebhookUrl] = React.useState('https://api.lemonde.fr/mahalo/events');
  const [webhookSecret] = React.useState('whsec_4f8c2a91d7b6e5d2a91f8c4e07b3d12e');
  const [events, setEvents] = React.useState({
    'claim.created':      true,
    'claim.replied':      true,
    'claim.resolved':     true,
    'claim.reopened':     false,
    'subscription.extended': true,
    'subscription.cancelled': false,
  });
  const [copied, setCopied] = React.useState(null);

  const copy = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 1400);
  };

  return (
    <div style={aStyles.tabBody}>
      {/* IDENTIFIANTS ÉDITEUR */}
      <section>
        <SectionHead
          after={
            <span style={{ ...aStyles.pill,
              background: environment === 'production' ? '#ECFDF5' : '#FFFBEB',
              color: environment === 'production' ? '#10B981' : '#F59E0B' }}>
              <span style={{ ...aStyles.pillDot,
                background: environment === 'production' ? '#10B981' : '#F59E0B' }} />
              {environment === 'production' ? 'Production' : 'Sandbox'}
            </span>
          }
        >Identifiants éditeur</SectionHead>

        <div style={aStyles.card}>
          <KvLine label="Référence éditeur" value={editorRef} hint="Identifiant unique transmis dans toutes les requêtes." copyKey="ref" onCopy={copy} copied={copied} />
          <KvLine label="Tenant ID" value={tenantId} hint="Utilisé pour cibler votre instance dans l'API multi-tenant." copyKey="tid" onCopy={copy} copied={copied} />
          <KvLine
            label="Environnement"
            hint="Sandbox pour tester sans impact réel."
            control={
              <Select
                value={environment}
                onChange={setEnvironment}
                options={[
                  { value: 'production', label: 'Production' },
                  { value: 'sandbox',    label: 'Sandbox' },
                ]}
              />
            }
            last
          />
        </div>
      </section>

      {/* API TOKEN */}
      <section style={{ marginTop: 32 }}>
        <SectionHead
          after={
            <a href="#" onClick={(e) => e.preventDefault()} style={{ ...aStyles.linkGray, fontSize: 11, color: '#9CA3AF' }}>
              Documentation API ↗
            </a>
          }
        >Clé API</SectionHead>

        <div style={aStyles.card}>
          <div style={apiStyles.tokenRow}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={aStyles.settingTitle}>Clé secrète</div>
              <div style={aStyles.settingDesc}>À conserver côté serveur, jamais exposer côté client.</div>
            </div>
            <div style={apiStyles.tokenField}>
              <span className="mono" style={apiStyles.tokenValue}>
                {secretVisible ? apiToken : '••••••••••••••••••••••••••••••••••••••••'}
              </span>
              <button
                style={apiStyles.tokenIconBtn}
                onClick={() => setSecretVisible(!secretVisible)}
                title={secretVisible ? 'Masquer' : 'Afficher'}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {secretVisible
                    ? <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>
                    : <><path d="m3 3 18 18M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.4 4.2M6.6 6.6A17.7 17.7 0 0 0 2 12s3.5 7 10 7c1.7 0 3.3-.5 4.7-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2"/></>}
                </svg>
              </button>
              <span style={apiStyles.tokenSep} />
              <button style={apiStyles.tokenIconBtn} onClick={() => copy('tok', apiToken)} title="Copier">
                {copied === 'tok' ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5 9-12"/></svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
                )}
              </button>
            </div>
          </div>
          <div style={aStyles.cardFooter}>
            <span style={apiStyles.metaText}>Créée le 12 mars 2026 · Dernière utilisation il y a 3 min</span>
            <span style={{ flex: 1 }} />
            <a href="#" onClick={(e) => e.preventDefault()} style={aStyles.linkDanger}>Régénérer</a>
          </div>
        </div>
      </section>

      {/* WEBHOOKS */}
      <section style={{ marginTop: 32 }}>
        <SectionHead
          after={
            <span style={{ ...aStyles.pill,
              background: webhookEnabled ? '#ECFDF5' : '#F3F4F6',
              color: webhookEnabled ? '#10B981' : '#6B7280' }}>
              <span style={{ ...aStyles.pillDot,
                background: webhookEnabled ? '#10B981' : '#9CA3AF' }} />
              {webhookEnabled ? 'Actif' : 'Désactivé'}
            </span>
          }
        >Webhooks</SectionHead>

        <div style={aStyles.settingsGroup}>
          <SettingRow
            title="Activer les webhooks"
            desc="Recevoir une notification HTTP pour chaque événement listé."
            control={<Toggle value={webhookEnabled} onChange={setWebhookEnabled} />}
          />

          <div style={{ ...aStyles.settingRow, flexDirection: 'column', alignItems: 'stretch', gap: 8, opacity: webhookEnabled ? 1 : 0.5 }}>
            <div>
              <div style={aStyles.settingTitle}>URL de réception</div>
              <div style={aStyles.settingDesc}>Endpoint HTTPS qui recevra les payloads JSON signés.</div>
            </div>
            <TextInput
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              disabled={!webhookEnabled}
              placeholder="https://votre-domaine.fr/webhooks/mahalo"
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}
            />
          </div>

          <div style={{ ...aStyles.settingRow, flexDirection: 'column', alignItems: 'stretch', gap: 8, opacity: webhookEnabled ? 1 : 0.5 }}>
            <div>
              <div style={aStyles.settingTitle}>Signature des payloads</div>
              <div style={aStyles.settingDesc}>HMAC-SHA256 dans l'en-tête <span className="mono" style={apiStyles.inlineCode}>X-Mahalo-Signature</span>.</div>
            </div>
            <div style={apiStyles.tokenField}>
              <span className="mono" style={apiStyles.tokenValue}>
                {signing ? webhookSecret : '••••••••••••••••••••••••••••••••••••'}
              </span>
              <button style={apiStyles.tokenIconBtn} onClick={() => setSigning(!signing)} title={signing ? 'Masquer' : 'Afficher'}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {signing
                    ? <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>
                    : <><path d="m3 3 18 18M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.4 4.2M6.6 6.6A17.7 17.7 0 0 0 2 12s3.5 7 10 7c1.7 0 3.3-.5 4.7-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2"/></>}
                </svg>
              </button>
              <span style={apiStyles.tokenSep} />
              <button style={apiStyles.tokenIconBtn} onClick={() => copy('whs', webhookSecret)} title="Copier">
                {copied === 'whs' ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5 9-12"/></svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
                )}
              </button>
            </div>
          </div>

          <div style={{ ...aStyles.settingRow, flexDirection: 'column', alignItems: 'stretch', gap: 10, borderBottom: 'none', opacity: webhookEnabled ? 1 : 0.5 }}>
            <div>
              <div style={aStyles.settingTitle}>Événements à envoyer</div>
              <div style={aStyles.settingDesc}>Sélectionnez les événements qui déclenchent un appel webhook.</div>
            </div>
            <ul style={apiStyles.eventsList}>
              {Object.entries(events).map(([key, on]) => (
                <li key={key} style={apiStyles.eventRow}>
                  <label style={apiStyles.eventLabel}>
                    <span style={{
                      ...apiStyles.checkbox,
                      ...(on ? { background: ACCENT, borderColor: ACCENT } : null),
                    }}>
                      {on && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5 9-12"/></svg>
                      )}
                    </span>
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => setEvents({ ...events, [key]: !on })}
                      style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
                    />
                    <span className="mono" style={apiStyles.eventName}>{key}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* LIVRAISONS RÉCENTES */}
      <section style={{ marginTop: 32 }}>
        <SectionHead
          after={
            <a href="#" onClick={(e) => e.preventDefault()} style={{ ...aStyles.linkGray, fontSize: 11, color: '#9CA3AF' }}>
              Voir le journal complet ↗
            </a>
          }
        >Livraisons récentes</SectionHead>

        <div style={{ ...aStyles.card, padding: 0, overflow: 'hidden' }}>
          <table style={apiStyles.table}>
            <thead>
              <tr>
                <th style={apiStyles.th}>Statut</th>
                <th style={apiStyles.th}>Événement</th>
                <th style={apiStyles.th}>Date</th>
                <th style={{ ...apiStyles.th, textAlign: 'right' }}>Durée</th>
              </tr>
            </thead>
            <tbody>
              <DeliveryRow status="success" event="claim.resolved"        date="il y a 2 min"  ms="142ms" />
              <DeliveryRow status="success" event="claim.replied"         date="il y a 8 min"  ms="98ms" />
              <DeliveryRow status="success" event="subscription.extended" date="il y a 24 min" ms="174ms" />
              <DeliveryRow status="error"   event="claim.created"         date="il y a 1 h"    ms="—"     code="502" />
              <DeliveryRow status="success" event="claim.created"         date="il y a 1 h"    ms="121ms" last />
            </tbody>
          </table>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={aStyles.footer}>
        <button style={aStyles.btnSaveSecondary}>Annuler</button>
        <button style={aStyles.btnSave}>Enregistrer les modifications</button>
      </footer>
    </div>
  );
};

// ─── KV line inside a card ─────────────────────────────────────────────────
const KvLine = ({ label, value, hint, control, copyKey, onCopy, copied, last }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '14px 0',
    borderBottom: last ? 'none' : '1px solid #F3F4F6',
  }}>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={aStyles.settingTitle}>{label}</div>
      {hint && <div style={aStyles.settingDesc}>{hint}</div>}
    </div>
    <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
      {control ? control : (
        <>
          <span className="mono" style={apiStyles.kvValue}>{value}</span>
          <button style={apiStyles.tokenIconBtn} onClick={() => onCopy(copyKey, value)} title="Copier">
            {copied === copyKey ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5 9-12"/></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
            )}
          </button>
        </>
      )}
    </div>
  </div>
);

const DeliveryRow = ({ status, event, date, ms, code, last }) => (
  <tr style={apiStyles.tr}>
    <td style={{ ...apiStyles.td, borderBottom: last ? 'none' : apiStyles.td.borderBottom }}>
      <span style={{
        ...aStyles.pill,
        background: status === 'success' ? '#ECFDF5' : '#FEF2F2',
        color: status === 'success' ? '#10B981' : '#EF4444',
      }}>
        <span style={{ ...aStyles.pillDot, background: status === 'success' ? '#10B981' : '#EF4444' }} />
        {status === 'success' ? '200 OK' : `${code || '5xx'} Erreur`}
      </span>
    </td>
    <td style={{ ...apiStyles.td, borderBottom: last ? 'none' : apiStyles.td.borderBottom }}>
      <span className="mono" style={{ fontSize: 12, color: '#374151' }}>{event}</span>
    </td>
    <td style={{ ...apiStyles.td, borderBottom: last ? 'none' : apiStyles.td.borderBottom, color: '#6B7280', fontSize: 13 }}>{date}</td>
    <td style={{ ...apiStyles.td, borderBottom: last ? 'none' : apiStyles.td.borderBottom, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: '#6B7280', fontSize: 13 }}>{ms}</td>
  </tr>
);

const apiStyles = {
  kvValue: {
    fontSize: 13,
    color: '#0A0A0F',
    background: '#F9FAFB',
    border: '1px solid #E5E7EB',
    padding: '4px 10px',
    borderRadius: 6,
  },

  tokenRow: { display: 'flex', alignItems: 'center', gap: 16 },
  tokenField: {
    display: 'flex',
    alignItems: 'center',
    background: '#F9FAFB',
    border: '1px solid #E5E7EB',
    borderRadius: 6,
    padding: '4px 4px 4px 10px',
    flexShrink: 0,
    maxWidth: '60%',
  },
  tokenValue: {
    fontSize: 12.5,
    color: '#374151',
    paddingRight: 10,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    flex: 1,
    minWidth: 0,
  },
  tokenIconBtn: {
    background: 'transparent',
    border: 'none',
    padding: 6,
    borderRadius: 4,
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
  },
  tokenSep: { width: 1, height: 16, background: '#E5E7EB' },

  inlineCode: {
    background: '#F3F4F6',
    color: '#5B4FE8',
    fontSize: 11.5,
    padding: '1px 5px',
    borderRadius: 3,
  },

  metaText: { fontSize: 12, color: '#9CA3AF' },

  // Events
  eventsList: {
    listStyle: 'none',
    padding: 12,
    margin: 0,
    background: '#F9FAFB',
    border: '1px solid #E5E7EB',
    borderRadius: 6,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 8,
  },
  eventRow: { display: 'flex', alignItems: 'center' },
  eventLabel: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    cursor: 'pointer',
    width: '100%',
    padding: '2px 0',
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    border: '1.5px solid #D1D5DB',
    background: '#FFFFFF',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'background 120ms, border-color 120ms',
  },
  eventName: { fontSize: 12.5, color: '#374151' },

  // Table
  table: { width: '100%', borderCollapse: 'collapse', fontSize: 13 },
  th: {
    textAlign: 'left',
    fontSize: 11,
    fontWeight: 600,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    padding: '10px 16px',
    background: '#F9FAFB',
    borderBottom: '1px solid #E5E7EB',
  },
  tr: { height: 44 },
  td: {
    padding: '0 16px',
    borderBottom: '1px solid #F3F4F6',
    height: 44,
    verticalAlign: 'middle',
    color: '#0A0A0F',
  },
};

ReactDOM.createRoot(document.getElementById('root')).render(<Admin />);
