// Manage Appointments

const DEFAULT_APPTS = [
  {
    id: 'ap-1', service: 'Signature Haircut', serviceId: 'haircut',
    barber: 'Marcus', barberInit: 'M', barberTone: '#c9b89a',
    day: 'Apr 26', dow: 'Sun', time: '14:00',
    price: 65, duration: 45, status: 'upcoming',
    notes: 'Skin fade, leave length on top',
  },
  {
    id: 'ap-2', service: 'The Full Hour', serviceId: 'combo',
    barber: 'Rhea', barberInit: 'R', barberTone: '#b8a689',
    day: 'May 09', dow: 'Sat', time: '11:30',
    price: 110, duration: 75, status: 'upcoming',
    notes: '',
  },
  {
    id: 'ap-3', service: 'Beard Trim & Shape', serviceId: 'beard',
    barber: 'Devon', barberInit: 'D', barberTone: '#2b3843',
    day: 'Mar 14', dow: 'Sat', time: '16:30',
    price: 45, duration: 30, status: 'completed',
    notes: '',
  },
  {
    id: 'ap-4', service: 'Grooming Facial', serviceId: 'facial',
    barber: 'Ola', barberInit: 'O', barberTone: '#a68e6c',
    day: 'Feb 02', dow: 'Mon', time: '18:00',
    price: 95, duration: 60, status: 'completed',
    notes: '',
  },
  {
    id: 'ap-5', service: 'Color Work', serviceId: 'color',
    barber: 'Devon', barberInit: 'D', barberTone: '#2b3843',
    day: 'Jan 17', dow: 'Sat', time: '10:00',
    price: 140, duration: 90, status: 'cancelled',
    notes: '',
  },
];

