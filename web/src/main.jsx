import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const scenarios = [
  {
    id: 'braking',
    number: '01',
    title: 'Sudden braking',
    description: 'A car brakes ahead. A nearby-vehicle warning appears before the queue catches up.',
    event: 'SUDDEN BRAKING',
    alert: 'Brake event ahead',
    detail: 'A vehicle has slowed rapidly on North Loop.',
    severity: 'Warning',
  },
  {
    id: 'blindspot',
    number: '02',
    title: 'Blind-spot risk',
    description: 'A motorcycle moves alongside a truck. The blind-spot risk is surfaced on the map.',
    event: 'BLIND-SPOT RISK',
    alert: 'Vehicle in blind spot',
    detail: 'Motorcycle approaching the truck on your left.',
    severity: 'Caution',
  },
  {
    id: 'crash',
    number: '03',
    title: 'Crash detected',
    description: 'A possible incident is flagged and the emergency-response flow is demonstrated.',
    event: 'INCIDENT DETECTED',
    alert: 'Possible incident',
    detail: 'Response workflow ready to notify designated contacts.',
    severity: 'Priority',
  },
  {
    id: 'hazard',
    number: '04',
    title: 'Road hazard',
    description: 'A road obstruction is reported and appears as a heads-up for approaching traffic.',
    event: 'ROAD HAZARD',
    alert: 'Hazard on route',
    detail: 'A reported obstruction is ahead on North Loop.',
    severity: 'Caution',
  },
];

const problems = [
  {
    icon: 'bolt',
    label: '01 / REACTION TIME',
    title: 'A split-second surprise',
    text: 'Sudden braking and unexpected obstacles leave very little time to react.',
  },
  {
    icon: 'eye',
    label: '02 / LIMITED VISIBILITY',
    title: 'Danger out of view',
    text: 'Blind spots can hide a motorcycle, pedestrian, or stopped vehicle.',
  },
  {
    icon: 'warning',
    label: '03 / ROAD CONDITIONS',
    title: 'Small hazards. Serious risk.',
    text: 'Potholes, slippery surfaces, and poor visibility can change a route in an instant.',
  },
  {
    icon: 'heart',
    label: '04 / AFTER THE IMPACT',
    title: 'Help should not have to wait',
    text: 'Reporting an incident and coordinating assistance takes time when every second matters.',
  },
];

const features = [
  {
    icon: 'radar',
    title: 'A clearer picture of the road',
    text: 'Bring road activity, reported hazards, and risk scenarios into one easy-to-understand view.',
    tag: 'ROAD AWARENESS',
  },
  {
    icon: 'bell',
    title: 'Safety alerts that get noticed',
    text: 'Explore how audio, visual, and nearby-vehicle alerts can help drivers respond sooner.',
    tag: 'CONNECTED ALERTS',
  },
  {
    icon: 'crash',
    title: 'A faster incident workflow',
    text: 'See how a suspected incident could move from detection to notifying the right people.',
    tag: 'INCIDENT RESPONSE',
  },
  {
    icon: 'pin',
    title: 'Location-aware assistance',
    text: 'Put the incident location at the centre of an emergency handoff and response plan.',
    tag: 'LOCATION CONTEXT',
  },
  {
    icon: 'shield',
    title: 'Safety for every road user',
    text: 'Make riders, pedestrians, drivers, and emergency teams part of the same conversation.',
    tag: 'PEOPLE FIRST',
  },
  {
    icon: 'chart',
    title: 'A network that can grow',
    text: 'Start with a focused Android experience and build towards a wider connected safety network.',
    tag: 'BUILT TO SCALE',
  },
];

const steps = [
  ['01', 'Notice', 'Gather useful context from the journey and the surrounding road.'],
  ['02', 'Assess', 'Recognise a possible risk and decide which warning is relevant.'],
  ['03', 'Warn', 'Make the risk clear so a driver has more time to react.'],
  ['04', 'Detect', 'Flag a possible incident and start the appropriate response flow.'],
  ['05', 'Respond', 'Share incident context and help connect people with assistance.'],
];

const prototypes = [
  { id: 'driver', number: '01', title: 'Driver safety', detail: 'A live journey view with risk indicators, vehicle status, and quick safety actions.', icon: 'car' },
  { id: 'home', number: '02', title: 'Home dashboard', detail: 'A friendly starting point for traffic awareness, hazard reports, and safer journeys.', icon: 'radar' },
  { id: 'signup', number: '03', title: 'Create account', detail: 'A clear onboarding flow that lets drivers and pedestrians set up their safety profile.', icon: 'check' },
  { id: 'traffic', number: '04', title: 'Live traffic', detail: 'A focused road view for approaching vehicles, crossing checks, and hazard alerts.', icon: 'pin' },
  { id: 'login', number: '05', title: 'Welcome back', detail: 'A simple sign-in experience with mobile, email, and OTP entry points.', icon: 'shield' },
  { id: 'splash', number: '06', title: 'Safety network', detail: 'The TRIKALA opening screen introduces vehicle, pedestrian, and emergency safety.', icon: 'sparkle' },
  { id: 'crossing', number: '07', title: 'Crossing alert', detail: 'A pedestrian crossing flow designed to alert nearby riders and confirm safe crossing.', icon: 'warning' },
];

