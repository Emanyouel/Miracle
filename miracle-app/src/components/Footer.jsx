import Logo from './Logo';

export default function Footer({ setRoute }) {
  return (
    <footer style={{ background: 'var(--ink)', color: '#fff', padding: '80px 0 36px' }}>
      <div className="container">
        <div className="grid-footer-cols">
          <div>
            <Logo dark />
            <p style={{ marginTop: 22, fontSize: 13, color: 'rgba(255,255,255,0.65)', maxWidth: 280, lineHeight: 1.7 }}>
              A grooming studio for men who take their time. Crafted cuts, considered rituals, and products that carry the room home with you.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
              {['IG', 'FB', 'TW', 'YT'].map(s => (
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
        <div className="footer-bottom">
          <span>© 2026 Miracle Grooming Co.</span>
          <span>Privacy · Terms · Accessibility</span>
        </div>
      </div>
    </footer>
  );
}
