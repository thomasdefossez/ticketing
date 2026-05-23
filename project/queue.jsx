const CLAIMS = [
  {
    id: 'REC-2847',
    initials: 'MD',
    avatarColor: '#5B4FE8',
    name: 'Martin Dupont',
    email: 'martin.dupont@gmail.com',
    phone: '+33 6 12 34 56 78',
    time: '10 min',
    subject: 'Je n\u2019ai pas reçu mon numéro de mai',
    preview: 'Je n\u2019ai pas reçu mon numéro de mai 2026.',
    pills: [
      { label: 'Nouveau', kind: 'danger' },
      { label: 'livraison', kind: 'violet' },
    ],
    ai: true,
    status: 'Nouveau',
    unread: true,
  },
  {
    id: 'REC-2842',
    initials: 'SL',
    avatarColor: '#F59E0B',
    name: 'Sophie Laurent',
    email: 'sophie.laurent@orange.fr',
    phone: '+33 6 88 21 04 77',
    time: '1h',
    subject: 'Double prélèvement sur mon abonnement',
    preview: 'Double prélèvement sur mon\u2026',
    pills: [{ label: 'En cours', kind: 'warn' }],
    ai: false,
    status: 'En cours',
  },
  {
    id: 'REC-2831',
    initials: 'JM',
    avatarColor: '#10B981',
    name: 'Jean-Pierre Morel',
    email: 'jp.morel@free.fr',
    phone: '+33 6 04 92 11 38',
    time: 'Hier',
    subject: 'Accès numérique bloqué depuis 3 jours',
    preview: 'Accès numérique bloqué\u2026',
    pills: [{ label: 'En cours', kind: 'warn' }],
    ai: true,
    status: 'En cours',
  },
  {
    id: 'REC-2828',
    initials: '?',
    avatarColor: '#E5E7EB',
    avatarText: '#6B7280',
    name: 'm.petit@gmail.com',
    nameItalic: true,
    email: 'm.petit@gmail.com',
    phone: null,
    time: 'Hier',
    subject: 'Réclamation abonnement',
    preview: 'Réclamation abonnement',
    pills: [{ label: 'Nouveau', kind: 'danger' }],
    warn: true,
    status: 'Nouveau',
    unknown: true,
  },
  {
    id: 'REC-2812',
    initials: 'CF',
    avatarColor: '#6366F1',
    name: 'Claire Fontaine',
    email: 'claire.fontaine@laposte.net',
    phone: '+33 6 71 02 88 14',
    time: '20/05',
    subject: 'Suite à notre échange téléphonique',
    preview: 'Suite à notre échange\u2026',
    pills: [{ label: 'Résolu', kind: 'success' }],
    status: 'Résolu',
  },
];

window.CLAIMS = CLAIMS;

const PILL_STYLES = {
  danger:  { bg: '#FEF2F2', fg: '#EF4444' },
  warn:    { bg: '#FFFBEB', fg: '#D97706' },
  success: { bg: '#ECFDF5', fg: '#10B981' },
  violet:  { bg: '#EEF0FD', fg: '#5B4FE8' },
  neutral: { bg: '#F3F4F6', fg: '#6B7280' },
};
window.PILL_STYLES = PILL_STYLES;

const Pill = ({ kind = 'neutral', children, style }) => {
  const s = PILL_STYLES[kind] || PILL_STYLES.neutral;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      background: s.bg, color: s.fg,
      fontSize: 11, fontWeight: 500,
      padding: '2px 8px', borderRadius: 999,
      whiteSpace: 'nowrap',
      ...style,
    }}>{children}</span>
  );
};
window.Pill = Pill;

