// Homepage — continuation: Hero recap + About + Features + Products + Editorial + Testimonials + CTA

const Hero = ({ setRoute }) => (
  <section style={{ padding: '30px 0 0' }}>
    <div className="container">
      <div style={{
        position: 'relative', borderRadius: 18, overflow: 'hidden', height: 560,
      }}>
        <Placeholder
          variant="dark"
          tag="Hero · Barbershop Interior"
          label="warm tungsten, brick wall, tall mirrors, barber mid-cut"
          style={{ position: 'absolute', inset: 0, borderRadius: 18 }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,28,36,0.2) 0%, rgba(20,28,36,0.55) 70%, rgba(20,28,36,0.75) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#fff', textAlign: 'center', padding: 40 }}>
          <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 18 }}>Est. 2025 · Brooklyn</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontStyle: 'italic', opacity: 0.9, marginBottom: 6 }}>Welcome to</div>
          <h1 style={{ fontSize: 'clamp(72px, 10vw, 148px)', lineHeight: 0.95, letterSpacing: '-0.02em', fontWeight: 300 }}>MIRACLE</h1>
          <p style={{ maxWidth: 520, marginTop: 22, fontSize: 14, color: 'rgba(255,255,255,0.78)', lineHeight: 1.7 }}>
            A quiet grooming studio on Warren Street. Considered cuts, warm towels, and the hour you owe yourself.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 30 }}>
            <button className="btn btn-accent" onClick={() => setRoute('book')}>Book an appointment <Icon name="arrowRight" size={14} /></button>
            <button className="btn" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)' }}>Explore the studio</button>
          </div>
        </div>

        {/* corner meta */}
        <div style={{ position: 'absolute', left: 24, bottom: 20, color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          N 40.6988° · W 73.9901°
        </div>
        <div style={{ position: 'absolute', right: 24, bottom: 20, color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          Ch. 01 — Arrival
        </div>
      </div>
    </div>
  </section>
);

const ServicesPreview = () => {
  const svcs = [
    { name: 'Haircut', meta: '45 min · from $65' },
    { name: 'Facial', meta: '60 min · from $95' },
    { name: 'Color Work', meta: '90 min · from $140' },
    { name: 'Shaves', meta: '30 min · from $55' },
    { name: 'Threading', meta: '15 min · from $25' },
  ];
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Our Menu</div>
          <h2 style={{ fontSize: 64, lineHeight: 1, letterSpacing: '-0.02em' }}>Grooming <em style={{ fontStyle: 'italic' }}>Experience</em></h2>
          <p style={{ maxWidth: 520, margin: '22px auto 0', color: 'var(--muted)' }}>
            A small, deliberate menu. Each service is paired with a hot towel, scalp massage, and an unhurried pace.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
          {svcs.map(s => (
            <div key={s.name} style={{
              background: 'var(--paper)', border: '1px solid var(--line)',
              borderRadius: 14, padding: '22px 20px', textAlign: 'center',
              transition: 'all .2s ease',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}
            >
              <div className="ph" style={{ height: 120, marginBottom: 16, borderRadius: 8 }}>
                <div className="ph-label" style={{ bottom: 8, fontSize: 9 }}>{s.name}</div>
              </div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22 }}>{s.name}</div>
              <div className="mono" style={{ color: 'var(--muted)', marginTop: 6 }}>{s.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryStrip = () => (
  <section style={{ padding: '0 0 80px' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[
          { label: 'cut in progress', variant: '' },
          { label: 'chair · amber light', variant: 'dark' },
          { label: 'barber · portrait', variant: 'warm' },
          { label: 'mirror · still life', variant: '' },
        ].map((g, i) => (
          <Placeholder key={i} variant={g.variant} label={g.label} tag={`0${i+1}`} style={{ height: 260 }} />
        ))}
      </div>
    </div>
  </section>
);

const About = () => (
  <section className="section" style={{ background: 'var(--paper)' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
        <Placeholder variant="warm" tag="About · Lifestyle" label="hands, straight razor, morning sun through blinds" style={{ height: 620, borderRadius: 10 }} />
        <div>
          <div className="eyebrow" style={{ marginBottom: 18 }}>01 — Our story</div>
          <h2 style={{ fontSize: 58, lineHeight: 1.02, letterSpacing: '-0.02em', marginBottom: 28 }}>
            A quiet room for<br/><em style={{ fontStyle: 'italic' }}>the ritual</em> of a good cut.
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75, marginBottom: 18, maxWidth: 460 }}>
            Miracle began with a simple idea — that grooming should feel less like an errand and more like an hour returned to yourself. We built a studio around that hour.
          </p>
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75, marginBottom: 38, maxWidth: 460 }}>
            Four chairs. Hot towels. Warm light. Barbers who remember your name and the way you part your hair.
          </p>

          <div style={{ display: 'flex', gap: 40, marginBottom: 38 }}>
            {[
              { k: '1,200+', v: 'Cuts a year' },
              { k: '4', v: 'Master barbers' },
              { k: '4.9', v: 'Guest rating' },
            ].map(s => (
              <div key={s.v}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 38, lineHeight: 1 }}>{s.k}</div>
                <div className="mono" style={{ color: 'var(--muted)', marginTop: 8 }}>{s.v}</div>
              </div>
            ))}
          </div>
          <button className="btn btn-ghost">Learn more <Icon name="arrowRight" size={14} /></button>
        </div>
      </div>
    </div>
  </section>
);

const Features = () => {
  const items = [
    { tag: '01', icon: 'sparkle', title: 'Premium experience', body: 'Hot towels, scalp work, and the kind of light that flatters everyone in the mirror.' },
    { tag: '02', icon: 'scissors', title: 'Skilled barbers', body: 'A small team, trained across classic and contemporary cuts — traditional technique, modern eye.' },
    { tag: '03', icon: 'leaf', title: 'Considered products', body: 'A tight shelf of what we actually use. Plant-forward, quietly effective, made to travel.' },
    { tag: '04', icon: 'calendar', title: 'Easy booking', body: 'Reserve in under a minute. Reschedule with a tap. We hold the chair; you bring the hour.' },
  ];
  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 60 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>02 — Why Miracle</div>
            <h2 style={{ fontSize: 56, lineHeight: 1, letterSpacing: '-0.02em', maxWidth: 600 }}>
              Four things we insist on,<br/><em style={{ fontStyle: 'italic' }}>every visit.</em>
            </h2>
          </div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            The house standard
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid var(--line)', borderRadius: 14, overflow: 'hidden' }}>
          {items.map((f, i) => (
            <div key={f.title} style={{
              padding: '36px 30px 36px', background: 'var(--paper)',
              borderRight: i < 3 ? '1px solid var(--line)' : 'none',
              minHeight: 280, position: 'relative',
            }}>
              <div className="mono" style={{ color: 'var(--muted)', marginBottom: 40 }}>{f.tag}</div>
              <div style={{ color: 'var(--ink)', marginBottom: 24 }}><Icon name={f.icon} size={26}/></div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 24, lineHeight: 1.15, marginBottom: 14 }}>{f.title}</div>
              <p style={{ color: 'var(--muted)', fontSize: 13.5, lineHeight: 1.7 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const prods = [
    { name: 'Daybreak Face Oil', desc: 'Plant-based, weightless, unscented.', price: '$48', tag: 'new' },
    { name: 'Matte Clay — N°03', desc: 'Natural hold, a whisper of shine.', price: '$32', tag: 'best' },
    { name: 'Warm Towel Balm', desc: 'Post-shave, cooling, long-lasting.', price: '$38' },
    { name: 'Beard Conditioner', desc: 'Cedar and cardamom, softening.', price: '$36' },
  ];
  return (
    <section className="section" style={{ background: 'var(--paper)' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 48 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>03 — The shelf</div>
            <h2 style={{ fontSize: 56, lineHeight: 1, letterSpacing: '-0.02em' }}>
              Your daily <em style={{ fontStyle: 'italic' }}>essentials.</em>
            </h2>
          </div>
          <button className="btn btn-ghost">View all products <Icon name="arrowRight" size={14}/></button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {prods.map((p, i) => (
            <div key={p.name} style={{ cursor: 'pointer' }}>
              <Placeholder
                variant={i % 2 === 0 ? '' : 'warm'}
                tag={p.tag}
                label={`bottle · ${p.name.toLowerCase()}`}
                style={{ height: 360, marginBottom: 18 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 20 }}>{p.name}</div>
                <div className="mono" style={{ color: 'var(--muted)' }}>{p.price}</div>
              </div>
              <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6 }}>{p.desc}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
                <span className="mono" style={{ color: 'var(--muted)' }}>50 ml · glass</span>
                <span style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Add <Icon name="plus" size={14}/>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Editorial = ({ setRoute }) => (
  <section style={{ padding: 0 }}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 640 }}>
      <Placeholder variant="warm" tag="Editorial · Moment" label="barber & guest, overhead pendant, soft focus background" style={{ borderRadius: 0 }} />
      <div style={{ background: 'var(--ink)', color: '#fff', padding: '90px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 22 }}>04 — The hour</div>
        <h2 style={{ fontSize: 64, lineHeight: 1.02, letterSpacing: '-0.02em', maxWidth: 520 }}>
          More than a haircut —<br/><em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>it's self care.</em>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.8, marginTop: 28, maxWidth: 460 }}>
          An hour at Miracle is a small, reliable return. Phones quiet down. Shoulders drop. We wrap a warm towel around your neck and, for a little while, nothing is urgent.
        </p>
        <div style={{ display: 'flex', gap: 14, marginTop: 38 }}>
          <button className="btn btn-accent" onClick={() => setRoute('book')}>Book the experience <Icon name="arrowRight" size={14}/></button>
          <button className="btn" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.25)' }}>Gift a visit</button>
        </div>
        <div style={{ marginTop: 60, display: 'flex', gap: 40, borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 28 }}>
          <div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 36, color: 'var(--accent)' }}>60</div>
            <div className="mono" style={{ color: 'rgba(255,255,255,0.55)', marginTop: 6 }}>Minutes</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 36 }}>1:1</div>
            <div className="mono" style={{ color: 'rgba(255,255,255,0.55)', marginTop: 6 }}>Your barber</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 36 }}>0</div>
            <div className="mono" style={{ color: 'rgba(255,255,255,0.55)', marginTop: 6 }}>Phones</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const quotes = [
    { q: "Quietest hour of my week. I leave feeling six months younger.", n: "Daniel R.", meta: "Guest since 2024" },
    { q: "Marcus cuts hair the way good tailors cut suits — patiently, and to you.", n: "Oluwaseun A.", meta: "Brooklyn" },
    { q: "The room does half the work. The other half is a very good cut.", n: "James K.", meta: "Guest since 2025" },
  ];
  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 52 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>05 — In their words</div>
            <h2 style={{ fontSize: 56, lineHeight: 1, letterSpacing: '-0.02em' }}>
              From the <em style={{ fontStyle: 'italic' }}>chair.</em>
            </h2>
          </div>
          <div className="mono" style={{ color: 'var(--muted)' }}>★ 4.9 / 5 · 312 reviews</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {quotes.map((t, i) => (
            <div key={i} style={{
              background: 'var(--paper)', border: '1px solid var(--line)',
              borderRadius: 14, padding: '36px 32px', minHeight: 280,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ display: 'flex', gap: 4, color: 'var(--accent)', marginBottom: 20 }}>
                  {Array.from({ length: 5 }).map((_, k) => <Icon key={k} name="star" size={14}/>)}
                </div>
                <p style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.35, fontStyle: 'italic' }}>"{t.q}"</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 28, paddingTop: 20, borderTop: '1px solid var(--line)' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--sand)', display: 'grid', placeItems: 'center', fontFamily: 'var(--serif)', fontSize: 16 }}>
                  {t.n.split(' ').map(x => x[0]).join('')}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{t.n}</div>
                  <div className="mono" style={{ color: 'var(--muted)', marginTop: 3 }}>{t.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingCTA = ({ setRoute }) => (
  <section style={{ padding: '100px 40px' }}>
    <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', borderRadius: 18, overflow: 'hidden', minHeight: 460 }}>
      <Placeholder variant="dark" tag="CTA · Chair, amber glow" label="empty chair waiting — low key, cinematic" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(20,28,36,0.9) 0%, rgba(20,28,36,0.55) 60%, rgba(20,28,36,0.2) 100%)' }} />
      <div style={{ position: 'relative', padding: '90px 70px', color: '#fff', maxWidth: 620 }}>
        <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 20 }}>Ready when you are</div>
        <h2 style={{ fontSize: 'clamp(48px, 6vw, 84px)', lineHeight: 1, letterSpacing: '-0.02em', marginBottom: 22 }}>
          Ready for your<br/><em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>next look?</em>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, lineHeight: 1.75, marginBottom: 36, maxWidth: 440 }}>
          Reserve a chair in under a minute. We'll hold it, warm the towel, and have your coffee ready.
        </p>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-accent" onClick={() => setRoute('book')} style={{ padding: '18px 30px', fontSize: 14 }}>
            Book now <Icon name="arrowRight" size={14}/>
          </button>
          <button className="btn" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '18px 30px' }}>
            Call (718) 555-0144
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Home = ({ setRoute }) => (
  <div className="fade-enter">
    <Hero setRoute={setRoute} />
    <ServicesPreview />
    <GalleryStrip />
    <About />
    <Features />
    <Products />
    <Editorial setRoute={setRoute} />
    <Testimonials />
    <BookingCTA setRoute={setRoute} />
  </div>
);

Object.assign(window, { Home });
