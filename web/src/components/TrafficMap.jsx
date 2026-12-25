import Icon from './Icon.jsx';

export default function TrafficMap({ activeScenario, onSelectScenario }) {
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
