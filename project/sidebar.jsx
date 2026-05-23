const Sidebar = ({ active = 'claims' }) => {
  const nav = [
    { id: 'admin', label: 'Administration', icon: Icons.Admin },
    { id: 'claims', label: 'Réclamations', icon: Icons.Claims, badge: 3 },
    { id: 'settings', label: 'Paramètres', icon: Icons.Settings },
  ];

  return (
    <aside style={sbStyles.sidebar}>
      <div style={sbStyles.logoRow}>
        <span style={sbStyles.logoText}>mahalo</span>
        <span style={sbStyles.logoDot} />
      </div>

      <nav style={sbStyles.nav}>
        {nav.map(item => {
          const isActive = item.id === active;
          const IconC = item.icon;
          return (
            <a
              key={item.id}
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{
                ...sbStyles.item,
                ...(isActive ? sbStyles.itemActive : null),
              }}
            >
              {isActive && <span style={sbStyles.itemAccent} />}
              <IconC size={16} stroke={isActive ? '#FFFFFF' : '#9CA3AF'} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge ? (
                <span style={sbStyles.badge}>{item.badge}</span>
              ) : null}
            </a>
          );
        })}
      </nav>

      <div style={sbStyles.footer}>
        <div style={sbStyles.avatar}>AB</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={sbStyles.userName}>Alice Bernard</div>
          <div style={sbStyles.userRole}>Agent · Support</div>
        </div>
        <button style={sbStyles.settingsBtn} aria-label="Paramètres">
          <Icons.Settings size={16} stroke="#9CA3AF" />
        </button>
      </div>
    </aside>
  );
};

const sbStyles = {
  sidebar: {
    width: 220,
    minWidth: 220,
    background: '#1C1C28',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    color: '#9CA3AF',
    fontSize: 13,
  },
  logoRow: {
    padding: '20px 20px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  logoText: {
    color: '#FFFFFF',
    fontWeight: 600,
    fontSize: 16,
    letterSpacing: '-0.01em',
  },
  logoDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#5B4FE8',
    display: 'inline-block',
    marginLeft: 2,
    marginTop: 8,
  },
  nav: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    padding: '0 8px',
  },
  item: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 12px',
    borderRadius: 6,
    color: '#9CA3AF',
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: 13,
    transition: 'background 120ms ease, color 120ms ease',
  },
  itemActive: {
    background: '#2D2D42',
    color: '#FFFFFF',
  },
  itemAccent: {
    position: 'absolute',
    left: 0,
    top: 6,
    bottom: 6,
    width: 2,
    background: '#5B4FE8',
    borderRadius: 2,
  },
  badge: {
    background: '#5B4FE8',
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 600,
    padding: '1px 7px',
    borderRadius: 999,
    minWidth: 18,
    textAlign: 'center',
    lineHeight: '16px',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '12px 16px',
    margin: 8,
    borderRadius: 8,
    background: '#22222F',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: 'linear-gradient(135deg,#5B4FE8,#7B6FF8)',
    color: '#fff',
    fontSize: 12,
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  userName: { color: '#FFFFFF', fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  userRole: { color: '#6B7280', fontSize: 11, marginTop: 1 },
  settingsBtn: {
    background: 'transparent',
    border: 'none',
    padding: 4,
    borderRadius: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};

window.Sidebar = Sidebar;
