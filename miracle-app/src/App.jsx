import { useState, useEffect } from 'react';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Icon from './components/Icon';
import Home from './pages/Home';
import Book from './pages/Book';
import Appointments, { DEFAULT_APPTS } from './pages/Appointments';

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
          <Icon name="close" size={16} />
        </button>
      </div>
      <div className="tweaks-row">
        <label>Accent</label>
        <div className="swatches">
          {accents.map(a => (
            <button key={a.c} onClick={() => update('accent', a.c)} className={`swatch ${tweaks.accent === a.c ? 'active' : ''}`} style={{ background: a.c }} title={a.name} />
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

export default function App() {
  const [route, setRoute] = useState(() => localStorage.getItem('miracle:route') || 'home');
  const [appointments, setAppointments] = useState(DEFAULT_APPTS);
  const [tweaks, setTweaks] = useState({ accent: '#ffffff', serif: 'cormorant' });
  const [tweakOpen, setTweakOpen] = useState(false);

  useEffect(() => { localStorage.setItem('miracle:route', route); }, [route]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [route]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    const serifMap = {
      cormorant: '"Cormorant Garamond", serif',
      playfair: '"Playfair Display", serif',
      fraunces: '"Fraunces", serif',
    };
    document.documentElement.style.setProperty('--serif', serifMap[tweaks.serif] || serifMap.cormorant);
    if (tweaks.serif === 'playfair' && !document.getElementById('gf-playfair')) {
      const l = document.createElement('link'); l.id = 'gf-playfair'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap';
      document.head.appendChild(l);
    }
    if (tweaks.serif === 'fraunces' && !document.getElementById('gf-fraunces')) {
      const l = document.createElement('link'); l.id = 'gf-fraunces'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;1,400&display=swap';
      document.head.appendChild(l);
    }
  }, [tweaks]);

  const [selectedService, setSelectedService] = useState(null);

  const updateTweak = (k, v) => setTweaks(prev => ({ ...prev, [k]: v }));
  const addAppointment = (a) => setAppointments(list => [a, ...list]);

  const handleBookService = (serviceId) => {
    setSelectedService(serviceId);
    setRoute('book');
  };

  let page;
  if (route === 'book') page = <Book setRoute={setRoute} addAppointment={addAppointment} initialService={selectedService} />;
  else if (route === 'manage') page = <Appointments setRoute={setRoute} appointments={appointments} setAppointments={setAppointments} />;
  else page = <Home setRoute={setRoute} onBookService={handleBookService} />;

  return (
    <div>
      <Nav route={route} setRoute={setRoute} />
      {page}
      <Footer setRoute={setRoute} />
      {tweakOpen && <TweaksPanel tweaks={tweaks} update={updateTweak} close={() => setTweakOpen(false)} />}
    </div>
  );
}
