// The Alarashi Journey mark ("Seed to leaf"): daily steps that grow along a path and open into a leaf.
// Master artwork and the full logo kit: source/brand (see brand/README.md). Colours follow the theme via --brand-dot / --brand-leaf.
// Below ~48 px the small-size cut (two larger dots + leaf) is used, as the usage guide prescribes.
export function BrandMark({ size = 30 }) {
  return (
    <svg class="brandmark" viewBox={size < 48 ? "36 36 180 180" : "0 0 256 256"} width={size} height={size} aria-hidden="true" focusable="false">
      {size < 48 ? <><circle cx="62" cy="200" r="19" fill="var(--brand-dot)" /><circle cx="106" cy="168" r="24" fill="var(--brand-dot)" /><path fill="var(--brand-leaf)" d="M126.0 128.0C175.5 126.3 198.9 84.1 191.3 44.5C151.0 46.6 115.6 79.5 126.0 128.0Z" /></> : <><circle cx="46" cy="214" r="11" fill="var(--brand-dot)" /><circle cx="81" cy="201" r="14" fill="var(--brand-dot)" /><circle cx="112" cy="178" r="17.5" fill="var(--brand-dot)" /><circle cx="133" cy="143" r="21" fill="var(--brand-dot)" /><path fill="var(--brand-leaf)" d="M150.0 118.0C196.0 112.8 220.7 70.4 216.5 32.9C179.1 37.9 143.9 72.2 150.0 118.0Z" /></>}
    </svg>
  );
}
