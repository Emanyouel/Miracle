// Book Appointment page

const SERVICES = [
  { id: 'haircut', name: 'Signature Haircut', duration: 45, price: 65, desc: 'Consultation, wash, precision cut, style.' },
  { id: 'beard', name: 'Beard Trim & Shape', duration: 30, price: 45, desc: 'Line-up, shape, hot towel finish.' },
  { id: 'shave', name: 'Traditional Shave', duration: 30, price: 55, desc: 'Straight razor, two-pass, oil finish.' },
  { id: 'facial', name: 'Grooming Facial', duration: 60, price: 95, desc: 'Cleanse, steam, mask, moisturize.' },
  { id: 'color', name: 'Color Work', duration: 90, price: 140, desc: 'Grey blending or full color, consultation-led.' },
  { id: 'combo', name: 'The Full Hour', duration: 75, price: 110, desc: 'Haircut + beard + hot towel ritual.' },
];

const BARBERS = [
  { id: 'any', name: 'Any Available', spec: 'We\'ll match you', init: 'AA', tone: 'var(--sand)' },
  { id: 'marcus', name: 'Marcus', spec: 'Classic scissor work', init: 'M', tone: '#c9b89a' },
  { id: 'ola', name: 'Ola', spec: 'Texture & coils', init: 'O', tone: '#a68e6c' },
  { id: 'dev', name: 'Devon', spec: 'Fades & color', init: 'D', tone: '#2b3843' },
  { id: 'rhea', name: 'Rhea', spec: 'Editorial cuts', init: 'R', tone: '#b8a689' },
];

// Generate next 14 days
const makeDays = () => {
  const out = [];
  const today = new Date(2026, 3, 22); // April 22, 2026
  for (let i = 0; i < 14; i++) {
    const d = new Date(today); d.setDate(d.getDate() + i);
    out.push(d);
  }
  return out;
};
const DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const TIMES = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00'];
const UNAVAIL = new Set(['10:30','11:00','14:00','15:30','17:30']); // demo unavailability

