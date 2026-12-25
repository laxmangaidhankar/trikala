import logoImage from '../../images/logo.png';

export function BrandLogo({ className = '' }) {
  return <img className={`brand-logo${className ? ` ${className}` : ''}`} src={logoImage} alt="" />;
}

export default function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand-footer' : ''}`} href="#home" aria-label="TRIKALA home">
      <BrandLogo />
      <span className="brand-name">TRIKALA<span className="brand-period">.</span></span>
    </a>
  );
}
