export default function GuaranteeBadge() {
  // Scalloped seal, generated as points around two radii for the "coin edge" look.
  const points = [];
  const spikes = 18;
  const outer = 46;
  const inner = 41;
  for (let i = 0; i < spikes * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI * i) / spikes;
    points.push(`${50 + r * Math.sin(angle)},${50 - r * Math.cos(angle)}`);
  }

  return (
    <svg viewBox="0 0 100 100" width="86" style={{rotate:'-15deg'}} height="86" aria-hidden="true">
      <polygon points={points.join(' ')} fill="var(--color-accent)" />
      <circle cx="50" cy="50" r="34" fill="var(--color-accent-strong)" />
      <text x="50" y="46" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="17" fill="#fff">100%</text>
      <text x="50" y="60" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="6.5" fill="#EFEAFF">WYZE</text>
      <text x="50" y="68" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="6.5" fill="#EFEAFF">GUARANTEE</text>
    </svg>
  );
}