function BookPage({ setRoute, addAppointment }) {
  const [service, setService] = React.useState('haircut');
  const [barber, setBarber] = React.useState('marcus');
  const days = React.useMemo(makeDays, []);
  const [day, setDay] = React.useState(days[2]);
  const [time, setTime] = React.useState('10:00');
  const [form, setForm] = React.useState({ name: '', phone: '', email: '', notes: '' });
  const [confirmed, setConfirmed] = React.useState(false);

  const svc = SERVICES.find(s => s.id === service);
  const brb = BARBERS.find(b => b.id === barber);
  const dayKey = `${MON[day.getMonth()]} ${day.getDate()}`;
  const canConfirm = form.name.trim().length > 1 && form.phone.trim().length >= 7;

  const handleConfirm = () => {
    if (!canConfirm) return;
    addAppointment({
      id: 'ap-' + Date.now(),
      service: svc.name, serviceId: svc.id,
      barber: brb.name, barberInit: brb.init, barberTone: brb.tone,
      date: day.toISOString(), day: dayKey, dow: DOW[day.getDay()],
      time, price: svc.price, duration: svc.duration,
      status: 'upcoming',
      name: form.name, phone: form.phone, email: form.email, notes: form.notes,
    });
    setConfirmed(true);
  };

  if (confirmed) {
    return <Confirmation svc={svc} brb={brb} dayKey={dayKey} dow={DOW[day.getDay()]} time={time} setRoute={setRoute} />;
  }

  return (
    <div className="fade-enter" style={{ padding: '60px 0 100px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Reservations</div>
          <h1 style={{ fontSize: 72, lineHeight: 1, letterSpacing: '-0.02em' }}>
            Book a <em style={{ fontStyle: 'italic' }}>chair.</em>
          </h1>
          <p style={{ color: 'var(--muted)', marginTop: 18, maxWidth: 520 }}>
            Under a minute. Pick a service, a barber, a time that suits you — we hold the rest.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40, alignItems: 'start' }}>
          {/* Left - steps */}
          <div style={{ display: 'grid', gap: 24 }}>
            {/* Service */}
            <Panel step="01" title="Choose a service" meta={`${svc.name} · ${svc.duration} min`}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {SERVICES.map(s => {
                  const active = s.id === service;
                  return (
                    <button key={s.id} onClick={() => setService(s.id)} style={{
                      textAlign: 'left', padding: 18, borderRadius: 12,
                      border: active ? '1.5px solid var(--ink)' : '1px solid var(--line)',
                      background: active ? 'var(--ink)' : 'var(--paper)',
                      color: active ? '#fff' : 'var(--ink)',
                      transition: 'all .15s ease', position: 'relative',
                    }}>
                      {active && (
                        <div style={{ position: 'absolute', top: 14, right: 14, color: 'var(--accent)' }}>
                          <Icon name="check" size={16} />
                        </div>
                      )}
                      <div style={{ fontFamily: 'var(--serif)', fontSize: 20, lineHeight: 1.2, marginBottom: 6 }}>{s.name}</div>
                      <div style={{ fontSize: 12, opacity: 0.7, lineHeight: 1.5, marginBottom: 14 }}>{s.desc}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.85 }}>
                        <span>{s.duration} min</span>
                        <span>${s.price}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Panel>

            {/* Barber */}
            <Panel step="02" title="Select your barber" meta={brb.name}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
                {BARBERS.map(b => {
                  const active = b.id === barber;
                  return (
                    <button key={b.id} onClick={() => setBarber(b.id)} style={{
                      padding: '16px 12px', borderRadius: 12,
                      border: active ? '1.5px solid var(--ink)' : '1px solid var(--line)',
                      background: 'var(--paper)', textAlign: 'center', position: 'relative',
                    }}>
                      <div style={{
                        width: 64, height: 64, borderRadius: '50%', margin: '0 auto 12px',
                        background: b.id === 'any' ? 'repeating-linear-gradient(135deg, var(--sand) 0 6px, var(--sand-2) 6px 7px)' : b.tone,
                        display: 'grid', placeItems: 'center',
                        color: b.tone === '#2b3843' || b.tone === '#a68e6c' ? '#fff' : 'var(--ink)',
                        fontFamily: 'var(--serif)', fontSize: 22,
                      }}>{b.init}</div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{b.name}</div>
                      <div className="mono" style={{ color: 'var(--muted)', marginTop: 4, fontSize: 9.5 }}>{b.spec}</div>
                      {active && (
                        <div style={{ position: 'absolute', top: 10, right: 10, width: 16, height: 16, background: 'var(--accent)', borderRadius: '50%', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
                          <Icon name="check" size={10}/>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </Panel>

            {/* Date + time */}
            <Panel step="03" title="Date & time" meta={`${DOW[day.getDay()]} · ${dayKey} · ${time}`}>
              <div style={{ marginBottom: 22 }}>
                <div className="mono" style={{ color: 'var(--muted)', marginBottom: 10 }}>Select a date</div>
                <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
                  {days.map((d, i) => {
                    const active = d.toDateString() === day.toDateString();
                    const isToday = i === 0;
                    return (
                      <button key={i} onClick={() => setDay(d)} style={{
                        minWidth: 64, padding: '12px 10px', borderRadius: 10,
                        border: active ? '1.5px solid var(--ink)' : '1px solid var(--line)',
                        background: active ? 'var(--ink)' : 'var(--paper)',
                        color: active ? '#fff' : 'var(--ink)',
                      }}>
                        <div className="mono" style={{ fontSize: 9.5, opacity: 0.7, marginBottom: 4 }}>{DOW[d.getDay()]}</div>
                        <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1 }}>{d.getDate()}</div>
                        <div className="mono" style={{ fontSize: 8.5, opacity: 0.7, marginTop: 4 }}>{isToday ? 'Today' : MON[d.getMonth()]}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <div className="mono" style={{ color: 'var(--muted)', marginBottom: 10 }}>Available times</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
                  {TIMES.map(t => {
                    const unavail = UNAVAIL.has(t);
                    const active = t === time;
                    return (
                      <button key={t} disabled={unavail} onClick={() => setTime(t)} style={{
                        padding: '10px 0', borderRadius: 999,
                        border: active ? '1.5px solid var(--ink)' : '1px solid var(--line)',
                        background: active ? 'var(--ink)' : 'var(--paper)',
                        color: active ? '#fff' : (unavail ? 'rgba(30,42,55,0.25)' : 'var(--ink)'),
                        fontSize: 12, fontFamily: 'var(--mono)', letterSpacing: '0.04em',
                        textDecoration: unavail ? 'line-through' : 'none',
                        cursor: unavail ? 'not-allowed' : 'pointer',
                      }}>{t}</button>
                    );
                  })}
                </div>
              </div>
            </Panel>

            {/* Info */}
            <Panel step="04" title="Your details" meta={form.name ? form.name : 'Required'}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <Input label="Full name" val={form.name} on={v => setForm({ ...form, name: v })} placeholder="James Marlowe" required />
                <Input label="Phone" val={form.phone} on={v => setForm({ ...form, phone: v })} placeholder="(718) 555 — 0144" required />
                <Input label="Email (optional)" val={form.email} on={v => setForm({ ...form, email: v })} placeholder="you@email.com" />
                <Input label="Visit notes (optional)" val={form.notes} on={v => setForm({ ...form, notes: v })} placeholder="Skin fade, leave length on top" />
              </div>
            </Panel>
          </div>

          {/* Right - summary sticky */}
          <div style={{ position: 'sticky', top: 100 }}>
            <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 14, overflow: 'hidden' }}>
              <div style={{ padding: 24, borderBottom: '1px solid var(--line)' }}>
                <div className="eyebrow" style={{ marginBottom: 8 }}>Your booking</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.1 }}>{svc.name}</div>
                <div className="mono" style={{ color: 'var(--muted)', marginTop: 6 }}>{svc.duration} min · ${svc.price}</div>
              </div>
              <div style={{ padding: 24, display: 'grid', gap: 14 }}>
                <Row label="Barber" val={brb.name} />
                <Row label="Date" val={`${DOW[day.getDay()]}, ${dayKey}`} />
                <Row label="Time" val={time} />
                <Row label="Duration" val={`${svc.duration} min`} />
              </div>
              <div style={{ padding: 24, borderTop: '1px dashed var(--line)', borderBottom: '1px solid var(--line)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div className="mono" style={{ color: 'var(--muted)' }}>Total</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 32 }}>${svc.price}</div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6 }}>Settled at the studio. Cancel free up to 4 hrs prior.</div>
              </div>
              <div style={{ padding: 24 }}>
                <button
                  onClick={handleConfirm}
                  disabled={!canConfirm}
                  className="btn btn-accent"
                  style={{
                    width: '100%', justifyContent: 'center', padding: '16px 22px',
                    opacity: canConfirm ? 1 : 0.45, cursor: canConfirm ? 'pointer' : 'not-allowed',
                    fontSize: 14, fontWeight: 600,
                  }}>
                  Confirm booking <Icon name="arrowRight" size={14}/>
                </button>
                {!canConfirm && (
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10, textAlign: 'center' }}>
                    Add name and phone to confirm.
                  </div>
                )}
              </div>
            </div>
            <div style={{ marginTop: 14, fontSize: 11, color: 'var(--muted)', padding: '0 8px', lineHeight: 1.7 }}>
              By booking you agree to our studio terms. We'll text a reminder 24 hours before.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Panel = ({ step, title, meta, children }) => (
  <section style={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 14, padding: 28 }}>
    <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 22, paddingBottom: 20, borderBottom: '1px solid var(--line)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
        <span className="mono" style={{ color: 'var(--muted)' }}>{step}</span>
        <h3 style={{ fontSize: 26, letterSpacing: '-0.01em' }}>{title}</h3>
      </div>
      <div className="mono" style={{ color: 'var(--muted)' }}>{meta}</div>
    </div>
    {children}
  </section>
);

const Row = ({ label, val }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
    <span className="mono" style={{ color: 'var(--muted)' }}>{label}</span>
    <span style={{ fontSize: 14 }}>{val}</span>
  </div>
);

const Input = ({ label, val, on, placeholder, required }) => (
  <label style={{ display: 'block' }}>
    <div className="mono" style={{ color: 'var(--muted)', marginBottom: 8 }}>
      {label} {required && <span style={{ color: 'var(--accent)' }}>•</span>}
    </div>
    <input
      value={val} onChange={e => on(e.target.value)} placeholder={placeholder}
      style={{
        width: '100%', padding: '14px 16px', borderRadius: 10,
        border: '1px solid var(--line)', background: '#fafafa',
        fontFamily: 'inherit', fontSize: 14, color: 'var(--ink)', outline: 'none',
      }}
      onFocus={e => e.target.style.borderColor = 'var(--ink)'}
      onBlur={e => e.target.style.borderColor = 'var(--line)'}
    />
  </label>
);

const Confirmation = ({ svc, brb, dayKey, dow, time, setRoute }) => (
  <div className="fade-enter" style={{ padding: '80px 0 120px' }}>
    <div className="container" style={{ maxWidth: 640 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#fff', border: '1px solid var(--line)', margin: '0 auto 28px', display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
          <Icon name="check" size={32}/>
        </div>
        <div className="eyebrow" style={{ marginBottom: 14 }}>Confirmed</div>
        <h1 style={{ fontSize: 64, lineHeight: 1, letterSpacing: '-0.02em', marginBottom: 18 }}>
          The chair is <em style={{ fontStyle: 'italic' }}>yours.</em>
        </h1>
        <p style={{ color: 'var(--muted)', maxWidth: 440, margin: '0 auto 36px' }}>
          A confirmation is on its way. You'll get a text reminder 24 hours before your visit.
        </p>
        <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 14, padding: 32, textAlign: 'left', marginBottom: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <div className="mono" style={{ color: 'var(--muted)', marginBottom: 6 }}>Service</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22 }}>{svc.name}</div>
            </div>
            <div>
              <div className="mono" style={{ color: 'var(--muted)', marginBottom: 6 }}>Barber</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22 }}>{brb.name}</div>
            </div>
            <div>
              <div className="mono" style={{ color: 'var(--muted)', marginBottom: 6 }}>When</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22 }}>{dow}, {dayKey} · {time}</div>
            </div>
            <div>
              <div className="mono" style={{ color: 'var(--muted)', marginBottom: 6 }}>Total</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22 }}>${svc.price}</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => setRoute('manage')}>View my appointments <Icon name="arrowRight" size={14}/></button>
          <button className="btn btn-ghost" onClick={() => setRoute('home')}>Back to home</button>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { BookPage });
