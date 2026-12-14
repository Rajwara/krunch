/** Image placeholder bag. Drop a matching file into /public/images and it replaces the placeholder. */
export function Bag({ c, src, label = true }) {
  return (
    <div className="ph bag" style={{ '--c': c }} data-src={src}>
      {label && <span className="lbl">{src}</span>}
    </div>
  );
}

export function Chip({ style }) {
  return (
    <div className="ph chip" data-src="chip.png" style={style}>
      <span className="lbl"></span>
    </div>
  );
}

export function Logo({ children }) {
  return (
    <div className="ph" data-src="logo.png">
      <span className="lbl">logo.png</span>
      {children}
    </div>
  );
}
