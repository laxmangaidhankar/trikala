import { useState } from 'react';
import { prototypes } from '../data/content.js';
import Icon from './Icon.jsx';

function PrototypeMap() {
  return (
    <div className="prototype-map" aria-hidden="true">
      <svg viewBox="0 0 300 145">
        <rect width="300" height="145" rx="12" fill="#e6edd9" />
        <path d="M-20 92 106 25l87 36 139-64M42 160 133-15M194 157 188-8" fill="none" stroke="#fffdf3" strokeWidth="18" />
        <path d="M-20 92 106 25l87 36 139-64" fill="none" stroke="#c4d1b5" strokeWidth="1.5" />
        <path d="M-20 92 106 25l87 36 139-64" fill="none" stroke="#3b8b68" strokeWidth="3" strokeDasharray="7 5" />
        <circle cx="163" cy="51" r="15" fill="#2e7d5b" fillOpacity=".16" />
        <circle cx="163" cy="51" r="6" fill="#155f45" stroke="#fff" strokeWidth="3" />
        <circle cx="234" cy="29" r="5" fill="#f49a44" stroke="#fff" strokeWidth="2" />
        <circle cx="92" cy="85" r="5" fill="#f04d42" stroke="#fff" strokeWidth="2" />
      </svg>
      <span><i /> SAMPLE ROUTE</span>
    </div>
  );
}

function PrototypeBrand({ large = false }) {
  return (
    <div className={`prototype-brand${large ? ' prototype-brand-large' : ''}`}>
      <span className="brand-mark"><span /></span>
      <b>TRIKALA<span>.</span></b>
    </div>
  );
}

