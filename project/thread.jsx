const SUGGESTED_REPLY = `Bonjour Martin,

Merci pour votre message, et toutes nos excuses pour ce désagrément.

Après vérification, votre numéro de mai 2026 a bien été expédié le 4 mai mais semble s'être égaré. Je viens de relancer une expédition de remplacement à votre adresse — vous devriez le recevoir sous 3 à 5 jours ouvrés.

Un avoir d'un mois sera également appliqué sur votre prochaine échéance, à titre de geste commercial.

N'hésitez pas à revenir vers moi si besoin.

Bien cordialement,
Alice Bernard
Service abonnés — Le Monde`;

const Thread = ({ claim, density, accent, state }) => {
  const [reply, setReply] = React.useState('');
  const [aiOpen, setAiOpen] = React.useState(true);
  const [status, setStatus] = React.useState(claim?.status || 'Nouveau');

  React.useEffect(() => {
    setReply('');
    setStatus(claim?.status || 'Nouveau');
    setAiOpen(true);
  }, [claim?.id]);

  const pad = density === 'compact' ? 16 : density === 'comfy' ? 28 : 22;
  const gap = density === 'compact' ? 12 : density === 'comfy' ? 22 : 16;

  if (state === 'empty' || !claim) {
    return (
      <section style={tStyles.col}>
        <div style={tStyles.emptyWrap}>
          <div style={tStyles.emptyIcon}><Icons.Inbox size={28} stroke="#D1D5DB" sw={1.4} /></div>
          <div style={tStyles.emptyTitle}>Sélectionnez une réclamation</div>
          <div style={tStyles.emptySub}>
            Choisissez un élément dans la file de gauche pour afficher le détail,
            le contexte client et les suggestions de réponse.
          </div>
        </div>
      </section>
    );
  }

  if (state === 'loading') {
    return (
      <section style={tStyles.col}>
        <header style={{ ...tStyles.header, padding: `${pad}px` }}>
          <div style={{ ...tStyles.skel, width: '60%', height: 22 }} />
          <div style={{ ...tStyles.skel, width: '35%', height: 14, marginTop: 12 }} />
        </header>
        <div style={{ padding: pad, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ ...tStyles.skel, height: 90 }} />
          <div style={{ ...tStyles.skel, height: 160 }} />
          <div style={{ ...tStyles.skel, height: 60 }} />
        </div>
      </section>
    );
  }

  if (state === 'error') {
    return (
      <section style={tStyles.col}>
        <div style={tStyles.emptyWrap}>
          <div style={{ ...tStyles.emptyIcon, background: '#FEF2F2' }}>
            <Icons.Warn size={26} stroke="#EF4444" sw={1.6} />
          </div>
          <div style={tStyles.emptyTitle}>Impossible de charger la réclamation</div>
          <div style={tStyles.emptySub}>
            Une erreur réseau est survenue. Vérifiez votre connexion et réessayez.
          </div>
          <button style={{ ...tStyles.primaryBtn, marginTop: 16, background: accent }}>
            Réessayer
          </button>
        </div>
      </section>
    );
  }

  const statusKind = status === 'Nouveau' ? 'danger' : status === 'Résolu' ? 'success' : 'warn';

  return (
    <section style={tStyles.col}>
      {/* Subject + status header */}
      <header style={{ ...tStyles.header, padding: `${pad - 4}px ${pad}px` }}>
        <div style={tStyles.headerRow1}>
          <h1 style={tStyles.subjectTitle}>{claim.subject}</h1>
          <div style={tStyles.headerActions}>
            <button style={tStyles.headerBtn} title="Assigner">
              <span style={{ ...tStyles.miniAvatar, background: 'linear-gradient(135deg,#5B4FE8,#7B6FF8)' }}>AB</span>
            </button>
            <button style={tStyles.headerIconBtn} title="Plus">
              <Icons.Dots size={15} stroke="#6B7280"/>
            </button>
          </div>
        </div>
        <div style={tStyles.headerRow2}>
          <Pill kind={statusKind}>● {status}</Pill>
          <div style={tStyles.statusSelect}>
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={tStyles.selectEl}>
              <option>Nouveau</option>
              <option>En cours</option>
              <option>En attente</option>
              <option>Résolu</option>
            </select>
            <Icons.ChevronDown size={11} stroke="#6B7280" />
          </div>
          <span style={tStyles.metaSep}>·</span>
          <span className="mono" style={tStyles.metaId}>{claim.id}</span>
          <span style={tStyles.metaSep}>·</span>
          <span style={tStyles.metaText}>Ouvert il y a {claim.time}</span>
          <span style={{ flex: 1 }} />
          <span style={tStyles.tagsRow}>
            <Pill kind="violet">livraison</Pill>
            <button style={tStyles.addTagBtn}>+ Tag</button>
          </span>
        </div>
      </header>

      {/* Thread body — scrollable */}
      <div style={{ ...tStyles.scrollBody, padding: pad, gap }}>
        {/* AI banner — central */}
        {aiOpen && (
          <div style={{ ...tStyles.aiBanner, borderColor: accent + '40' }}>
            <div style={tStyles.aiTopBar}>
              <span style={{ ...tStyles.aiBadge, background: accent }}>
                <Icons.Sparkle size={11} color="#fff" />
                <span>Analyse IA</span>
              </span>
              <span style={tStyles.aiConfidence}>
                <span style={tStyles.aiConfDot} />
                Confiance 94%
              </span>
              <span style={{ flex: 1 }} />
              <button style={tStyles.aiClose} onClick={() => setAiOpen(false)}>×</button>
            </div>

            <div style={tStyles.aiGrid}>
              <div>
                <div style={tStyles.aiLabel}>Catégorie</div>
                <div style={tStyles.aiValueRow}>
                  <Pill kind="violet">Livraison</Pill>
                  <Pill kind="neutral">Numéro manquant</Pill>
                </div>
              </div>
              <div>
                <div style={tStyles.aiLabel}>Sentiment</div>
                <div style={tStyles.aiValue}>
                  <span style={{ color: '#EF4444', fontWeight: 500 }}>Mécontent</span>
                  <span style={tStyles.aiBar}>
                    <span style={{ ...tStyles.aiBarFill, width: '72%', background: '#EF4444' }} />
                  </span>
                </div>
              </div>
              <div>
                <div style={tStyles.aiLabel}>Priorité</div>
                <div style={tStyles.aiValue}>
                  <Pill kind="warn">Moyenne</Pill>
                  <span style={tStyles.aiSub}>SLA : 4h restantes</span>
                </div>
              </div>
              <div>
                <div style={tStyles.aiLabel}>Action prédite</div>
                <div style={tStyles.aiValue}>
                  <span style={tStyles.aiActionText}>Renvoi du numéro + avoir</span>
                </div>
              </div>
            </div>

            <div style={tStyles.aiSummary}>
              <div style={tStyles.aiLabel}>Résumé</div>
              <p style={tStyles.aiSummaryText}>
                L'abonné Martin Dupont signale ne pas avoir reçu son numéro de mai 2026
                malgré 3 ans d'ancienneté. Il demande une régularisation rapide.
              </p>
            </div>

            <div style={tStyles.aiBtnRow}>
              <button
                style={{ ...tStyles.aiPrimaryBtn, background: accent }}
                onClick={() => setReply(SUGGESTED_REPLY)}
              >
                <Icons.Sparkle size={11} color="#fff" />
                Insérer la réponse suggérée
              </button>
              <button style={tStyles.aiSecondaryBtn}>Voir alternatives</button>
              <button style={tStyles.aiGhostBtn}>Régénérer</button>
            </div>
          </div>
        )}

        {/* Email bubble */}
        <article style={tStyles.bubble}>
          <header style={tStyles.bubbleHeader}>
            <div style={{ ...tStyles.bubbleAvatar, background: claim.avatarColor, color: claim.avatarText || '#fff' }}>
              {claim.initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={tStyles.bubbleNameRow}>
                <span style={tStyles.bubbleName}>{claim.name}</span>
                <span style={tStyles.bubbleEmail}>&lt;{claim.email}&gt;</span>
                <span style={{ flex: 1 }} />
                <span style={tStyles.bubbleTime}>23 mai 2026 · 14:32</span>
              </div>
              <div style={tStyles.bubbleTo}>À : Service abonnés &lt;support@mahalo.fr&gt;</div>
            </div>
          </header>
          <div style={tStyles.bubbleBody}>
            <p style={tStyles.p}>Bonjour,</p>
            <p style={tStyles.p}>
              Je suis abonné au Monde Diplomatique depuis 3 ans (n° abonné <span className="mono" style={tStyles.mono}>SUB-48291</span>) et je n'ai
              toujours pas reçu mon numéro de mai 2026. Mes voisins l'ont reçu il y a deux semaines.
            </p>
            <p style={tStyles.p}>
              Pouvez-vous faire le nécessaire rapidement ? C'est la deuxième fois cette année.
            </p>
            <p style={tStyles.p}>Cordialement,<br />Martin Dupont</p>
          </div>
        </article>

        {/* Internal note */}
        <div style={tStyles.note}>
          <div style={tStyles.noteHeader}>
            <span style={tStyles.noteIcon}>📌</span>
            <span style={tStyles.noteAuthor}>Note interne · Pierre L.</span>
            <span style={{ flex: 1 }} />
            <span style={tStyles.bubbleTime}>il y a 8 min</span>
          </div>
          <div style={tStyles.noteBody}>
            Vérifié dans Logistique : le colis du 04/05 est marqué "livré" mais aucun accusé.
            Probable erreur de tournée — relancer transporteur côté logistique aussi.
          </div>
        </div>
      </div>

      {/* Reply composer */}
      <footer style={tStyles.composer}>
        {reply && reply === SUGGESTED_REPLY && (
          <div style={tStyles.aiInsertedBadge}>
            <Icons.Sparkle size={11} color={accent} />
            <span>Brouillon généré par l'IA — vérifiez avant envoi</span>
            <button style={tStyles.aiInsertedClear} onClick={() => setReply('')}>Effacer</button>
          </div>
        )}
        <div style={tStyles.composerToolbar}>
          <div style={tStyles.toolbarLeft}>
            <button style={tStyles.tbBtn} title="Gras"><Icons.Bold size={14} stroke="#6B7280"/></button>
            <button style={tStyles.tbBtn} title="Italique"><Icons.Italic size={14} stroke="#6B7280"/></button>
            <button style={tStyles.tbBtn} title="Lien"><Icons.Link size={14} stroke="#6B7280"/></button>
            <span style={tStyles.tbSep} />
            <button style={tStyles.tbBtn} title="Variables"><Icons.Braces size={14} stroke="#6B7280"/></button>
            <button style={tStyles.tbBtn} title="Pièce jointe"><Icons.Paperclip size={14} stroke="#6B7280"/></button>
          </div>
          <div style={tStyles.toolbarRight}>
            <button style={{ ...tStyles.tbBtn, gap: 4, padding: '4px 8px', color: accent, fontSize: 12, fontWeight: 500 }}>
              <Icons.Sparkle size={11} color={accent} />
              Améliorer
            </button>
          </div>
        </div>
        <textarea
          id="reply-textarea"
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Rédigez votre réponse..."
          style={tStyles.textarea}
        />
        <div style={tStyles.composerFooter}>
          <label style={tStyles.checkboxLabel}>
            <input type="checkbox" defaultChecked style={{ accentColor: accent }} />
            <span>Marquer comme résolu après envoi</span>
          </label>
          <span style={{ flex: 1 }} />
          <button style={tStyles.secondaryBtn}>Brouillon</button>
          <button style={{ ...tStyles.primaryBtn, background: accent }}>
            <Icons.Send size={13} stroke="#fff" />
            Envoyer
          </button>
        </div>
      </footer>
    </section>
  );
};

const tStyles = {
  col: {
    flex: 1,
    minWidth: 0,
    background: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    overflow: 'hidden',
  },
  header: {
    borderBottom: '1px solid #E5E7EB',
    background: '#FFFFFF',
    flexShrink: 0,
  },
  headerRow1: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    justifyContent: 'space-between',
  },
  subjectTitle: {
    margin: 0,
    fontSize: 18,
    lineHeight: '24px',
    fontWeight: 600,
    color: '#0A0A0F',
    letterSpacing: '-0.015em',
    textWrap: 'pretty',
  },
  headerActions: { display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 },
  headerBtn: {
    background: '#fff', border: '1px solid #E5E7EB',
    borderRadius: 999, padding: 3, display: 'flex',
  },
  headerIconBtn: {
    background: '#fff', border: '1px solid #E5E7EB',
    borderRadius: 6, padding: '6px 8px', display: 'flex',
  },
  miniAvatar: {
    width: 22, height: 22, borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontSize: 9, fontWeight: 600,
  },
  headerRow2: {
    marginTop: 12,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
    fontSize: 12,
    color: '#6B7280',
  },
  statusSelect: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    border: '1px solid #E5E7EB',
    borderRadius: 6,
    padding: '3px 8px 3px 10px',
    background: '#fff',
  },
  selectEl: {
    appearance: 'none',
    background: 'transparent',
    border: 'none',
    fontSize: 12,
    fontWeight: 500,
    color: '#374151',
    paddingRight: 14,
    cursor: 'pointer',
    outline: 'none',
  },
  metaSep: { color: '#D1D5DB' },
  metaId: { fontSize: 11, color: '#6B7280' },
  metaText: { fontSize: 12 },
  tagsRow: { display: 'flex', gap: 4, alignItems: 'center' },
  addTagBtn: {
    background: 'transparent', border: '1px dashed #D1D5DB',
    fontSize: 11, color: '#6B7280', borderRadius: 999, padding: '1px 8px',
  },

  scrollBody: {
    flex: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    background: '#F9FAFB',
  },

  // AI banner
  aiBanner: {
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 10,
    padding: 16,
    boxShadow: '0 1px 3px rgba(91,79,232,0.06)',
    position: 'relative',
  },
  aiTopBar: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 },
  aiBadge: {
    display: 'inline-flex', alignItems: 'center', gap: 5,
    padding: '3px 8px', borderRadius: 999,
    color: '#fff', fontSize: 11, fontWeight: 600,
    letterSpacing: '0.02em',
  },
  aiConfidence: {
    display: 'inline-flex', alignItems: 'center', gap: 5,
    fontSize: 11, color: '#10B981', fontWeight: 500,
  },
  aiConfDot: { width: 6, height: 6, borderRadius: '50%', background: '#10B981' },
  aiClose: {
    background: 'transparent', border: 'none', color: '#9CA3AF',
    fontSize: 18, lineHeight: 1, cursor: 'pointer', padding: 0, width: 20, height: 20,
  },
  aiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
    paddingBottom: 14,
    borderBottom: '1px solid #F3F4F6',
  },
  aiLabel: {
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: '#9CA3AF',
    marginBottom: 6,
  },
  aiValue: { fontSize: 13, color: '#0A0A0F', display: 'flex', flexDirection: 'column', gap: 4 },
  aiValueRow: { display: 'flex', gap: 4, flexWrap: 'wrap' },
  aiSub: { fontSize: 11, color: '#6B7280' },
  aiBar: { height: 4, background: '#F3F4F6', borderRadius: 2, overflow: 'hidden', width: '100%' },
  aiBarFill: { display: 'block', height: '100%', borderRadius: 2 },
  aiActionText: { fontSize: 13, color: '#0A0A0F', fontWeight: 500 },
  aiSummary: { paddingTop: 12 },
  aiSummaryText: {
    margin: 0,
    fontSize: 13,
    lineHeight: '1.55',
    color: '#374151',
    textWrap: 'pretty',
  },
  aiBtnRow: { display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' },
  aiPrimaryBtn: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: '#5B4FE8', color: '#fff',
    border: 'none', borderRadius: 6,
    padding: '7px 14px',
    fontSize: 13, fontWeight: 500,
  },
  aiSecondaryBtn: {
    background: '#fff', color: '#374151',
    border: '1px solid #D1D5DB', borderRadius: 6,
    padding: '7px 14px',
    fontSize: 13, fontWeight: 500,
  },
  aiGhostBtn: {
    background: 'transparent', color: '#6B7280',
    border: 'none', borderRadius: 6,
    padding: '7px 12px',
    fontSize: 13, fontWeight: 500,
  },

  // Bubble
  bubble: {
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  },
  bubbleHeader: {
    padding: '14px 16px',
    display: 'flex',
    gap: 10,
    alignItems: 'flex-start',
    borderBottom: '1px solid #F3F4F6',
  },
  bubbleAvatar: {
    width: 32, height: 32, borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 11, fontWeight: 600,
    flexShrink: 0,
  },
  bubbleNameRow: {
    display: 'flex', alignItems: 'baseline', gap: 6, fontSize: 13,
  },
  bubbleName: { fontWeight: 600, color: '#0A0A0F' },
  bubbleEmail: { color: '#6B7280', fontSize: 12 },
  bubbleTime: { color: '#9CA3AF', fontSize: 11, flexShrink: 0 },
  bubbleTo: { fontSize: 11, color: '#9CA3AF', marginTop: 2 },
  bubbleBody: { padding: '16px' },
  p: { margin: '0 0 10px', fontSize: 14, lineHeight: '1.55', color: '#374151' },
  mono: { fontSize: 12.5, color: '#5B4FE8', background: '#EEF0FD', padding: '0 4px', borderRadius: 3 },

  // Internal note
  note: {
    background: '#FFFBEB',
    border: '1px solid #FDE68A',
    borderRadius: 8,
    padding: 12,
  },
  noteHeader: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 },
  noteIcon: { fontSize: 13 },
  noteAuthor: { fontSize: 12, fontWeight: 600, color: '#92400E' },
  noteBody: { fontSize: 13, color: '#78350F', lineHeight: 1.5 },

  // Composer
  composer: {
    flexShrink: 0,
    background: '#FFFFFF',
    borderTop: '1px solid #E5E7EB',
    padding: '12px 24px 16px',
  },
  aiInsertedBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: '#EEF0FD',
    border: '1px solid #DDD7FF',
    borderRadius: 6,
    padding: '4px 10px',
    fontSize: 11.5,
    color: '#4A3FD4',
    fontWeight: 500,
    marginBottom: 8,
  },
  aiInsertedClear: {
    background: 'transparent', border: 'none',
    color: '#6B7280', textDecoration: 'underline',
    fontSize: 11.5, marginLeft: 6,
  },
  composerToolbar: {
    display: 'flex',
    alignItems: 'center',
    padding: '4px 0',
  },
  toolbarLeft: { display: 'flex', alignItems: 'center', gap: 2, flex: 1 },
  toolbarRight: { display: 'flex', alignItems: 'center', gap: 4 },
  tbBtn: {
    background: 'transparent', border: 'none',
    padding: 6, borderRadius: 4,
    display: 'inline-flex', alignItems: 'center',
  },
  tbSep: { width: 1, height: 16, background: '#E5E7EB', margin: '0 4px' },
  textarea: {
    width: '100%',
    minHeight: 92,
    background: '#fff',
    border: '1px solid #D1D5DB',
    borderRadius: 6,
    padding: '10px 12px',
    fontSize: 14,
    color: '#374151',
    resize: 'none',
    outline: 'none',
    lineHeight: 1.5,
    fontFamily: 'inherit',
  },
  composerFooter: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  checkboxLabel: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontSize: 12, color: '#6B7280', fontWeight: 500,
    cursor: 'pointer',
  },
  primaryBtn: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: '#5B4FE8', color: '#fff',
    border: 'none', borderRadius: 6,
    padding: '8px 16px',
    fontSize: 14, fontWeight: 500,
  },
  secondaryBtn: {
    background: '#fff', color: '#374151',
    border: '1px solid #D1D5DB', borderRadius: 6,
    padding: '8px 14px',
    fontSize: 14, fontWeight: 500,
  },

  // Empty / loading / error
  emptyWrap: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 60,
    background: '#F9FAFB',
    textAlign: 'center',
  },
  emptyIcon: {
    width: 56, height: 56, borderRadius: 14,
    background: '#fff', border: '1px solid #E5E7EB',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: { fontSize: 15, fontWeight: 600, color: '#0A0A0F', marginBottom: 4 },
  emptySub: { fontSize: 13, color: '#6B7280', maxWidth: 320, lineHeight: 1.5 },
  skel: {
    background: 'linear-gradient(90deg,#F3F4F6,#E5E7EB,#F3F4F6)',
    backgroundSize: '200% 100%',
    borderRadius: 6,
    animation: 'skel 1.4s ease-in-out infinite',
  },
};

// Inject skeleton keyframes once
if (typeof document !== 'undefined' && !document.getElementById('skel-kf')) {
  const s = document.createElement('style');
  s.id = 'skel-kf';
  s.textContent = '@keyframes skel{0%{background-position:0% 50%}100%{background-position:-200% 50%}}';
  document.head.appendChild(s);
}

window.Thread = Thread;