function AppointmentsPage({ setRoute, appointments, setAppointments }) {
  const [tab, setTab] = React.useState('upcoming');
  const [rescheduleId, setRescheduleId] = React.useState(null);

  const filtered = appointments.filter(a => {
    if (tab === 'upcoming') return a.status === 'upcoming';
    return a.status !== 'upcoming';
  });

  const cancel = (id) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status: 'cancelled' } : a));
  };

  const reschedule = (id, newTime) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, time: newTime } : a));
    setRescheduleId(null);
  };

  const upcomingCount = appointments.filter(a => a.status === 'upcoming').length;
  const pastCount = appointments.filter(a => a.status !== 'upcoming').length;

  return (
    <div className="fade-enter" style={{ padding: '60px 0 100px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 40 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Your chair history</div>
            <h1 style={{ fontSize: 72, lineHeight: 1, letterSpacing: '-0.02em' }}>
              My <em style={{ fontStyle: 'italic' }}>appointments.</em>
            </h1>
          </div>
          <button className="btn btn-primary" onClick={() => setRoute('book')}>
            <Icon name="plus" size={14}/> New booking
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--line)', marginBottom: 30 }}>
          {[
            { id: 'upcoming', label: 'Upcoming', count: upcomingCount },
            { id: 'past', label: 'Past & cancelled', count: pastCount },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '14px 20px', background: 'transparent', border: 0,
              borderBottom: tab === t.id ? '2px solid var(--ink)' : '2px solid transparent',
              marginBottom: -1, fontSize: 13, fontWeight: 500,
              color: tab === t.id ? 'var(--ink)' : 'var(--muted)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              {t.label}
              <span style={{
                fontFamily: 'var(--mono)', fontSize: 10, padding: '2px 7px',
                background: tab === t.id ? 'var(--ink)' : 'rgba(30,42,55,0.08)',
                color: tab === t.id ? '#fff' : 'var(--muted)',
                borderRadius: 999,
              }}>{t.count}</span>
            </button>
          ))}
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <EmptyState tab={tab} setRoute={setRoute} />
        ) : (
          <div style={{ display: 'grid', gap: 14 }}>
            {filtered.map(a => (
              <AppointmentCard
                key={a.id} appt={a}
                isReschedule={rescheduleId === a.id}
                onReschedule={() => setRescheduleId(a.id === rescheduleId ? null : a.id)}
                onConfirmReschedule={(t) => reschedule(a.id, t)}
                onCancel={() => cancel(a.id)}
              />
            ))}
          </div>
        )}

        {/* Quick stats */}
        {appointments.filter(a => a.status === 'completed').length > 0 && tab === 'past' && (
          <div style={{ marginTop: 60, padding: 40, background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 14 }}>
            <div className="eyebrow" style={{ marginBottom: 18 }}>The year so far</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40 }}>
              {[
                { k: appointments.filter(a => a.status === 'completed').length, v: 'Visits' },
                { k: appointments.filter(a => a.status === 'completed').reduce((s, a) => s + a.duration, 0) + ' min', v: 'Time in the chair' },
                { k: '$' + appointments.filter(a => a.status === 'completed').reduce((s, a) => s + a.price, 0), v: 'Invested in you' },
                { k: 'Marcus', v: 'Most-booked barber' },
              ].map((s, i) => (
                <div key={i}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 42, lineHeight: 1 }}>{s.k}</div>
                  <div className="mono" style={{ color: 'var(--muted)', marginTop: 10 }}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AppointmentCard({ appt, isReschedule, onReschedule, onConfirmReschedule, onCancel }) {
  const statusColors = {
    upcoming: { bg: 'rgba(30,42,55,0.06)', fg: 'var(--ink)', dot: 'var(--ink)' },
    completed: { bg: 'rgba(30,42,55,0.08)', fg: 'var(--ink)', dot: 'var(--ink)' },
    cancelled: { bg: 'rgba(200,80,80,0.1)', fg: '#9b3a3a', dot: '#c85050' },
  };
  const s = statusColors[appt.status];
  const cancelled = appt.status === 'cancelled';

  return (
    <div style={{
      background: 'var(--paper)', border: '1px solid var(--line)',
      borderRadius: 14, padding: 24,
      opacity: cancelled ? 0.6 : 1,
      transition: 'all .2s ease',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1.5fr 1fr 1fr auto', gap: 24, alignItems: 'center' }}>
        {/* Date block */}
        <div style={{ textAlign: 'center', padding: '12px 0', background: 'var(--bg)', borderRadius: 10 }}>
          <div className="mono" style={{ fontSize: 9.5, color: 'var(--muted)', marginBottom: 4 }}>{appt.dow}</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 26, lineHeight: 1 }}>{appt.day.split(' ')[1]}</div>
          <div className="mono" style={{ fontSize: 9, color: 'var(--muted)', marginTop: 4 }}>{appt.day.split(' ')[0]}</div>
        </div>

        {/* Service + time */}
        <div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 24, lineHeight: 1.2, textDecoration: cancelled ? 'line-through' : 'none' }}>{appt.service}</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 8, color: 'var(--muted)', fontSize: 13 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="clock" size={13}/> {appt.time} · {appt.duration} min</span>
          </div>
        </div>

        {/* Barber */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%', background: appt.barberTone,
            display: 'grid', placeItems: 'center',
            color: appt.barberTone === '#2b3843' || appt.barberTone === '#a68e6c' ? '#fff' : 'var(--ink)',
            fontFamily: 'var(--serif)', fontSize: 16,
          }}>{appt.barberInit}</div>
          <div>
            <div className="mono" style={{ color: 'var(--muted)', fontSize: 10 }}>With</div>
            <div style={{ fontSize: 14, marginTop: 2 }}>{appt.barber}</div>
          </div>
        </div>

        {/* Status + price */}
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 12px', borderRadius: 999,
            background: s.bg, color: s.fg,
            fontSize: 12, fontWeight: 500, letterSpacing: '0.02em',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot }} />
            {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
          </div>
          <div className="mono" style={{ color: 'var(--muted)', marginTop: 8 }}>${appt.price}</div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8 }}>
          {appt.status === 'upcoming' ? (
            <>
              <button className="btn btn-ghost" onClick={onReschedule} style={{ padding: '10px 16px', fontSize: 12 }}>
                {isReschedule ? 'Close' : 'Reschedule'}
              </button>
              <button onClick={onCancel} style={{
                padding: '10px 16px', borderRadius: 999, fontSize: 12,
                background: 'transparent', border: '1px solid var(--line)',
                color: '#9b3a3a', cursor: 'pointer',
              }}>Cancel</button>
            </>
          ) : (
            <button className="btn btn-ghost" style={{ padding: '10px 16px', fontSize: 12 }}>
              Book again <Icon name="arrowRight" size={12}/>
            </button>
          )}
        </div>
      </div>

      {appt.notes && (
        <div style={{ marginTop: 18, paddingTop: 18, borderTop: '1px dashed var(--line)', fontSize: 13, color: 'var(--muted)', display: 'flex', gap: 10, alignItems: 'start' }}>
          <span className="mono" style={{ flexShrink: 0 }}>Notes —</span>
          <span style={{ fontStyle: 'italic', fontFamily: 'var(--serif)', fontSize: 15 }}>"{appt.notes}"</span>
        </div>
      )}

      {isReschedule && (
        <div style={{ marginTop: 22, paddingTop: 22, borderTop: '1px solid var(--line)' }}>
          <div className="mono" style={{ color: 'var(--muted)', marginBottom: 12 }}>Pick a new time on {appt.day}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 6 }}>
            {['09:30','10:00','11:00','12:00','13:30','15:00','16:00','17:00','18:00','18:30'].map(t => (
              <button key={t} onClick={() => onConfirmReschedule(t)} style={{
                padding: '8px 0', borderRadius: 999, border: '1px solid var(--line)',
                background: t === appt.time ? 'var(--ink)' : 'var(--paper)',
                color: t === appt.time ? '#fff' : 'var(--ink)',
                fontFamily: 'var(--mono)', fontSize: 11,
              }}>{t}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function EmptyState({ tab, setRoute }) {
  return (
    <div style={{
      padding: '90px 40px', textAlign: 'center',
      background: 'var(--paper)', border: '1px dashed var(--line)', borderRadius: 14,
    }}>
      <div style={{
        width: 72, height: 72, borderRadius: '50%',
        background: 'var(--bg)', margin: '0 auto 24px',
        display: 'grid', placeItems: 'center', color: 'var(--muted)',
      }}><Icon name="calendar" size={28}/></div>
      <h3 style={{ fontSize: 32, letterSpacing: '-0.01em', marginBottom: 10 }}>
        {tab === 'upcoming' ? 'No chairs held — yet.' : 'No past visits here.'}
      </h3>
      <p style={{ color: 'var(--muted)', maxWidth: 380, margin: '0 auto 30px' }}>
        {tab === 'upcoming'
          ? 'Your next hour is waiting. Pick a service, a time, and we\'ll take it from there.'
          : 'Your first Miracle hour is just around the corner.'}
      </p>
      <button className="btn btn-accent" onClick={() => setRoute('book')} style={{ padding: '14px 26px' }}>
        Book now <Icon name="arrowRight" size={14}/>
      </button>
    </div>
  );
}

Object.assign(window, { AppointmentsPage, DEFAULT_APPTS });