function Icon({ name, size = 20, className = '' }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  const shapes = {
    arrow: <><path d="M4 12h15" /><path d="m13 5 7 7-7 7" /></>,
    arrowUp: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    bolt: <path d="m13 2-3 8h7l-5 12 1-9H7l6-11Z" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    car: <><path d="m5 11 1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" /><path d="M3 12h18v6H3z" /><path d="M6 18v2m12-2v2M6 14h.01M18 14h.01" /></>,
    chart: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
    crash: <><path d="m12 3 9 16H3l9-16Z" /><path d="m12 9-1 4m2 3h.01" /></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
    heart: <path d="M20.8 8.6c0 5.2-8.8 10.4-8.8 10.4S3.2 13.8 3.2 8.6A4.6 4.6 0 0 1 12 6.2a4.6 4.6 0 0 1 8.8 2.4Z" />,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    radar: <><path d="M12 12 19 5" /><path d="M20.5 12a8.5 8.5 0 1 1-2.5-6" /><path d="M12 3v2m9 7h-2" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></>,
    warning: <><path d="M12 3 2.8 20h18.4L12 3Z" /><path d="M12 9v4m0 3h.01" /></>,
    wifi: <><path d="M5 9a11 11 0 0 1 14 0" /><path d="M8 12a6.5 6.5 0 0 1 8 0" /><path d="M11 15a2 2 0 0 1 2 0" /><path d="M12 19h.01" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...common}
    >
      {shapes[name] ?? shapes.sparkle}
    </svg>
  );
}

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand-footer' : ''}`} href="#home" aria-label="TRIKALA home">
      <span className="brand-mark"><span /></span>
      <span className="brand-name">TRIKALA<span className="brand-period">.</span></span>
    </a>
  );
}

