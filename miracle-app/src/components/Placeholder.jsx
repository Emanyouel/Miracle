export default function Placeholder({ label, tag, variant = '', style = {} }) {
  return (
    <div className={`ph ${variant}`} style={style}>
      {tag && <div className="ph-tag">{tag}</div>}
      {label && <div className="ph-label">{label}</div>}
    </div>
  );
}
