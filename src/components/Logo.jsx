// MiUnlock mark: a 3D tile with a lightning bolt that rocks, flips and spins on hover.
// Pure CSS 3D, so it shows instantly and also works in the prerendered page.
const Bolt = () => (
  <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" aria-hidden="true">
    <path d="M13.5 2 4.8 13.4h6.1L9.9 22l9.3-12.1h-6.3L13.5 2z" fill="currentColor" />
  </svg>
);

const DEPTH = 7; // layers that give the tile its thickness

export default function Logo({ className = "w-12 h-12" }) {
  return (
    <span className={`logo3d ${className} shrink-0`} aria-hidden="true">
      <span className="logo3d-hover">
      <span className="logo3d-spin">
        {Array.from({ length: DEPTH }).map((_, i) => (
          <span key={i} className="logo3d-side" style={{ "--z": `${-(i + 1)}px` }} />
        ))}
        <span className="logo3d-face logo3d-back"><Bolt /></span>
        <span className="logo3d-face logo3d-front"><Bolt /></span>
        <span className="logo3d-shine" />
      </span>
      </span>
    </span>
  );
}
