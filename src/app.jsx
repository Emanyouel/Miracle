// App shell with routing + Tweaks panel

function App() {
  const [route, setRoute] = React.useState(() => localStorage.getItem('miracle:route') || 'home');
  const [appointments, setAppointments] = React.useState(DEFAULT_APPTS);
  const [tweaks, setTweaks] = React.useState(() => {
    const el = document.getElementById('tweak-defaults');
    const raw = el.textContent.replace(/\/\*EDITMODE-(BEGIN|END)\*\//g, '').trim();
    try { return JSON.parse(raw); } catch { return { accent: '#ffffff', serif: 'cormorant', density: 'comfortable' }; }
  });
  const [tweakOpen, setTweakOpen] = React.useState(false);

  // persist
  React.useEffect(() => localStorage.setItem('miracle:route', route), [route]);
  React.useEffect(() => window.scrollTo({ top: 0, behavior: 'smooth' }), [route]);

  // Tweak listener protocol
  React.useEffect(() => {
    const onMsg = (e) => {
      const d = e.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === '__activate_edit_mode') setTweakOpen(true);
      if (d.type === '__deactivate_edit_mode') setTweakOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // Apply tweaks to CSS vars + font
  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    const serifMap = {
      cormorant: '"Cormorant Garamond", serif',
      playfair: '"Playfair Display", serif',
      fraunces: '"Fraunces", serif',
    };
    document.documentElement.style.setProperty('--serif', serifMap[tweaks.serif] || serifMap.cormorant);
    // load the google font lazily
    if (tweaks.serif === 'playfair' && !document.getElementById('gf-playfair')) {
      const l = document.createElement('link'); l.id = 'gf-playfair'; l.rel='stylesheet';
      l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap';
      document.head.appendChild(l);
    }
    if (tweaks.serif === 'fraunces' && !document.getElementById('gf-fraunces')) {
      const l = document.createElement('link'); l.id = 'gf-fraunces'; l.rel='stylesheet';
      l.href='https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;1,400&display=swap';
      document.head.appendChild(l);
    }
  }, [tweaks]);

  const updateTweak = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*'); } catch {}
  };

  const addAppointment = (a) => setAppointments(list => [a, ...list]);

  let page;
  if (route === 'book') page = <BookPage setRoute={setRoute} addAppointment={addAppointment} />;
  else if (route === 'manage') page = <AppointmentsPage setRoute={setRoute} appointments={appointments} setAppointments={setAppointments} />;
  else page = <Home setRoute={setRoute} />;

  return (
    <div data-screen-label={route === 'home' ? '01 Home' : route === 'book' ? '02 Book' : '03 My Appointments'}>
      <Nav route={route} setRoute={setRoute} />
      {page}
      <Footer setRoute={setRoute} />
      {tweakOpen && <TweaksPanel tweaks={tweaks} update={updateTweak} close={() => setTweakOpen(false)} />}
    </div>
  );
}

function TweaksPanel({ tweaks, update, close }) {
  const accents = [
    { c: 'rgb(1, 99, 225)', name: 'Cobalt' },
    { c: 'rgb(79, 129, 193)', name: 'Slate' },
    { c: 'rgb(255, 255, 255)', name: 'Paper' },
  ];
  return (
    <div className="tweaks-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4>Tweaks</h4>
        <button onClick={close} style={{ border: 0, background: 'transparent', cursor: 'pointer', color: 'var(--muted)' }}>
          <Icon name="close" size={16}/>
        </button>
      </div>
      <div className="tweaks-row">
        <label>Accent</label>
        <div className="swatches">
          {accents.map(a => (
            <button key={a.c} onClick={() => update('accent', a.c)}
              className={`swatch ${tweaks.accent === a.c ? 'active' : ''}`}
              style={{ background: a.c }}
              title={a.name}
            />
          ))}
        </div>
      </div>
      <div className="tweaks-row">
        <label>Display serif</label>
        <div className="toggle-group">
          <button className={tweaks.serif === 'cormorant' ? 'active' : ''} onClick={() => update('serif', 'cormorant')}>Cormorant</button>
          <button className={tweaks.serif === 'fraunces' ? 'active' : ''} onClick={() => update('serif', 'fraunces')}>Fraunces</button>
          <button className={tweaks.serif === 'playfair' ? 'active' : ''} onClick={() => update('serif', 'playfair')}>Playfair</button>
        </div>
      </div>
      <div style={{ borderTop: '1px solid var(--line)', marginTop: 10, paddingTop: 10, fontSize: 11, color: 'var(--muted)', lineHeight: 1.6 }}>
        Toggle the <b>Tweaks</b> button in the toolbar to hide this panel.
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