const Queue = ({ selectedId, onSelect, tab, setTab }) => {
  const tabs = [
    { id: 'all', label: 'Tous' },
    { id: 'unread', label: 'Non lues', count: 3 },
    { id: 'pending', label: 'En attente' },
    { id: 'resolved', label: 'Résolues' },
  ];

  const filtered = CLAIMS.filter(c => {
    if (tab === 'unread') return c.unread;
    if (tab === 'pending') return c.status === 'En cours';
    if (tab === 'resolved') return c.status === 'Résolu';
    return true;
  });

  return (
    <section style={qStyles.col}>
      <header style={qStyles.header}>
        <h2 style={qStyles.title}>Réclamations</h2>
        <button style={qStyles.iconBtn} aria-label="Composer"><Icons.Pencil size={15} stroke="#6B7280"/></button>
      </header>

      <div style={qStyles.searchWrap}>
        <span style={qStyles.searchIcon}><Icons.Search size={14} stroke="#9CA3AF"/></span>
        <input style={qStyles.searchInput} placeholder="Rechercher..." />
      </div>

      <div style={qStyles.tabs}>
        {tabs.map(t => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                ...qStyles.tab,
                ...(active ? qStyles.tabActive : null),
              }}
            >
              {t.label}
              {t.count ? <span style={{ marginLeft: 4, color: active ? '#5B4FE8' : '#9CA3AF', fontWeight: 600 }}>{t.count}</span> : null}
            </button>
          );
        })}
      </div>

      <div style={qStyles.list}>
        {filtered.map(c => {
          const isSelected = c.id === selectedId;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              style={{
                ...qStyles.item,
                ...(isSelected ? qStyles.itemSelected : null),
              }}
              onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = '#F3F4F6'; }}
              onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = 'transparent'; }}
            >
              {isSelected && <span style={qStyles.itemAccent} />}
              <div style={{
                ...qStyles.avatar,
                background: c.avatarColor,
                color: c.avatarText || '#FFFFFF',
                fontStyle: c.initials === '?' ? 'normal' : 'normal',
              }}>{c.initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={qStyles.row1}>
                  <span style={{
                    ...qStyles.itemName,
                    fontStyle: c.nameItalic ? 'italic' : 'normal',
                    color: c.nameItalic ? '#6B7280' : '#0A0A0F',
                    fontWeight: c.nameItalic ? 500 : 600,
                  }}>{c.name}</span>
                  <span style={qStyles.time}>{c.time}</span>
                </div>
                <div style={qStyles.subject}>{c.subject}</div>
                <div style={qStyles.pillRow}>
                  {c.pills.map((p, i) => <Pill key={i} kind={p.kind}>{p.label}</Pill>)}
                  {c.ai && <Icons.Sparkle size={11} color="#5B4FE8" />}
                  {c.warn && <Icons.Alert size={11} color="#F59E0B" />}
                </div>
              </div>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>
            Aucune réclamation dans cet onglet.
          </div>
        )}
      </div>
    </section>
  );
};

const qStyles = {
  col: {
    width: 320,
    minWidth: 320,
    background: '#F9FAFB',
    borderRight: '1px solid #E5E7EB',
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
  },
  header: {
    padding: '14px 20px',
    borderBottom: '1px solid #E5E7EB',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { margin: 0, fontSize: 15, fontWeight: 600, color: '#0A0A0F', letterSpacing: '-0.01em' },
  iconBtn: { background: 'transparent', border: 'none', padding: 4, borderRadius: 4, display: 'flex' },
  searchWrap: { position: 'relative', padding: '12px 16px 8px' },
  searchIcon: { position: 'absolute', left: 26, top: '50%', transform: 'translateY(-30%)', pointerEvents: 'none' },
  searchInput: {
    width: '100%',
    background: '#F3F4F6',
    border: 'none',
    borderRadius: 6,
    padding: '7px 10px 7px 30px',
    fontSize: 13,
    color: '#0A0A0F',
    outline: 'none',
  },
  tabs: {
    display: 'flex',
    gap: 4,
    padding: '4px 16px 0',
    borderBottom: '1px solid #E5E7EB',
  },
  tab: {
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    padding: '8px 6px',
    fontSize: 12,
    fontWeight: 500,
    color: '#6B7280',
    marginBottom: -1,
  },
  tabActive: {
    color: '#5B4FE8',
    borderBottomColor: '#5B4FE8',
  },
  list: { flex: 1, overflowY: 'auto' },
  item: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    gap: 10,
    alignItems: 'flex-start',
    padding: '12px 20px',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid #F3F4F6',
    textAlign: 'left',
    transition: 'background 100ms ease',
  },
  itemSelected: {
    background: '#EEF0FD',
  },
  itemAccent: {
    position: 'absolute',
    left: 0, top: 0, bottom: 0,
    width: 2,
    background: '#5B4FE8',
  },
  avatar: {
    width: 32, height: 32,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 11,
    fontWeight: 600,
    flexShrink: 0,
    marginTop: 1,
  },
  row1: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
  },
  itemName: {
    fontSize: 13,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  time: {
    fontSize: 11,
    color: '#9CA3AF',
    flexShrink: 0,
  },
  subject: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  pillRow: {
    display: 'flex',
    gap: 4,
    alignItems: 'center',
    marginTop: 6,
    flexWrap: 'wrap',
  },
};

window.Queue = Queue;
