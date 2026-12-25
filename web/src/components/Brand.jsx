export default function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand-footer' : ''}`} href="#home" aria-label="TRIKALA home">
      <span className="brand-mark"><span /></span>
      <span className="brand-name">TRIKALA<span className="brand-period">.</span></span>
    </a>
  );
}
