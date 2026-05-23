// Modal — "Prolonger l'abonnement"
const ExtendModal = ({ open, onClose, accent = '#5B4FE8' }) => {
  const [motif, setMotif] = React.useState('non-recu');
  const [duree, setDuree] = React.useState('1');
  const [note, setNote] = React.useState('');
  const [sendEmail, setSendEmail] = React.useState(true);

  const DUREES = [
    { id: '1', label: '1 numéro' },
    { id: '2', label: '2 numéros' },
    { id: '3', label: '3 numéros' },
    { id: 'custom', label: 'Personnalisé' },
  ];

  // Compute the "nouveau dernier numéro" from selection
  const RESULT_MAP = {
    '1':      { num: '24568', date: '31 mai 2026' },
    '2':      { num: '24569', date: '30 juin 2026' },
    '3':      { num: '24570', date: '31 juil. 2026' },
    'custom': { num: '24568+', date: 'À définir' },
  };
  const result = RESULT_MAP[duree];

  // Close on Escape
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      style={mStyles.scrim}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}
    >
      <div style={mStyles.modal} role="dialog" aria-modal="true" aria-labelledby="extend-title">
        {/* Header */}
        <header style={mStyles.header}>
          <div>
            <h2 id="extend-title" style={mStyles.title}>Prolonger l'abonnement</h2>
            <div style={mStyles.subtitle}>Martin Dupont · Le Monde, Formule Intégrale</div>
          </div>
          <button onClick={onClose} style={mStyles.closeBtn} aria-label="Fermer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div style={mStyles.divider} />

        {/* Body */}
        <div style={mStyles.body}>
          {/* Motif */}
          <div style={mStyles.field}>
            <label style={mStyles.label} htmlFor="extend-motif">Motif</label>
            <div style={mStyles.selectWrap}>
              <select
                id="extend-motif"
                value={motif}
                onChange={(e) => setMotif(e.target.value)}
                style={mStyles.select}
                onFocus={(e) => { e.target.style.borderColor = accent; e.target.style.boxShadow = `0 0 0 2px ${accent}33`; }}
                onBlur={(e)  => { e.target.style.borderColor = '#D1D5DB'; e.target.style.boxShadow = 'none'; }}
              >
                <option value="non-recu">Numéro non reçu</option>
                <option value="abime">Numéro abîmé</option>
                <option value="tardive">Livraison tardive</option>
                <option value="geste">Geste commercial</option>
              </select>
              <svg style={mStyles.selectChevron} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>

          {/* Durée */}
          <div style={{ ...mStyles.field, marginTop: 16 }}>
            <label style={mStyles.label}>Durée</label>
            <div style={mStyles.pillRow}>
              {DUREES.map(d => {
                const active = d.id === duree;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDuree(d.id)}
                    style={{
                      ...mStyles.pill,
                      ...(active ? {
                        background: '#F5F4FF',
                        borderColor: accent,
                        color: accent,
                        fontWeight: 600,
                      } : null),
                    }}
                  >{d.label}</button>
                );
              })}
            </div>
          </div>

          {/* Résultat card */}
          <div style={{ ...mStyles.resultCard, marginTop: 16, borderColor: '#C4BFFF', background: '#F5F4FF' }}>
            <div style={mStyles.resultTopRow}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8h.01M11 12h1v5h1" />
              </svg>
              <span style={{ ...mStyles.resultLabel, color: accent }}>Nouveau dernier numéro servi</span>
            </div>
            <div style={mStyles.resultValue}>
              <span className="mono">N°{result.num}</span>
              <span style={mStyles.resultSep}>·</span>
              <span>{result.date}</span>
            </div>
          </div>

          {/* Note interne */}
          <div style={{ ...mStyles.field, marginTop: 16 }}>
            <label style={mStyles.label} htmlFor="extend-note">Note interne (optionnel)</label>
            <textarea
              id="extend-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ajouter une note..."
              style={mStyles.textarea}
              onFocus={(e) => { e.target.style.borderColor = accent; e.target.style.boxShadow = `0 0 0 2px ${accent}33`; }}
              onBlur={(e)  => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          {/* Email checkbox */}
          <label style={mStyles.checkRow}>
            <span style={{
              ...mStyles.checkbox,
              ...(sendEmail ? { background: accent, borderColor: accent } : null),
            }}>
              {sendEmail && (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 13 5 5 9-12" />
                </svg>
              )}
            </span>
            <input
              type="checkbox"
              checked={sendEmail}
              onChange={(e) => setSendEmail(e.target.checked)}
              style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
            />
            <span style={mStyles.checkText}>Envoyer un email de confirmation à l'abonné</span>
          </label>
        </div>

        <div style={mStyles.divider} />

        {/* Footer */}
        <footer style={mStyles.footer}>
          <button onClick={onClose} style={mStyles.btnSecondary}>Annuler</button>
          <button
            onClick={onClose}
            style={{ ...mStyles.btnPrimary, background: accent }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#4A3FD4'}
            onMouseLeave={(e) => e.currentTarget.style.background = accent}
          >
            Confirmer la prolongation
          </button>
        </footer>
      </div>
    </div>
  );
};

