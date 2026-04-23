export default function Icon({ name, size = 22 }) {
  const common = {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round',
  };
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
    menu: <><path d="M3 6h18M3 12h18M3 18h18"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}
