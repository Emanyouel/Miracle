import { useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";

export default function Nav({ route, setRoute }) {
  const [open, setOpen] = useState(false);
  const items = ["Home", "About", "Services", "Products", "Gallery"];

  const go = (r) => {
    setRoute(r);
    setOpen(false);
  };

  return (
    <div className="nav-wrapper">
      <div className="nav-inner">
        <div
          onClick={() => go("home")}
          style={{ cursor: "pointer", background: "#fff", borderRadius: 3 }}
        >
          <Logo />
        </div>

        {/* Desktop links */}
        <div className="nav-links">
          {items.map((i) => (
            <a
              key={i}
              onClick={() => go("home")}
              style={{
                cursor: "pointer",
                opacity: i === "Home" && route === "home" ? 1 : 0.75,
                borderBottom:
                  i === "Home" && route === "home"
                    ? "1px solid var(--accent)"
                    : "none",
                paddingBottom: 2,
              }}
            >
              {i}
            </a>
          ))}
          <a
            onClick={() => go("manage")}
            style={{
              cursor: "pointer",
              opacity: route === "manage" ? 1 : 0.75,
              borderBottom:
                route === "manage" ? "1px solid var(--accent)" : "none",
              paddingBottom: 2,
            }}
          >
            My Visits
          </a>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button
            className="btn btn-light"
            onClick={() => go("book")}
            style={{ padding: "10px 20px" }}
          >
            Book
          </button>
          <button
            className="nav-hamburger"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>

        {/* Mobile dropdown menu */}
        <div className={`nav-mobile-menu${open ? " open" : ""}`}>
          {items.map((i) => (
            <a key={i} onClick={() => go("home")}>
              {i}
            </a>
          ))}
          <a onClick={() => go("manage")}>My Visits</a>
        </div>
      </div>
    </div>
  );
}
