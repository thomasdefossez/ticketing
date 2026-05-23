// App shell — assembles the 3 columns and wires Tweaks.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#5B4FE8",
  "density": "regular",
  "layout": "three",
  "state": "default",
  "modalOpen": true
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = ['#5B4FE8', '#0EA5E9', '#10B981', '#F97316', '#0A0A0F'];

const App = () => {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [selectedId, setSelectedId] = React.useState('REC-2847');
  const [tab, setTab] = React.useState('all');

  // Layout-dependent: 'two' hides the context column
  const showContext = t.layout === 'three' && t.state === 'default';
  const claim = CLAIMS.find(c => c.id === selectedId);

  // Override accent on dynamic CSS variable so children using inline styles can pick it up
  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', t.accent);
  }, [t.accent]);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar active="claims" accent={t.accent} />
      <Queue
        selectedId={selectedId}
        onSelect={setSelectedId}
        tab={tab}
        setTab={setTab}
        density={t.density}
        accent={t.accent}
        state={t.state}
      />
      <Thread
        claim={claim}
        density={t.density}
        accent={t.accent}
        state={t.state}
      />
      {showContext && (
        <Context claim={claim} accent={t.accent} density={t.density} />
      )}

      <ExtendModal
        open={t.modalOpen}
        onClose={() => setTweak('modalOpen', false)}
        accent={t.accent}
      />

      <TweaksPanel>
        <TweakSection label="Apparence" />
        <TweakColor
          label="Accent"
          value={t.accent}
          options={ACCENT_OPTIONS}
          onChange={(v) => setTweak('accent', v)}
        />
        <TweakRadio
          label="Densité"
          value={t.density}
          options={['compact', 'regular', 'comfy']}
          onChange={(v) => setTweak('density', v)}
        />

        <TweakSection label="Layout" />
        <TweakRadio
          label="Colonnes"
          value={t.layout}
          options={[
            { value: 'two', label: '2 col.' },
            { value: 'three', label: '3 col.' },
          ]}
          onChange={(v) => setTweak('layout', v)}
        />

        <TweakSection label="Modale" />
        <TweakToggle
          label="Prolonger l'abonnement"
          value={t.modalOpen}
          onChange={(v) => setTweak('modalOpen', v)}
        />

        <TweakSection label="État du thread" />
        <TweakSelect
          label="Variation"
          value={t.state}
          options={[
            { value: 'default', label: 'Défaut · sélection' },
            { value: 'empty', label: 'Vide · rien sélectionné' },
            { value: 'loading', label: 'Chargement' },
            { value: 'error', label: 'Erreur' },
          ]}
          onChange={(v) => setTweak('state', v)}
        />
      </TweaksPanel>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
