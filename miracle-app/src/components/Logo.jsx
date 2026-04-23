export default function Logo({ size = 14, dark = false }) {
  return (
    <div style={{
      display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
      padding: '6px 12px', border: `1px solid ${dark ? 'rgba(255,255,255,0.4)' : 'var(--line)'}`,
      borderRadius: 2, color: dark ? '#fff' : 'var(--ink)',
    }}>
      <div style={{ fontFamily: 'var(--serif)', fontSize: size, letterSpacing: '0.3em', lineHeight: 1 }}>MIRACLE</div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 7, letterSpacing: '0.25em', marginTop: 3, opacity: 0.65 }}>EST · MMXXV</div>
    </div>
  );
}
