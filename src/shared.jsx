// Shared components: Nav, Footer, Logo, Placeholder, Icons

const Logo = ({ size = 14, dark = false }) => (
  <div style={{
    display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
    padding: '6px 12px', border: `1px solid ${dark ? 'rgba(255,255,255,0.4)' : 'var(--line)'}`,
    borderRadius: 2, color: dark ? '#fff' : 'var(--ink)',
  }}>
    <div style={{ fontFamily: 'var(--serif)', fontSize: size, letterSpacing: '0.3em', lineHeight: 1 }}>MIRACLE</div>
    <div style={{ fontFamily: 'var(--mono)', fontSize: 7, letterSpacing: '0.25em', marginTop: 3, opacity: 0.65 }}>EST · MMXXV</div>
  </div>
);

const Nav = ({ route, setRoute }) => {
  const items = ['Home','About','Services','Products','Gallery'];
  return (
    <div style={{
      position: 'sticky', top: 16, zIndex: 50, padding: '0 40px',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '14px 22px',
        background: 'rgba(30,42,55,0.92)', backdropFilter: 'blur(10px)',
        borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        color: '#fff',
      }}>
        <div onClick={() => setRoute('home')} style={{ cursor: 'pointer', background: '#fff', borderRadius: 3 }}>
          <Logo />
        </div>
        <div style={{ display: 'flex', gap: 34, fontSize: 13 }}>
          {items.map(i => (
            <a key={i} onClick={() => setRoute('home')} style={{
              cursor: 'pointer', opacity: i === 'Home' && route === 'home' ? 1 : 0.75,
              borderBottom: i === 'Home' && route === 'home' ? '1px solid var(--accent)' : 'none',
              paddingBottom: 2,
            }}>{i}</a>
          ))}
          <a onClick={() => setRoute('manage')} style={{ cursor: 'pointer', opacity: route === 'manage' ? 1 : 0.75, borderBottom: route === 'manage' ? '1px solid var(--accent)' : 'none', paddingBottom: 2 }}>My Visits</a>
        </div>
        <button className="btn btn-light" onClick={() => setRoute('book')} style={{ padding: '10px 20px' }}>Book</button>
      </div>
    </div>
  );
};

const Footer = ({ setRoute }) => (
  <footer style={{ background: 'var(--ink)', color: '#fff', padding: '80px 0 36px' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr', gap: 60, paddingBottom: 60 }}>
        <div>
          <Logo dark />
          <p style={{ marginTop: 22, fontSize: 13, color: 'rgba(255,255,255,0.65)', maxWidth: 280, lineHeight: 1.7 }}>
            A grooming studio for men who take their time. Crafted cuts, considered rituals, and products that carry the room home with you.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            {['IG','FB','TW','YT'].map(s => (
              <div key={s} style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)', display: 'grid', placeItems: 'center', fontSize: 10, letterSpacing: '0.08em' }}>{s}</div>
            ))}
          </div>
        </div>
        <div>
          <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.5)' }}>Studio</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 0', display: 'grid', gap: 12, fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>
            <li>About Miracle</li><li>Our Barbers</li><li>Journal</li><li>Careers</li>
          </ul>
        </div>
        <div>
          <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.5)' }}>Visit</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 0', display: 'grid', gap: 12, fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>
            <li>48 Warren St.</li><li>Brooklyn, NY 11201</li><li>Tue – Sat · 10 – 8</li><li>(718) 555 — 0144</li>
          </ul>
        </div>
        <div>
          <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.5)' }}>Newsletter</div>
          <p style={{ margin: '20px 0 14px', fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>
            Quiet dispatches on rituals, cuts, and new product drops.
          </p>
          <div style={{ display: 'flex', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 999, padding: 4 }}>
            <input placeholder="you@email.com" style={{ flex: 1, background: 'transparent', border: 0, outline: 0, color: '#fff', padding: '8px 14px', fontSize: 13, fontFamily: 'inherit' }} />
            <button className="btn btn-accent" style={{ padding: '8px 16px', fontSize: 12 }}>Join</button>
          </div>
        </div>
      </div>
      <div className="rule" style={{ background: 'rgba(255,255,255,0.1)' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 24, fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--mono)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        <span>© 2026 Miracle Grooming Co.</span>
        <span>Privacy · Terms · Accessibility</span>
      </div>
    </div>
  </footer>
);

const Placeholder = ({ label, tag, variant = '', style = {} }) => (
  <div className={`ph ${variant}`} style={style}>
    {tag && <div className="ph-tag">{tag}</div>}
    {label && <div className="ph-label">{label}</div>}
  </div>
);

// Tiny thin-line icons (12/13 style)
const Icon = ({ name, size = 22 }) => {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.12 8.12 20 20M20 4 8.12 15.88"/></>,
    star: <><path d="M12 3l2.6 5.8L21 9.6l-4.8 4.2L17.7 21 12 17.6 6.3 21l1.5-7.2L3 9.6l6.4-.8L12 3z"/></>,
    leaf: <><path d="M4 20s2-10 12-14c0 0 4 8-4 14-4 3-8 0-8 0z"/><path d="M6 18c3-4 6-6 10-8"/></>,
    calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/></>,
    sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></>,
    arrowRight: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check: <><path d="M5 12.5 10 17l9-10"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 5-6 8-6s7 2 8 6"/></>,
    chevLeft: <><path d="M15 6l-6 6 6 6"/></>,
    chevRight: <><path d="M9 6l6 6-6 6"/></>,
    chevDown: <><path d="M6 9l6 6 6-6"/></>,
    map: <><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    close: <><path d="M6 6l12 12M18 6 6 18"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
};

// Expose
Object.assign(window, { Logo, Nav, Footer, Placeholder, Icon });