function HighwayIllustration() {
  return (
    <div className="hero-visual" aria-label="Illustration of a connected road network">
      <div className="visual-topline"><span>ROAD NETWORK / 001</span><span className="visual-live"><i /> SIMULATION</span></div>
      <svg className="highway-svg" viewBox="0 0 680 470" role="img" aria-label="Vehicles travelling along a connected city highway">
        <defs>
          <linearGradient id="sky" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#0b2925" />
            <stop offset="1" stopColor="#123a31" />
          </linearGradient>
          <linearGradient id="road" x1="0" x2="1">
            <stop stopColor="#142d29" />
            <stop offset=".5" stopColor="#263c35" />
            <stop offset="1" stopColor="#142d29" />
          </linearGradient>
          <radialGradient id="glow">
            <stop stopColor="#c7f36b" stopOpacity=".25" />
            <stop offset="1" stopColor="#c7f36b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="680" height="470" rx="24" fill="url(#sky)" />
        <circle cx="365" cy="205" r="210" fill="url(#glow)" />
        <g fill="#24443a">
          <path d="M0 205h46v-53h38v53h19v-92h58v92h28v-43h40v43h33v-79h53v79h33v-118h62v118h28v-56h54v56h34v-95h62v95h30v265H0z" />
          <path d="M0 228h60v-42h32v42h28v-70h44v70h29v-36h33v36h31v-65h43v65h37v-87h51v87h34v-43h45v43h27v-61h42v61h32v-48h53v48h36v242H0z" fill="#1b3831" />
        </g>
        <g fill="#c7f36b" opacity=".5">
          <path d="M55 170h9v15h-9zm21 0h9v15h-9zm57-27h9v13h-9zm22 0h9v13h-9zm52 48h9v13h-9zm97-28h9v14h-9zm20 0h9v14h-9zm95-34h9v14h-9zm23 0h9v14h-9zm80 48h9v13h-9zm59-42h9v14h-9zm26 0h9v14h-9z" />
        </g>
        <path d="M0 283h680v187H0z" fill="url(#road)" />
        <path d="M0 282h680" stroke="#779179" strokeOpacity=".7" />
        <path d="M0 337h680M0 395h680" stroke="#bac5aa" strokeOpacity=".17" strokeDasharray="4 10" />
        <path d="M224 470 306 282m170 188-82-188" stroke="#c7f36b" strokeOpacity=".25" strokeWidth="2" />
        <path d="M338 464V409m0-23v-19m0-18v-17" stroke="#ebf2d9" strokeWidth="3" strokeLinecap="round" strokeDasharray="13 15" opacity=".7" />
        <path d="M523 464 407 282m-238 188 115-188" stroke="#bac5aa" strokeOpacity=".12" />
        <g className="road-car road-car-one" transform="translate(173 325)">
          <rect width="59" height="27" rx="9" fill="#d9e3ce" />
          <rect x="9" y="4" width="41" height="10" rx="4" fill="#688178" />
          <rect x="4" y="19" width="6" height="4" rx="2" fill="#c7f36b" />
          <rect x="49" y="19" width="6" height="4" rx="2" fill="#c7f36b" />
        </g>
        <g className="road-car road-car-two" transform="translate(434 366) scale(1.18)">
          <rect width="59" height="27" rx="9" fill="#c7f36b" />
          <rect x="9" y="4" width="41" height="10" rx="4" fill="#597266" />
          <rect x="4" y="19" width="6" height="4" rx="2" fill="#fff1cd" />
          <rect x="49" y="19" width="6" height="4" rx="2" fill="#fff1cd" />
        </g>
        <g transform="translate(334 304)">
          <circle r="23" fill="#c7f36b" fillOpacity=".1" stroke="#c7f36b" strokeOpacity=".7" strokeDasharray="3 5" />
          <circle r="11" fill="#c7f36b" fillOpacity=".18" stroke="#c7f36b" />
          <path d="M0-5v10M-5 0h10" stroke="#d8f79c" strokeWidth="1.5" />
        </g>
        <g transform="translate(291 353)">
          <rect x="-58" y="-18" width="92" height="27" rx="8" fill="#09201d" stroke="#c7f36b" strokeOpacity=".4" />
          <circle cx="-45" cy="-5" r="3" fill="#c7f36b" />
          <text x="-36" y="0" fill="#dce9d4" fontSize="9" fontFamily="sans-serif">CONNECTED ZONE</text>
        </g>
        <g transform="translate(506 304)">
          <circle r="11" fill="#ffb57a" fillOpacity=".17" stroke="#ffb57a" />
          <path d="M0-4v5m0 3h.01" stroke="#ffd5ac" strokeWidth="1.5" />
        </g>
        <g transform="translate(337 58)">
          <rect width="143" height="35" rx="9" fill="#09201d" stroke="#ffffff" strokeOpacity=".11" />
          <circle cx="17" cy="17" r="4" fill="#c7f36b" />
          <text x="29" y="21" fill="#e6eedf" fontSize="10" fontFamily="sans-serif">SAFETY NETWORK</text>
          <path d="M71 35v39" stroke="#c7f36b" strokeOpacity=".5" strokeDasharray="3 4" />
        </g>
        <g fill="none" stroke="#c7f36b" strokeOpacity=".18">
          <path d="M198 326C249 274 287 281 334 304" strokeDasharray="4 6" />
          <path d="M462 366c-51-35-79-39-128-62" strokeDasharray="4 6" />
        </g>
      </svg>
      <div className="visual-foot">
        <span><i className="legend-dot legend-green" /> Connected vehicle</span>
        <span><i className="legend-dot legend-amber" /> Risk event</span>
        <span className="visual-foot-label">CONCEPT VISUAL</span>
      </div>
      <div className="float-note float-note-top"><span className="float-icon"><Icon name="radar" size={16} /></span><span><b>Road awareness</b><small>More context, sooner</small></span></div>
      <div className="float-note float-note-bottom"><span className="float-pulse"><i /></span><span><b>Every second matters.</b><small>See the risk. Start the response.</small></span></div>
    </div>
  );
}

function HeroConfetti() {
  const colors = ['#83b8f5', '#b4a0f0', '#e892b0', '#f1a071', '#c8bd89'];
  const strokes = Array.from({ length: 94 }, (_, index) => {
    const position = (seed, multiplier, offset) => ((index * multiplier + offset + (index % 7) * 13) % seed);
    const y = position(100, 61, 7);
    const rawX = position(100, 37, 11);
    const x = rawX > 24 && rawX < 76 && y > 17 && y < 83
      ? (index % 2 === 0 ? rawX - 24 : rawX + 24)
      : rawX;
    return {
      left: `${x}%`,
      top: `${y}%`,
      width: `${4 + (index % 4)}px`,
      backgroundColor: colors[index % colors.length],
      '--tilt': `rotate(${position(170, 47, 23) - 85}deg)`,
      animationDelay: `${-(index % 16) * 0.65}s`,
      animationDuration: `${12 + (index % 9)}s`,
      opacity: 0.42 + (index % 4) * 0.1,
    };
  });

  return (
    <div className="hero-confetti" aria-hidden="true">
      {strokes.map((style, index) => <i key={index} style={style} />)}
    </div>
  );
}

function RoadSafetyShowcase({ activeScenario, onSelectScenario }) {
  const [paused, setPaused] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const isCrash = activeScenario.id === 'crash';

  return (
    <section className="road-showcase section-pad" id="safety-preview">
      <div className="page-wrap">
        <div className="showcase-heading">
          <div>
            <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> ROAD SAFETY, IN MOTION</div>
            <h2>Protecting the people<br /><span>most at risk.</span></h2>
          </div>
          <p>Two-wheeler riders and pedestrians are among the most exposed people on the road. TRIKALA brings protective gear, rider-aware technology, visibility, safer crossings, and behaviour change into focus.</p>
        </div>

        <div className="road-death-stats" aria-label="Road death statistics from the project brief">
          <article><strong>46.2<span>%</span></strong><p>Two-wheeler occupants</p></article>
          <article><strong>20.6<span>%</span></strong><p>Pedestrians</p></article>
          <article><strong>66.1<span>%</span></strong><p>People aged 18–45</p></article>
          <p className="road-stats-note">In 2024, riders and pedestrians together accounted for 66.8% of road deaths.<br /><span>Figures supplied in the project brief.</span></p>
        </div>

        <div className="road-console">
          <div className="road-console-toolbar">
            <div className="scene-tabs" aria-label="Choose a road-safety scenario">
              {scenarios.map((scenario) => (
                <button
                  className={`scene-tab${activeScenario.id === scenario.id ? ' scene-tab-active' : ''}`}
                  type="button"
                  key={scenario.id}
                  aria-pressed={activeScenario.id === scenario.id}
                  onClick={() => { onSelectScenario(scenario); setPaused(false); }}
                >
                  <span>{scenario.number}</span>{scenario.title}
                </button>
              ))}
            </div>
            <div className="scene-toolbar-right"><span className="scene-sim-badge"><i /> SIMULATION</span><button className="scene-control" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume animation' : 'Pause animation'}><span>{paused ? '▶' : 'Ⅱ'}</span>{paused ? 'Resume' : 'Pause'}</button></div>
          </div>

          <div className="scene-titlebar">
            <div><span className="scene-overline">CONNECTED ROAD / SCENARIO {activeScenario.number}</span><h3>{activeScenario.title}, seen differently.</h3><p>{activeScenario.description}</p></div>
            <span className="scene-network"><Icon name="wifi" size={15} /> ROAD NETWORK PREVIEW</span>
          </div>

          <div className={`road-scene-window${paused ? ' scene-is-paused' : ''}`} key={replayCount}>
            <img className="road-scene-photo" src="https://images.unsplash.com/photo-1757771491489-990afd989dfc?auto=format&fit=crop&w=1800&q=85" alt="Motorcyclist riding at night with approaching headlights illuminating the road" loading="lazy" />
            <div className="scene-photo-vignette" />
            <div className="photo-topline"><span><i /> NIGHT VISIBILITY / TWO-WHEELER SCENE</span><span>ILLUSTRATIVE DEMO</span></div>
            <div className={`photo-risk-ring photo-risk-${activeScenario.id}`} aria-hidden="true"><i /><i /><span>{activeScenario.event}</span></div>
            <div className="photo-alert-card"><span className="photo-alert-icon"><Icon name={isCrash ? 'crash' : 'eye'} size={17} /></span><div><small>{activeScenario.severity.toUpperCase()} / SIMULATED</small><b>{activeScenario.alert}</b><p>{activeScenario.detail}</p></div></div>
          </div>

          <div className="road-console-footer">
            <div className="scene-metrics"><span><small>RISK SIGNAL</small><b>{activeScenario.severity.toUpperCase()}</b></span><span><small>ALERT PATH</small><b>CONNECTED / PREVIEW</b></span><span><small>RESPONSE FLOW</small><b>{isCrash ? 'INCIDENT' : 'STANDBY'}</b></span></div>
            <div className="scene-footer-actions"><span className="scene-disclaimer">Illustrative simulation · No live data</span><button className="scene-replay" type="button" onClick={() => { setReplayCount(replayCount + 1); setPaused(false); }}><Icon name="radar" size={15} /> Replay scene</button></div>
          </div>
        </div>
        <p className="showcase-footnote"><Icon name="sparkle" size={14} /> The road photo is illustrative. Scenario alerts are simulated and do not use live vehicle sensors or send real alerts. <a href="https://unsplash.com/es/fotos/motociclista-en-una-calle-oscura-de-la-ciudad-por-la-noche-E2OEJ-HNRVc" target="_blank" rel="noreferrer">Photo: Felix Yu / Unsplash</a></p>
      </div>
    </section>
  );
}

function TrafficMap({ activeScenario, onSelectScenario }) {
  return (
    <div className="map-panel">
      <div className="map-topbar">
        <div className="map-heading"><span className="map-icon"><Icon name="radar" size={19} /></span><div><b>Road activity</b><small>Illustrative city view</small></div></div>
        <span className="demo-badge"><i /> DEMO DATA</span>
      </div>
      <div className="map-canvas">
        <svg className="map-drawing" viewBox="0 0 720 420" preserveAspectRatio="xMidYMid slice" aria-label="Illustrative map with a highlighted route and simulated road events">
          <rect width="720" height="420" fill="#e9eddf" />
          <g fill="#d9e4ce">
            <rect x="35" y="41" width="103" height="58" rx="13" /><rect x="162" y="37" width="65" height="81" rx="12" />
            <rect x="298" y="42" width="94" height="52" rx="12" /><rect x="529" y="35" width="121" height="60" rx="13" />
            <rect x="39" y="281" width="109" height="73" rx="13" /><rect x="194" y="312" width="79" height="62" rx="12" />
            <rect x="451" y="290" width="79" height="70" rx="13" /><rect x="584" y="281" width="96" height="60" rx="12" />
            <circle cx="575" cy="190" r="34" /><circle cx="179" cy="208" r="27" /><circle cx="402" cy="337" r="21" />
          </g>
          <g fill="#dae2d4" stroke="#ccd5c7" strokeWidth="1">
            <rect x="52" y="137" width="47" height="34" rx="5" /><rect x="256" y="37" width="25" height="46" rx="5" />
            <rect x="453" y="52" width="47" height="30" rx="5" /><rect x="551" y="112" width="46" height="32" rx="5" />
            <rect x="91" y="324" width="38" height="20" rx="4" /><rect x="554" y="319" width="37" height="32" rx="5" />
          </g>
          <g fill="none" stroke="#fbfcf7" strokeWidth="24">
            <path d="M-20 219h760" /><path d="M369-20v467" /><path d="m-20 80 760 265" /><path d="m90 440 541-460" />
          </g>
          <g fill="none" stroke="#cbd3c7" strokeWidth="1.5">
            <path d="M-20 219h760" /><path d="M369-20v467" /><path d="m-20 80 760 265" /><path d="m90 440 541-460" />
          </g>
          <path d="M115 220c98-11 177 11 249-2 73-14 139-11 247-1" fill="none" stroke="#7a9d66" strokeWidth="5" strokeLinecap="round" strokeDasharray="9 8" />
          <path d="M115 220c98-11 177 11 249-2 73-14 139-11 247-1" fill="none" stroke="#f9fff0" strokeWidth="1" />
          <g className="map-vehicle" transform="translate(258 203)"><rect width="22" height="12" rx="4" fill="#23493b" /><rect x="4" y="2" width="14" height="4" rx="2" fill="#c7f36b" /></g>
          <g className="map-vehicle map-vehicle-alt" transform="translate(479 214)"><rect width="22" height="12" rx="4" fill="#23493b" /><rect x="4" y="2" width="14" height="4" rx="2" fill="#c7f36b" /></g>
          <g transform="translate(371 215)">
            <circle r="24" fill="#c7f36b" fillOpacity=".24" /><circle r="9" fill="#284d3c" stroke="#fff" strokeWidth="3" />
          </g>
          <g transform="translate(539 259)">
            <circle r="14" fill="#f4b16d" fillOpacity=".27" /><circle r="7" fill="#f3a45e" stroke="#fff" strokeWidth="2" />
          </g>
          <g transform="translate(208 116)">
            <path d="M0-11 10 7H-10L0-11Z" fill="#d7774f" stroke="#fff" strokeWidth="2" /><path d="M0-5v5m0 3h.01" stroke="#fff" strokeWidth="1.5" />
          </g>
          <g transform="translate(556 119)">
            <circle r="11" fill="#d6e3cd" stroke="#fff" strokeWidth="2" /><path d="M-5 0h10m-5-5v10" stroke="#42654b" strokeWidth="2" />
          </g>
          <g fill="#73836d" fontSize="10" fontFamily="sans-serif" letterSpacing="1.1">
            <text x="302" y="185">NORTH LOOP</text><text x="383" y="90" transform="rotate(90 383 90)">RIVER ROAD</text>
            <text x="62" y="270">CENTRAL DISTRICT</text><text x="522" y="303">EAST GATE</text>
          </g>
        </svg>
        <div className="map-label map-label-risk"><i /> {activeScenario.event}</div>
        <div className="map-zoom" aria-hidden="true"><span>+</span><span>−</span></div>
        <div className="map-status"><span className="map-status-icon"><Icon name={activeScenario.id === 'crash' ? 'crash' : 'warning'} size={15} /></span><div><b>{activeScenario.alert}</b><small>{activeScenario.detail}</small></div><span className="map-status-level">{activeScenario.severity}</span></div>
      </div>
      <div className="map-legend">
        <span><i className="legend-dot legend-green" /> Sample route</span>
        <span><i className="legend-dot legend-amber" /> Simulated event</span>
        <button className="text-link" type="button" onClick={() => onSelectScenario(null)}>Reset view <Icon name="arrow" size={15} /></button>
      </div>
    </div>
  );
}

function SimulatorRoad({ activeScenario }) {
  const isCrash = activeScenario.id === 'crash';
  const isBlindspot = activeScenario.id === 'blindspot';
  const isHazard = activeScenario.id === 'hazard';

  return (
    <div className={`sim-road sim-road-${activeScenario.id}`}>
      <div className="sim-city sim-city-left"><i /><i /><i /></div>
      <div className="sim-city sim-city-right"><i /><i /><i /></div>
      <div className="sim-horizon"><span /><span /><span /></div>
      <div className="sim-road-surface"><i /><i /><i /><i /><i /></div>
      <div className={`sim-lanes ${activeScenario.id}`}><i /><i /><i /></div>
      <div className="sim-alert-zone"><span>{activeScenario.event}</span></div>
      {!isHazard && (
        <div className="sim-car sim-car-front">
          <span className="car-windshield" /><span className="car-lamp car-lamp-left" /><span className="car-lamp car-lamp-right" />
          {isCrash && <span className="crash-spark">!</span>}
        </div>
      )}
      {isHazard && <div className="sim-hazard-object"><Icon name="warning" size={23} /></div>}
      {isBlindspot && <div className="sim-car sim-car-bike"><span className="bike-dot bike-one" /><span className="bike-dot bike-two" /><span className="bike-frame" /></div>}
      <div className="sim-car sim-car-near">
        <span className="car-windshield" /><span className="car-lamp car-lamp-left" /><span className="car-lamp car-lamp-right" />
      </div>
      <div className="sim-car sim-car-far">
        <span className="car-windshield" /><span className="car-lamp car-lamp-left" /><span className="car-lamp car-lamp-right" />
      </div>
      <div className="sim-road-caption"><span className="sim-caption-dot" /> SCENARIO ACTIVE <span className="sim-caption-separator">/</span> {activeScenario.title.toUpperCase()}</div>
    </div>
  );
}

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

function PrototypeGallery() {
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

function App() {
  const [activeScenario, setActiveScenario] = useState(scenarios[0]);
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

  function chooseScenario(scenario) {
    const selectedScenario = scenario ?? scenarios[0];
    setActiveScenario(selectedScenario);
  }

  const navGroups = [
    {
      label: 'Product',
      links: [['About TRIKALA', '#about'], ['How it works', '#how-it-works'], ['Technology', '#technology']],
    },
    {
      label: 'Solutions',
      links: [['Accident prevention', '#features'], ['Emergency response', '#emergency-response']],
    },
    { label: 'Live traffic', href: '#live-traffic' },
    {
      label: 'Resources',
      links: [['Interactive demo', '#simulator'], ['Android app', '#app']],
    },
    {
      label: 'Company',
      links: [['Our team', '#team'], ['Our vision', '#approach']],
    },
  ];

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
                  {group.links.map(([label, href]) => <a key={label} href={href} tabIndex={openNavGroup === group.label ? 0 : -1} onClick={closeNavigation}>{label}</a>)}
                </div>
              </div>
            ) : <a className="nav-direct-link" key={group.label} href={group.href} onClick={closeNavigation}>{group.label}</a>)}
          </nav>
          <div className="header-actions">
            <a className="header-app-link" href="#app" onClick={closeNavigation}>Android app</a>
            <a className="header-cta" href="#simulator" onClick={closeNavigation}>Launch live demo <Icon name="arrow" size={15} /></a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero section-dark" id="home">
          <HeroConfetti />
          <div className="hero-grid page-wrap">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> INTELLIGENT ROAD SAFETY · BUILT FOR EVERY JOURNEY</div>
              <h1>Every second matters.<br /><span className="hero-heading-light">Every life counts.</span></h1>
              <p className="hero-description">A smarter approach to road safety—helping people spot risk sooner, stay aware together, and get the right response moving when it matters most.</p>
              <div className="hero-actions">
                <a className="button button-lime" href="#simulator">Explore the demo <Icon name="arrow" size={17} /></a>
                <a className="button button-outline" href="#how-it-works">How TRIKALA works</a>
              </div>
              <div className="hero-highlights">
                <span>EARLY RISK AWARENESS</span><i />
                <span>CONNECTED SAFETY</span><i />
                <span>FASTER RESPONSE</span>
              </div>
            </div>
          </div>
          <div className="hero-bottom page-wrap"><span>ANDROID ROAD-SAFETY PROJECT</span><span>PREVENT <i /> PROTECT <i /> RESPOND</span></div>
        </section>

        <RoadSafetyShowcase activeScenario={activeScenario} onSelectScenario={chooseScenario} />

        <section className="problem-section section-pad" id="about">
          <div className="page-wrap">
            <div className="section-heading problem-heading">
              <div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> THE REALITY ON OUR ROADS</div><h2>One accident changes everything.<br /><span>Prevention can change the outcome.</span></h2></div>
              <p>Sudden braking, hidden hazards, blind spots, and delayed help all make an ordinary journey more dangerous. TRIKALA brings these moments into focus—and imagines a better way to respond.</p>
            </div>
            <div className="problem-grid">
              {problems.map((problem) => (
                <article className="problem-card" key={problem.label}>
                  <div className="card-icon"><Icon name={problem.icon} size={20} /></div>
                  <span className="card-kicker">{problem.label}</span>
                  <h3>{problem.title}</h3>
                  <p>{problem.text}</p>
                  <span className="card-arrow"><Icon name="arrowUp" size={17} /></span>
                </article>
              ))}
            </div>
            <div className="section-note"><span className="note-mark">!</span><p>Road safety should not depend on one person noticing danger at exactly the right moment.</p></div>
          </div>
        </section>

        <section className="pillars-section section-pad" id="approach">
          <div className="page-wrap">
            <div className="center-heading">
              <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> ONE PLATFORM. THREE LAYERS.</div>
              <h2>From awareness<br />to action.</h2>
              <p>One connected idea for what happens before, around, and after a road incident.</p>
            </div>
            <div className="pillar-grid">
              <article className="pillar-card pillar-prevent"><span className="pillar-index">01 / PREVENT</span><div className="pillar-symbol"><Icon name="radar" size={28} /></div><h3>See risk<br />before impact.</h3><p>Recognise a changing road situation early enough for awareness to make a difference.</p><a href="#simulator">Explore risk scenarios <Icon name="arrow" size={16} /></a></article>
              <article className="pillar-card pillar-protect"><span className="pillar-index">02 / PROTECT</span><div className="pillar-symbol"><Icon name="wifi" size={28} /></div><h3>Keep road users<br />in the loop.</h3><p>Imagine timely safety alerts that reach beyond what a driver can see in the moment.</p><a href="#live-traffic">View road activity <Icon name="arrow" size={16} /></a></article>
              <article className="pillar-card pillar-respond"><span className="pillar-index">03 / RESPOND</span><div className="pillar-symbol"><Icon name="heart" size={28} /></div><h3>Make the next<br />step count.</h3><p>Bring incident context and emergency coordination into one clear response journey.</p><a href="#how-it-works">See the response flow <Icon name="arrow" size={16} /></a></article>
            </div>
          </div>
        </section>

        <section className="features-section section-dark section-pad" id="features">
          <div className="page-wrap">
            <div className="section-heading features-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> DESIGNED FOR THE JOURNEY</div><h2>More awareness.<br /><span>More time to act.</span></h2></div>
              <p>Explore the building blocks of a safer journey—from road awareness and timely alerts to incident response.</p>
            </div>
            <div className="features-grid">
              {features.map((feature, index) => (
                <article className="feature-card" key={feature.tag} id={feature.tag === 'INCIDENT RESPONSE' ? 'emergency-response' : undefined}>
                  <div className="feature-top"><span className="feature-icon"><Icon name={feature.icon} size={21} /></span><span className="feature-number">0{index + 1}</span></div>
                  <span className="feature-tag">{feature.tag}</span><h3>{feature.title}</h3><p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="traffic-section section-pad" id="live-traffic">
          <div className="page-wrap traffic-layout">
            <div className="traffic-copy">
              <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> A CONNECTED VIEW OF THE ROAD</div>
              <h2>See the road<br />before you<br /><span>reach it.</span></h2>
              <p>An interactive preview of how road activity, incident alerts, and route context could come together in one place.</p>
              <div className="traffic-list">
                <span><Icon name="check" size={17} /> A sample route and vehicle markers</span>
                <span><Icon name="check" size={17} /> A changing incident preview</span>
                <span><Icon name="check" size={17} /> Nearby road context at a glance</span>
              </div>
              <p className="fine-print"><Icon name="sparkle" size={14} /> All map activity here is illustrative—not a live traffic feed.</p>
              <a className="button button-dark" href="#simulator">Try a road scenario <Icon name="arrow" size={17} /></a>
            </div>
            <TrafficMap activeScenario={activeScenario} onSelectScenario={chooseScenario} />
          </div>
        </section>

        <section className="steps-section section-light section-pad" id="how-it-works">
          <div className="page-wrap">
            <div className="center-heading">
              <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> FROM SIGNAL TO SUPPORT</div>
              <h2>From detection<br />to protection in seconds.</h2>
              <p>A simple view of how a connected road-safety journey could work.</p>
            </div>
            <div className="steps-track">
              {steps.map(([number, title, description]) => (
                <article className="step-card" key={number}>
                  <div className="step-number">{number}<span><Icon name="arrowUp" size={13} /></span></div>
                  <h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
            <div className="steps-caption"><span><i /> A CONCEPTUAL RESPONSE FLOW</span><span>Detection and notifications depend on available signals and integrations.</span></div>
          </div>
        </section>

        <PrototypeGallery />

        <section className="technology-section section-pad" id="technology">
          <div className="page-wrap technology-layout">
            <div className="technology-copy">
              <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> BUILT ON A REAL PROJECT</div>
              <h2>A working foundation.<br /><span>A bigger road ahead.</span></h2>
              <p>TRIKALA includes an Android app built with Java and AndroidX. This website adds a browser-based concept demo; the map and safety scenarios shown here are simulated.</p>
              <a className="text-link text-link-dark" href="#app">Explore the Android app <Icon name="arrow" size={16} /></a>
            </div>
            <div className="technology-cards">
              <article className="technology-card"><span className="technology-card-index">01 / IN THE PROJECT</span><div className="technology-card-title"><span className="tech-icon"><Icon name="car" size={19} /></span><h3>Android application</h3></div><p>Java · AndroidX · AppCompat</p><div className="tech-chips"><span>Live traffic screen</span><span>Pedestrian guard</span><span>Safety actions</span></div></article>
              <article className="technology-card technology-roadmap"><span className="technology-card-index">02 / SIMULATED OR FUTURE INTEGRATION</span><div className="technology-card-title"><span className="tech-icon"><Icon name="radar" size={19} /></span><h3>Connected safety network</h3></div><p>Concepts shown in this demo—not connected to live feeds or emergency services.</p><div className="tech-chips"><span>Live traffic feeds</span><span>Crash detection</span><span>Vehicle-to-vehicle alerts</span></div></article>
              <div className="technology-flow"><span>ROAD SIGNALS</span><Icon name="arrow" size={17} /><span>SAFETY CONTEXT</span><Icon name="arrow" size={17} /><span>RESPONSE</span><small>Illustrative architecture</small></div>
            </div>
          </div>
          <div className="page-wrap privacy-note"><span><Icon name="shield" size={18} /></span><p><b>Safety starts with trust.</b> Connected services, real-time data, and incident notifications should be clearly consented to and responsibly protected.</p></div>
        </section>

        <section className="impact-section section-light section-pad">
          <div className="page-wrap impact-layout">
            <div className="impact-copy"><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> A BIGGER VISION FOR EVERY JOURNEY</div><h2>Make every<br />road a <span>safer road.</span></h2><p>TRIKALA imagines what becomes possible when road users, useful information, and faster emergency coordination are part of the same safety ecosystem.</p><a className="text-link text-link-dark" href="#team">Meet the people behind the idea <Icon name="arrow" size={16} /></a></div>
            <div className="impact-wheel" aria-label="Road safety ecosystem for riders, drivers, pedestrians, and emergency teams">
              <div className="wheel-orbit wheel-orbit-one" /><div className="wheel-orbit wheel-orbit-two" /><div className="wheel-center"><span className="brand-mark"><span /></span><b>TRIKALA</b><small>SAFETY NETWORK</small></div>
              <div className="wheel-node node-riders"><Icon name="car" size={17} /><span>Riders</span></div>
              <div className="wheel-node node-drivers"><Icon name="car" size={17} /><span>Drivers</span></div>
              <div className="wheel-node node-pedestrians"><Icon name="shield" size={17} /><span>Pedestrians</span></div>
              <div className="wheel-node node-responders"><Icon name="heart" size={17} /><span>Response teams</span></div>
              <span className="wheel-dot wheel-dot-one" /><span className="wheel-dot wheel-dot-two" /><span className="wheel-dot wheel-dot-three" />
            </div>
          </div>
        </section>

        <section className="team-section section-pad" id="team">
          <div className="page-wrap team-layout">
            <div className="team-heading"><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> PEOPLE FIRST. ALWAYS.</div><h2>Built by innovators.<br /><span>Driven by safety.</span></h2></div>
            <div className="team-message"><span className="quote-mark">“</span><blockquote>We believe road safety should not depend only on a driver's reaction. By combining intelligent technology, connected vehicles and faster emergency coordination, we aim to make every journey safer.</blockquote><span className="team-attribution">THE TRIKALA TEAM <i /> A SHARED MISSION</span></div>
          </div>
        </section>

        <section className="app-section section-dark" id="app">
          <div className="page-wrap app-layout">
            <div className="app-copy"><div className="eyebrow"><span className="eyebrow-line" /> ON THE ROAD WITH TRIKALA</div><h2>Safety belongs<br />in your <span>everyday.</span></h2><p>The Android app is the starting point: a mobile home for road awareness, pedestrian safety, and practical safety actions.</p><a className="button button-lime" href="#technology">See what's in the project <Icon name="arrow" size={17} /></a><small>Android application · Java · AndroidX</small></div>
            <div className="phone-wrap" aria-label="Illustrative TRIKALA mobile app interface">
              <div className="phone-device"><div className="phone-notch" /><div className="phone-status"><span>9:41</span><span>●●● ◒</span></div><div className="phone-brand"><span className="brand-mark"><span /></span><b>TRIKALA<span>.</span></b><span className="phone-avatar">A</span></div><div className="phone-greeting"><small>YOUR JOURNEY, IN VIEW</small><b>Good morning.</b><span>Stay aware out there.</span></div><div className="phone-map"><svg viewBox="0 0 230 105" aria-hidden="true"><rect width="230" height="105" rx="12" fill="#edf1e6" /><path d="M-10 70 90 21l67 22 93-54M45 115 120 5M155 120l-3-120" fill="none" stroke="#fff" strokeWidth="14" /><path d="M4 72 92 29l68 21 74-35" fill="none" stroke="#78976b" strokeWidth="3" strokeDasharray="5 4" /><circle cx="124" cy="43" r="7" fill="#243f35" stroke="#fff" strokeWidth="3" /><circle cx="190" cy="28" r="5" fill="#f0a86b" stroke="#fff" strokeWidth="2" /></svg><span className="phone-map-tag"><i /> ROUTE VIEW</span></div><div className="phone-card"><span className="phone-card-icon"><Icon name="shield" size={16} /></span><div><small>SAFETY CHECK</small><b>You're good to go</b></div><Icon name="arrowUp" size={15} /></div><div className="phone-card phone-card-green"><span className="phone-card-icon"><Icon name="eye" size={16} /></span><div><small>PEDESTRIAN GUARD</small><b>Stay alert while crossing</b></div><Icon name="arrowUp" size={15} /></div><div className="phone-tabs"><span className="phone-tab-active"><Icon name="radar" size={17} /> Home</span><span><Icon name="pin" size={17} /> Traffic</span><span><Icon name="shield" size={17} /> Safety</span></div></div>
              <div className="phone-float phone-float-top"><span className="phone-float-icon"><Icon name="bell" size={16} /></span><div><b>Safety in focus</b><small>Built for real journeys</small></div></div>
              <div className="phone-float phone-float-bottom"><span className="phone-float-number">01</span><span>DESIGNED TO<br />KEEP YOU AWARE</span></div>
            </div>
          </div>
        </section>

        <section className="final-cta section-pad">
          <div className="page-wrap final-cta-inner"><div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> JOIN THE ROAD SAFETY REVOLUTION</div><h2>The future of safer roads<br />starts <span>here.</span></h2><p>Explore the project. Try a simulated road event. See how TRIKALA imagines a safer journey for everyone.</p><div className="final-actions"><a className="button button-dark" href="#simulator">Try the interactive demo <Icon name="arrow" size={17} /></a><a className="text-link text-link-dark" href="#technology">Explore the project <Icon name="arrowUp" size={15} /></a></div></div><div className="final-emblem"><div className="emblem-orbit emblem-orbit-one" /><div className="emblem-orbit emblem-orbit-two" /><span className="brand-mark"><span /></span><i className="emblem-dot" /></div></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-wrap">
          <div className="footer-top-grid">
            <div className="footer-lead">
              <div className="footer-lead-title"><Brand footer /><span>Every journey, safer.</span></div>
              <p>An intelligent road-safety project focused on protecting two-wheeler riders and pedestrians through better awareness, safer crossings, and faster response.</p>
            </div>
            <div className="footer-column"><h2>EXPLORE TRIKALA</h2><a href="#about">About the project</a><a href="#safety-preview">Road-safety showcase</a><a href="#live-traffic">Live traffic preview</a><a href="#technology">Technology</a></div>
            <div className="footer-column"><h2>EXPERIENCE</h2><a href="#features">Accident prevention</a><a href="#emergency-response">Emergency response</a><a href="#simulator">Interactive simulator</a><a href="#app">Android app</a></div>
            <div className="footer-column"><h2>THE PROJECT</h2><a href="#how-it-works">How it works</a><a href="#team">Our team</a><a href="#approach">Our vision</a><a href="https://github.com/laxmangaidhankar/trikala" target="_blank" rel="noreferrer">GitHub repository <Icon name="arrowUp" size={13} /></a></div>
          </div>
          <div className="footer-wordmark" aria-label="TRIKALA">TRIKALA<span>.</span></div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} TRIKALA · INTELLIGENT ROAD SAFETY.</span>
            <div className="footer-bottom-links"><a href="#technology">PROJECT DETAILS</a><a href="https://github.com/laxmangaidhankar/trikala" target="_blank" rel="noreferrer">GITHUB REPOSITORY <Icon name="arrowUp" size={12} /></a><a href="#home">BACK TO TOP ↑</a></div>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