function PrototypeScreen({ screen }) {
  return (
    <div className={`prototype-screen prototype-screen-${screen.id}`}>
      <div className="prototype-status"><span>9:41</span><span>●●●　◒ 100%</span></div>
      {screen.id === 'splash' ? (
        <div className="prototype-splash-content">
          <div className="prototype-clouds"><i /><i /><i /></div>
          <PrototypeBrand large />
          <p>A SAFER ROAD, BEFORE THE COLLISION.</p>
          <div className="prototype-splash-guards"><span><Icon name="car" size={19} />Vehicle<br />Guard</span><span><Icon name="eye" size={19} />Pedestrian<br />Guard</span><span><Icon name="heart" size={19} />Emergency<br />Guard</span></div>
          <div className="prototype-splash-road"><i /><i /><i /></div>
          <div className="prototype-loading"><i /> Initializing safety network…</div>
        </div>
      ) : (
        <>
          <div className="prototype-appbar"><PrototypeBrand /><span className="prototype-avatar">{screen.id === 'signup' ? '＋' : 'A'}</span></div>
          <div className="prototype-content">
            {screen.id === 'home' && (
              <>
                <div className="prototype-welcome"><span>YOUR JOURNEY, IN VIEW</span><h3>Drive safe.<br />Walk safe.</h3><p>Together for a safer tomorrow.</p><div className="prototype-banner-art"><i /><i /><Icon name="shield" size={30} /></div></div>
                <div className="prototype-safe-zone"><Icon name="shield" size={20} /><span><b>You're in a Safe Zone!</b><small>Keep following traffic rules.</small></span><Icon name="arrow" size={15} /></div>
                <div className="prototype-mini-heading">QUICK ACTIONS <span>See all →</span></div>
                <div className="prototype-action-grid"><span><Icon name="car" size={18} />Report<br />hazard</span><span><Icon name="warning" size={18} />View<br />alerts</span><span><Icon name="pin" size={18} />Check<br />traffic</span><span><Icon name="shield" size={18} />Safety<br />tips</span></div>
                <div className="prototype-live-card"><PrototypeMap /><span><b>Traffic smooth</b><small>No major delays on your route.</small></span></div>
                <div className="prototype-tabbar"><span className="active"><Icon name="radar" size={15} />Home</span><span><Icon name="chart" size={15} />Stats</span><span><Icon name="shield" size={15} />Safety</span><span><Icon name="sparkle" size={15} />Settings</span></div>
              </>
            )}
            {screen.id === 'driver' && (
              <>
                <div className="prototype-screen-heading"><span className="prototype-screen-icon"><Icon name="car" size={20} /></span><span><b>Driver Safety</b><small>Real-time journey view</small></span><i>● ACTIVE</i></div>
                <div className="prototype-driver-stats"><span><b>42</b><small>KM/H</small></span><span><Icon name="pin" size={17} /><small>GPS locked</small></span><span><Icon name="shield" size={17} /><small>Monitoring</small></span></div>
                <div className="prototype-risk-card"><span><Icon name="warning" size={20} /><b>Collision risk</b></span><strong>Caution</strong><small>Keep alert — vehicle approaching.</small></div>
                <PrototypeMap />
                <div className="prototype-alert-banner"><Icon name="bell" size={16} /><span><b>Risk detected</b><small>Vehicle approaching from behind.</small></span></div>
                <div className="prototype-mini-heading">QUICK ACTIONS <span>More →</span></div>
                <div className="prototype-action-grid"><span><Icon name="radar" size={17} />Start drive<br />monitoring</span><span><Icon name="warning" size={17} />Report<br />hazard</span><span><Icon name="heart" size={17} />Emergency<br />SOS</span><span><Icon name="pin" size={17} />Share live<br />location</span></div>
                <div className="prototype-tabbar"><span><Icon name="radar" size={15} />Home</span><span className="active"><Icon name="car" size={15} />Driver</span><span><Icon name="chart" size={15} />Stats</span><span><Icon name="sparkle" size={15} />Settings</span></div>
              </>
            )}
            {screen.id === 'traffic' && (
              <>
                <div className="prototype-center-heading"><h3>Live Traffic &amp;<br />Safety Radar</h3><small>GPS: Active · 3 vehicles nearby</small></div>
                <PrototypeMap />
                <div className="prototype-vehicle-card"><Icon name="car" size={18} /><span><b>Nearest approaching vehicle</b><small>Distance: 45 m · Speed: 32 km/h</small></span></div>
                <div className="prototype-hazard-card"><Icon name="warning" size={17} />Hazard: Blind curve ahead</div>
                <div className="prototype-button-grid"><span className="prototype-pill primary"><Icon name="check" size={14} />Start crossing check</span><span className="prototype-pill"><Icon name="bell" size={14} />Voice alerts: ON</span><span className="prototype-pill"><Icon name="pin" size={14} />Report hazard</span><span className="prototype-pill danger"><Icon name="crash" size={14} />SOS</span></div>
                <div className="prototype-tabbar"><span><Icon name="radar" size={15} />Home</span><span className="active"><Icon name="pin" size={15} />Live traffic</span><span><Icon name="shield" size={15} />Safety</span><span><Icon name="sparkle" size={15} />Settings</span></div>
              </>
            )}
            {screen.id === 'crossing' && (
              <>
                <div className="prototype-center-heading"><h3>Crossing alert</h3><small>Stay aware before you step out</small></div>
                <div className="prototype-crossing-warning"><Icon name="warning" size={20} /><span><b>Look both ways.</b><small>This app cannot see every vehicle.</small></span></div>
                <div className="prototype-alert-riders"><Icon name="eye" size={22} /><b>ALERT RIDERS</b><span>I want to cross</span></div>
                <div className="prototype-crossing-status"><span><Icon name="wifi" size={16} /><b>Connected riders warned: 0</b><i /></span><span><Icon name="pin" size={16} />Location accuracy: ±12 m</span></div>
                <div className="prototype-button-grid prototype-crossing-actions"><span className="prototype-pill success"><Icon name="check" size={14} />I've crossed</span><span className="prototype-pill danger"><Icon name="crash" size={14} />SOS</span></div>
                <div className="prototype-tabbar"><span><Icon name="radar" size={15} />Home</span><span><Icon name="pin" size={15} />Live traffic</span><span className="active"><Icon name="shield" size={15} />Safety</span><span><Icon name="sparkle" size={15} />Settings</span></div>
              </>
            )}
            {screen.id === 'signup' && (
              <div className="prototype-auth-content">
                <h3>Join the Safety Network</h3><p>Create your account and make every journey safer.</p>
                <div className="prototype-input"><Icon name="car" size={15} />Full name</div><div className="prototype-input"><Icon name="pin" size={15} />Mobile number</div><div className="prototype-input"><Icon name="bell" size={15} />Email address</div><div className="prototype-input"><Icon name="shield" size={15} />Password <span>◉</span></div>
                <b className="prototype-mode-title">SELECT YOUR USER MODE</b><div className="prototype-mode-grid"><span><Icon name="car" size={16} />Driver</span><span><Icon name="eye" size={16} />Pedestrian</span><span className="selected"><Icon name="shield" size={16} />Both</span></div>
                <span className="prototype-auth-button">＋ Create account</span><small className="prototype-auth-switch">Already have an account? <b>Login →</b></small>
              </div>
            )}
            {screen.id === 'login' && (
              <div className="prototype-auth-content prototype-login-content">
                <div className="prototype-auth-logo"><PrototypeBrand large /></div>
                <h3>Welcome back!</h3><p>Your safety journey continues.</p>
                <div className="prototype-input"><Icon name="pin" size={15} />Mobile number or email</div><div className="prototype-input"><Icon name="shield" size={15} />Password <span>◉</span></div>
                <small className="prototype-forgot">Forgot password?</small><span className="prototype-auth-button">↪ &nbsp; Login</span><span className="prototype-secondary-button">Login with OTP</span>
                <small className="prototype-auth-switch">Don't have an account? <b>Create account →</b></small>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function PrototypeGallery() {
  const [activeId, setActiveId] = useState(prototypes[0].id);
  const activePrototype = prototypes.find((prototype) => prototype.id === activeId) ?? prototypes[0];

  return (
    <section className="prototype-section section-pad" id="simulator">
      <div className="page-wrap">
        <div className="prototype-heading">
          <div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> TRIKALA APP / PROTOTYPE TOUR</div><h2>Explore the app.<br /><span>Screen by screen.</span></h2></div>
          <p>Choose a screen to preview the mobile experience, from driver awareness to safer pedestrian crossings.</p>
        </div>
        <div className="prototype-layout">
          <div className="prototype-list">
            <div className="prototype-list-intro"><span>07 SCREENS</span><p>Pick a prototype to open its preview.</p></div>
            <div className="prototype-options">
              {prototypes.map((prototype) => (
                <a
                  className={`prototype-link${activeId === prototype.id ? ' prototype-link-active' : ''}`}
                  href="#prototype-preview"
                  key={prototype.id}
                  aria-current={activeId === prototype.id ? 'page' : undefined}
                  onClick={() => setActiveId(prototype.id)}
                >
                  <span className="prototype-link-number">{prototype.number}</span><span className="prototype-link-icon"><Icon name={prototype.icon} size={17} /></span><span className="prototype-link-copy"><b>{prototype.title}</b><small>{prototype.detail}</small></span><Icon className="prototype-link-arrow" name="arrowUp" size={15} />
                </a>
              ))}
              <div className="prototype-demo-note"><Icon name="sparkle" size={16} /><p>Each preview is a web-based prototype inspired by the TRIKALA app screens.</p></div>
            </div>
          </div>
          <div className="prototype-preview-wrap" id="prototype-preview">
            <div className="prototype-preview-topline"><span>NOW PREVIEWING</span><span>{activePrototype.number} / 07</span></div>
            <div className="prototype-device-shell"><div className="prototype-device-camera" /><PrototypeScreen key={activePrototype.id} screen={activePrototype} /></div>
            <div className="prototype-caption"><span><b>{activePrototype.title}</b><small>{activePrototype.detail}</small></span><span className="prototype-caption-state"><i /> INTERACTIVE PREVIEW</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