const mStyles = {
  scrim: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.4)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    animation: 'mahaloFadeIn 140ms ease',
  },
  modal: {
    width: 440,
    maxWidth: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    background: '#FFFFFF',
    borderRadius: 12,
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    animation: 'mahaloPopIn 160ms cubic-bezier(.2,.9,.3,1.1)',
  },
  header: {
    padding: '24px 24px 20px',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    margin: 0,
    fontSize: 17,
    fontWeight: 600,
    color: '#0A0A0F',
    letterSpacing: '-0.01em',
    lineHeight: '24px',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    padding: 2,
    margin: '-2px -4px 0 0',
    borderRadius: 4,
    display: 'flex',
    color: '#9CA3AF',
    flexShrink: 0,
  },
  divider: { height: 1, background: '#E5E7EB' },

  body: { padding: 24 },

  field: { display: 'flex', flexDirection: 'column', gap: 8 },
  label: {
    fontSize: 12,
    fontWeight: 500,
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },

  selectWrap: { position: 'relative' },
  select: {
    appearance: 'none',
    width: '100%',
    background: '#FFFFFF',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    padding: '8px 36px 8px 12px',
    fontSize: 14,
    color: '#0A0A0F',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 120ms, box-shadow 120ms',
    cursor: 'pointer',
  },
  selectChevron: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
  },

  pillRow: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  pill: {
    background: '#FFFFFF',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    padding: '8px 16px',
    fontSize: 13,
    fontWeight: 500,
    color: '#374151',
    cursor: 'pointer',
    transition: 'all 120ms',
    fontFamily: 'inherit',
  },

  resultCard: {
    border: '1px solid',
    borderRadius: 8,
    padding: '12px 16px',
  },
  resultTopRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  resultLabel: {
    fontSize: 12,
    fontWeight: 500,
  },
  resultValue: {
    fontSize: 14,
    fontWeight: 600,
    color: '#0A0A0F',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  resultSep: { color: '#9CA3AF', fontWeight: 400 },

  textarea: {
    width: '100%',
    minHeight: 72,
    background: '#F9FAFB',
    border: '1px solid #E5E7EB',
    borderRadius: 6,
    padding: '10px 12px',
    fontSize: 14,
    color: '#374151',
    resize: 'vertical',
    outline: 'none',
    fontFamily: 'inherit',
    lineHeight: 1.5,
    transition: 'border-color 120ms, box-shadow 120ms',
  },

  checkRow: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
    cursor: 'pointer',
    userSelect: 'none',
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
  checkText: { fontSize: 13, color: '#374151' },

  footer: {
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  btnSecondary: {
    background: '#FFFFFF',
    color: '#374151',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    padding: '8px 16px',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 120ms',
  },
  btnPrimary: {
    background: '#5B4FE8',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: 6,
    padding: '8px 16px',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 120ms',
  },
};

// Inject keyframes once
if (typeof document !== 'undefined' && !document.getElementById('mahalo-modal-kf')) {
  const s = document.createElement('style');
  s.id = 'mahalo-modal-kf';
  s.textContent = `
    @keyframes mahaloFadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes mahaloPopIn  { from { opacity: 0; transform: translateY(8px) scale(.985); } to { opacity: 1; transform: none; } }
  `;
  document.head.appendChild(s);
}

window.ExtendModal = ExtendModal;
