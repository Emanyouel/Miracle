import Placeholder from "../components/Placeholder";
import Icon from "../components/Icon";

import React, { useEffect, useRef } from "react";

// Reusable fade/slide-up animation wrapper with Intersection Observer
function AnimatedFadeUp({
  children,
  delay = 0,
  as = "div",
  className = "",
  triggerOnScroll = true,
  ...props
}) {
  const Comp = as;
  const ref = useRef(null);
  const [visible, setVisible] = React.useState(!triggerOnScroll);

  useEffect(() => {
    if (!triggerOnScroll) return;
    const node = ref.current;
    if (!node) return;
    let observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [triggerOnScroll]);

  return (
    <Comp
      ref={ref}
      className={
        `${className ? className + " " : ""}` +
        `fade-up${delay ? ` delay-${delay}` : ""}` +
        (visible ? "" : " not-visible")
      }
      {...props}
    >
      {children}
    </Comp>
  );
}

function Hero({ setRoute }) {
  const bgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrolled = window.scrollY;
        bgRef.current.style.transform = `translateY(${scrolled * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section style={{ padding: "30px 0 0" }}>
      <div className="container">
        <div
          style={{
            position: "relative",
            height: 540,
            borderRadius: 18,
            overflow: "hidden",
          }}
        >
          {/* Parallax background */}
          <div
            ref={bgRef}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              backgroundImage:
                'url("https://images.pexels.com/photos/7518736/pexels-photo-7518736.jpeg")',
              backgroundPosition: "center",
              backgroundSize: "cover",
              willChange: "transform",
              backgroundAttachment: "fixed",
            }}
          />
          {/* Overlay for darkening and gradient */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              background:
                "linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.55) 70%, rgba(20,28,36,0.75) 100%)",
            }}
          />
          {/* Content */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              color: "#fff",
              textAlign: "center",
              padding: 40,
            }}
          >
            <AnimatedFadeUp
              as="div"
              className="eyebrow"
              delay={1}
              style={{ color: "rgba(255,255,255,0.7)", marginBottom: 18 }}
              triggerOnScroll={false}
            >
              Est. 2025 · Brooklyn
            </AnimatedFadeUp>
            <AnimatedFadeUp
              as="div"
              delay={2}
              style={{
                fontFamily: "var(--serif)",
                fontSize: 20,
                fontStyle: "italic",
                opacity: 0.9,
                marginBottom: 6,
              }}
              triggerOnScroll={false}
            >
              Welcome to
            </AnimatedFadeUp>
            <AnimatedFadeUp
              as="h1"
              delay={3}
              style={{
                fontSize: "clamp(72px, 10vw, 148px)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                fontWeight: 300,
              }}
              triggerOnScroll={false}
            >
              MIRACLE
            </AnimatedFadeUp>
            <AnimatedFadeUp
              as="p"
              delay={4}
              style={{
                maxWidth: 520,
                marginTop: 22,
                fontSize: 14,
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.7,
              }}
              triggerOnScroll={false}
            >
              A quiet grooming studio on Warren Street. Considered cuts, warm
              towels, and the hour you owe yourself.
            </AnimatedFadeUp>
            <div style={{ display: "flex", gap: 12, marginTop: 30, flexWrap: "wrap", justifyContent: "center" }}>
              <AnimatedFadeUp
                as="button"
                delay={5}
                className="btn btn-accent"
                onClick={() => setRoute("book")}
                triggerOnScroll={false}
              >
                Book an appointment <Icon name="arrowRight" size={14} />
              </AnimatedFadeUp>
              <AnimatedFadeUp
                as="button"
                delay={5}
                className="btn"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
                triggerOnScroll={false}
              >
                Explore the studio
              </AnimatedFadeUp>
            </div>
          </div>
          {/* Bottom left and right labels */}
          <div
            style={{
              position: "absolute",
              left: 24,
              bottom: 20,
              zIndex: 3,
              color: "rgba(255,255,255,0.6)",
              fontFamily: "var(--mono)",
              fontSize: 10,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            N 40.6988° · W 73.9901°
          </div>
          <div
            style={{
              position: "absolute",
              right: 24,
              bottom: 20,
              zIndex: 3,
              color: "rgba(255,255,255,0.6)",
              fontFamily: "var(--mono)",
              fontSize: 10,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Ch. 01 — Arrival
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview({ onBookService }) {
  const svcs = [
    {
      id: "haircut",
      name: "Haircut",
      meta: "45 min · from R65",
      img: new URL("../assets/haircut.jpg", import.meta.url).href,
    },
    {
      id: "facial",
      name: "Facial",
      meta: "60 min · from R95",
      img: new URL("../assets/Facial.jpg", import.meta.url).href,
    },
    {
      id: "color",
      name: "Color Work",
      meta: "90 min · from R140",
      img: new URL("../assets/color.jpg", import.meta.url).href,
    },
    {
      id: "shave",
      name: "Shaves",
      meta: "30 min · from R55",
      img: new URL("../assets/Shave.jpg", import.meta.url).href,
    },
    {
      id: "threading",
      name: "Threading",
      meta: "15 min · from R25",
      img: new URL("../assets/Thread.jpg", import.meta.url).href,
    },
  ];
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <AnimatedFadeUp
            as="div"
            className="eyebrow"
            delay={1}
            style={{ marginBottom: 14 }}
            triggerOnScroll={true}
          >
            Our Menu
          </AnimatedFadeUp>
          <AnimatedFadeUp
            as="h2"
            delay={2}
            style={{ fontSize: "clamp(36px, 7vw, 64px)", lineHeight: 1, letterSpacing: "-0.02em" }}
            triggerOnScroll={true}
          >
            Grooming <em style={{ fontStyle: "italic" }}>Experience</em>
          </AnimatedFadeUp>
          <AnimatedFadeUp
            as="p"
            delay={3}
            style={{
              maxWidth: 520,
              margin: "22px auto 0",
              color: "var(--muted)",
            }}
            triggerOnScroll={true}
          >
            A small, deliberate menu. Each service is paired with a hot towel,
            scalp massage, and an unhurried pace.
          </AnimatedFadeUp>
        </div>
        <div className="grid-services">
          {svcs.map((s, i) => (
            <div
              key={s.name}
              style={{
                background: "#ece4e4",
                border: "1px solid var(--line)",
                borderRadius: 16,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "transform .25s ease, box-shadow .25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 14px 36px rgba(30,42,55,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img
                  src={s.img}
                  alt={s.name}
                  style={{
                    width: "100%",
                    height: 160,
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 12,
                    fontFamily: "var(--mono)",
                    fontSize: 10,
                    letterSpacing: "0.1em",
                    color: "rgba(255,255,255,0.9)",
                    background: "rgba(0,0,0,0.28)",
                    backdropFilter: "blur(4px)",
                    padding: "3px 8px",
                    borderRadius: 4,
                  }}
                >
                  0{i + 1}
                </div>
              </div>

              {/* Body */}
              <div
                style={{
                  padding: "18px 18px 20px",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 22,
                    lineHeight: 1.2,
                    marginBottom: 6,
                  }}
                >
                  {s.name}
                </div>
                <div
                  className="mono"
                  style={{ color: "var(--muted)", marginBottom: 16 }}
                >
                  {s.meta}
                </div>

                {/* Book button pinned to bottom */}
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: 14,
                    borderTop: "1px solid var(--line)",
                  }}
                >
                  <button
                    className="btn btn-primary"
                    onClick={() => onBookService && onBookService(s.id)}
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      padding: "10px 16px",
                      fontSize: 12,
                      borderRadius: 10,
                    }}
                  >
                    Book <Icon name="arrowRight" size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryStrip() {
  return (
    <section style={{ padding: "0 0 80px" }}>
      <div className="container">
        <div className="grid-gallery">
          {[
            {
              src: new URL("../assets/Cut in progress.jpg", import.meta.url)
                .href,
              word: "Quality",
            },
            {
              src: new URL("../assets/chair.jpg", import.meta.url).href,
              word: "Haircut",
            },
            {
              src: new URL("../assets/barber.jpg", import.meta.url).href,
              word: "Every",
            },
            {
              src: new URL("../assets/mirror.jpg", import.meta.url).href,
              word: "Time",
            },
          ].map((g, i) => (
            <div key={i} className="gallery-item">
              <img src={g.src} alt={g.word} />
              <div className="gallery-overlay" />
              <span className="gallery-word">{g.word}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" style={{ background: "#4D4D4D" }}>
      <div className="container">
        <div className="grid-about">
          <Placeholder
            variant="warm"
            tag="About · Lifestyle"
            label="hands, straight razor, morning sun through blinds"
            style={{
              height: 620,
              borderRadius: 10,
              backgroundImage: `url(${new URL("../assets/OurStory2.jpg", import.meta.url).href})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          />
          <div>
            <AnimatedFadeUp
              as="div"
              className="eyebrow"
              delay={1}
              style={{ marginBottom: 18, color: "#ffffffef" }}
              triggerOnScroll={true}
            >
              01 — Our story
            </AnimatedFadeUp>
            <AnimatedFadeUp
              as="h2"
              delay={2}
              style={{
                fontSize: "clamp(32px, 7vw, 58px)",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                marginBottom: 28,
                color: "#fff",
              }}
              triggerOnScroll={true}
            >
              A quiet room for
              <br />
              <em style={{ fontStyle: "italic" }}>the ritual</em> of a good cut.
            </AnimatedFadeUp>
            <p
              style={{
                color: "#fff",
                fontSize: 16,
                lineHeight: 1.75,
                marginBottom: 18,
                maxWidth: 460,
              }}
            >
              Miracle began with a simple idea — that grooming should feel less
              like an errand and more like an hour returned to yourself. We
              built a studio around that hour.
            </p>
            <p
              style={{
                color: "#fff",
                fontSize: 16,
                lineHeight: 1.75,
                marginBottom: 38,
                maxWidth: 460,
              }}
            >
              Four chairs. Hot towels. Warm light. Barbers who remember your
              name and the way you part your hair.
            </p>
            <div className="about-stats" style={{ marginBottom: 38 }}>
              {[
                { k: "1,200+", v: "Cuts a year" },
                { k: "4", v: "Master barbers" },
                { k: "4.9", v: "Guest rating" },
              ].map((s) => (
                <div key={s.v}>
                  <div
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 38,
                      lineHeight: 1,
                    }}
                  >
                    {s.k}
                  </div>
                  <div className="mono" style={{ color: "#fff", marginTop: 8 }}>
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
            <button
              className="btn btn-ghost"
              style={{ color: "#ffff", borderColor: "rgb(255, 255, 255)" }}
            >
              Learn more <Icon name="arrowRight" size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Products() {
  const prods = [
    {
      name: "Daybreak Face Oil",
      desc: "Plant-based, weightless, unscented.",
      price: "R48",
      tag: "new",
      img: new URL("../assets/product1.jpg", import.meta.url).href,
    },
    {
      name: "Matte Clay — N°03",
      desc: "Natural hold, a whisper of shine.",
      price: "R32",
      tag: "best",
      img: new URL("../assets/product2.jpg", import.meta.url).href,
    },
    {
      name: "Warm Towel Balm",
      desc: "Post-shave, cooling, long-lasting.",
      price: "R38",
      img: new URL("../assets/product3.jpg", import.meta.url).href,
    },
    {
      name: "Beard Conditioner",
      desc: "Cedar and cardamom, softening.",
      price: "R36",
      img: new URL("../assets/product 4.jpg", import.meta.url).href,
    },
  ];
  return (
    <section className="section" style={{ background: "var(--paper)" }}>
      <div className="container">
        <div className="section-header-split" style={{ marginBottom: 48 }}>
          <div>
            <AnimatedFadeUp
              as="div"
              className="eyebrow"
              delay={1}
              style={{ marginBottom: 14 }}
              triggerOnScroll={true}
            >
              03 — The shelf
            </AnimatedFadeUp>
            <AnimatedFadeUp
              as="h2"
              delay={2}
              style={{ fontSize: "clamp(32px, 7vw, 56px)", lineHeight: 1, letterSpacing: "-0.02em" }}
              triggerOnScroll={true}
            >
              Your daily <em style={{ fontStyle: "italic" }}>essentials.</em>
            </AnimatedFadeUp>
          </div>
          <button className="btn btn-ghost">
            View all products <Icon name="arrowRight" size={14} />
          </button>
        </div>
        <div className="grid-products">
          {prods.map((p) => (
            <div key={p.name} style={{ cursor: "pointer" }}>
              <img
                src={p.img}
                alt={p.name}
                style={{
                  width: "100%",
                  height: 360,
                  objectFit: "cover",
                  borderRadius: 6,
                  marginBottom: 18,
                  display: "block",
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <div style={{ fontFamily: "var(--serif)", fontSize: 20 }}>
                  {p.name}
                </div>
                <div className="mono" style={{ color: "var(--muted)" }}>
                  {p.price}
                </div>
              </div>
              <div
                style={{ color: "var(--muted)", fontSize: 13, marginTop: 6 }}
              >
                {p.desc}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 16,
                  paddingTop: 16,
                  borderTop: "1px solid var(--line)",
                }}
              >
                <span className="mono" style={{ color: "var(--muted)" }}>
                  50 ml · glass
                </span>
                <span
                  style={{
                    fontSize: 12,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  Add <Icon name="plus" size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Editorial({ setRoute }) {
  return (
    <section style={{ padding: 0 }}>
      <div className="grid-editorial">
        <img
          src={new URL("../assets/mirror.jpg", import.meta.url).href}
          alt="Editorial · Moment"
          className="editorial-img"
        />
        <div className="editorial-text">
          <AnimatedFadeUp
            as="div"
            className="eyebrow"
            delay={1}
            style={{ color: "rgba(255,255,255,0.55)", marginBottom: 22 }}
            triggerOnScroll={true}
          >
            04 — The hour
          </AnimatedFadeUp>
          <AnimatedFadeUp
            as="h2"
            delay={2}
            style={{
              fontSize: "clamp(36px, 7vw, 64px)",
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              maxWidth: 520,
            }}
            triggerOnScroll={true}
          >
            More than a haircut —<br />
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
              it's self care.
            </em>
          </AnimatedFadeUp>
          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: 16,
              lineHeight: 1.8,
              marginTop: 28,
              maxWidth: 460,
            }}
          >
            An hour at Miracle is a small, reliable return. Phones quiet down.
            Shoulders drop. We wrap a warm towel around your neck and, for a
            little while, nothing is urgent.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 38 }}>
            <button className="btn btn-accent" onClick={() => setRoute("book")}>
              Book the experience <Icon name="arrowRight" size={14} />
            </button>
            <button
              className="btn"
              style={{
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.25)",
              }}
            >
              Gift a visit
            </button>
          </div>
          <div
            style={{
              marginTop: 60,
              display: "flex",
              gap: 40,
              borderTop: "1px solid rgba(255,255,255,0.12)",
              paddingTop: 28,
            }}
          >
            {[
              { k: "60", v: "Minutes" },
              { k: "1:1", v: "Your barber" },
              { k: "0", v: "Phones" },
            ].map((s) => (
              <div key={s.v}>
                <div
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 36,
                    color: s.v === "Minutes" ? "var(--accent)" : undefined,
                  }}
                >
                  {s.k}
                </div>
                <div
                  className="mono"
                  style={{ color: "rgba(255,255,255,0.55)", marginTop: 6 }}
                >
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      q: "Quietest hour of my week. I leave feeling six months younger.",
      n: "Daniel R.",
      meta: "Guest since 2024",
    },
    {
      q: "Marcus cuts hair the way good tailors cut suits — patiently, and to you.",
      n: "Oluwaseun A.",
      meta: "Brooklyn",
    },
    {
      q: "The room does half the work. The other half is a very good cut.",
      n: "James K.",
      meta: "Guest since 2025",
    },
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="section-header-split" style={{ marginBottom: 52 }}>
          <div>
            <AnimatedFadeUp
              as="div"
              className="eyebrow"
              delay={1}
              style={{ marginBottom: 14 }}
              triggerOnScroll={true}
            >
              05 — In their words
            </AnimatedFadeUp>
            <AnimatedFadeUp
              as="h2"
              delay={2}
              style={{ fontSize: "clamp(32px, 7vw, 56px)", lineHeight: 1, letterSpacing: "-0.02em" }}
              triggerOnScroll={true}
            >
              From the <em style={{ fontStyle: "italic" }}>chair.</em>
            </AnimatedFadeUp>
          </div>
          <div className="mono" style={{ color: "var(--muted)" }}>
            ★ 4.9 / 5 · 312 reviews
          </div>
        </div>
        <div className="grid-testimonials">
          {quotes.map((t, i) => (
            <div
              key={i}
              style={{
                background: "var(--paper)",
                border: "1px solid var(--line)",
                borderRadius: 14,
                padding: "36px 32px",
                minHeight: 280,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    gap: 4,
                    color: "var(--accent)",
                    marginBottom: 20,
                  }}
                >
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Icon key={k} name="star" size={14} />
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 22,
                    lineHeight: 1.35,
                    fontStyle: "italic",
                  }}
                >
                  "{t.q}"
                </p>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginTop: 28,
                  paddingTop: 20,
                  borderTop: "1px solid var(--line)",
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "var(--sand)",
                    display: "grid",
                    placeItems: "center",
                    fontFamily: "var(--serif)",
                    fontSize: 16,
                  }}
                >
                  {t.n
                    .split(" ")
                    .map((x) => x[0])
                    .join("")}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{t.n}</div>
                  <div
                    className="mono"
                    style={{ color: "var(--muted)", marginTop: 3 }}
                  >
                    {t.meta}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingCTA({ setRoute }) {
  return (
    <section style={{ padding: "100px 20px" }}>
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          position: "relative",
          borderRadius: 18,
          overflow: "hidden",
          minHeight: 460,
        }}
      >
        <img
          variant="dark"
          tag="CTA · Chair, amber glow"
          label="empty chair waiting — low key, cinematic"
          src={new URL("../assets/CTA.jpg", import.meta.url).href}
          alt="Book your visit · Call to action"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            inset: 0,
            backgroundAttachment: "fixed",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(20,28,36,0.9) 0%, rgba(20,28,36,0.55) 60%, rgba(20,28,36,0.2) 100%)",
          }}
        />
        <div className="cta-content">
          <AnimatedFadeUp
            as="div"
            className="eyebrow"
            delay={1}
            style={{ color: "rgba(255,255,255,0.55)", marginBottom: 20 }}
            triggerOnScroll={true}
          >
            Ready when you are
          </AnimatedFadeUp>
          <AnimatedFadeUp
            as="h2"
            delay={2}
            style={{
              fontSize: "clamp(48px, 6vw, 84px)",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              marginBottom: 22,
            }}
            triggerOnScroll={true}
          >
            Ready for your
            <br />
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
              next look?
            </em>
          </AnimatedFadeUp>
          <p
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: 16,
              lineHeight: 1.75,
              marginBottom: 36,
              maxWidth: 440,
            }}
          >
            Reserve a chair in under a minute. We'll hold it, warm the towel,
            and have your coffee ready.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              className="btn btn-accent"
              onClick={() => setRoute("book")}
              style={{ padding: "18px 30px", fontSize: 14 }}
            >
              Book now <Icon name="arrowRight" size={14} />
            </button>
            <button
              className="btn"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.2)",
                padding: "18px 30px",
              }}
            >
              Call (718) 555-0144
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home({ setRoute, onBookService }) {
  return (
    <div className="fade-enter">
      <Hero setRoute={setRoute} />
      <ServicesPreview onBookService={onBookService} />
      <GalleryStrip />
      <About />
      <Products />
      <Editorial setRoute={setRoute} />
      <Testimonials />
      <BookingCTA setRoute={setRoute} />
    </div>
  );
}
