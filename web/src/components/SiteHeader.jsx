import { useEffect, useRef, useState } from 'react';
import appApk from '../../apk/Trikala.apk?url';
import Brand from './Brand.jsx';
import Icon from './Icon.jsx';

const navGroups = [
  {
    label: 'Product',
    links: [['About TRIKALA', '#about'], ['How it works', '#how-it-works'], ['Technology', '#technology']],
  },
  {
    label: 'Solutions',
    links: [['Accident prevention', '#approach'], ['Emergency response', '#how-it-works']],
  },
  {
    label: 'Resources',
    links: [['Interactive demo', '#simulator'], ['Download Android APK', appApk, 'Trikala.apk']],
  },
  {
    label: 'Company',
    links: [['Our team', '#team'], ['Our vision', '#approach']],
  },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openNavGroup, setOpenNavGroup] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    function dismissNavigation(event) {
      if (event.type === 'keydown' && event.key === 'Escape') {
        setOpenNavGroup(null);
        setMenuOpen(false);
      } else if (event.type === 'pointerdown' && !headerRef.current?.contains(event.target)) {
        setOpenNavGroup(null);
        setMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', dismissNavigation);
    document.addEventListener('keydown', dismissNavigation);
    return () => {
      document.removeEventListener('pointerdown', dismissNavigation);
      document.removeEventListener('keydown', dismissNavigation);
    };
  }, []);

  function closeNavigation() {
    setOpenNavGroup(null);
    setMenuOpen(false);
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" ref={headerRef}>
        <div className="header-inner">
          <Brand />
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => { setOpenNavGroup(null); setMenuOpen(!menuOpen); }}>
            <Icon name={menuOpen ? 'close' : 'menu'} size={21} />
          </button>
          <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
            {navGroups.map((group) => group.links ? (
              <div
                className={`nav-dropdown${openNavGroup === group.label ? ' nav-dropdown-open' : ''}`}
                key={group.label}
                onMouseEnter={() => {
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setOpenNavGroup(group.label);
                }}
                onMouseLeave={() => {
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setOpenNavGroup(null);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setOpenNavGroup(null);
                }}
              >
                <button
                  className="nav-trigger"
                  type="button"
                  aria-expanded={openNavGroup === group.label}
                  onClick={() => setOpenNavGroup(openNavGroup === group.label ? null : group.label)}
                >
                  {group.label}<Icon name="chevron" size={13} />
                </button>
                <div className="nav-dropdown-menu" aria-hidden={openNavGroup !== group.label}>
                  {group.links.map(([label, href, download]) => <a key={label} href={href} download={download || undefined} tabIndex={openNavGroup === group.label ? 0 : -1} onClick={closeNavigation}>{label}</a>)}
                </div>
              </div>
            ) : <a className="nav-direct-link" key={group.label} href={group.href} onClick={closeNavigation}>{group.label}</a>)}
          </nav>
          <div className="header-actions">
            <a className="header-app-link" href={appApk} download="Trikala.apk" onClick={closeNavigation}>Download APK</a>
            <a className="header-cta" href="#simulator" onClick={closeNavigation}>Launch live demo <Icon name="arrow" size={15} /></a>
          </div>
        </div>
      </header>
    </>
  );
}
