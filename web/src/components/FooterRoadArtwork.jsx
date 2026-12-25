export default function FooterRoadArtwork() {
  return (
    <div className="footer-road-scene" aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="footer-meadow" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#cce99b" />
            <stop offset="1" stopColor="#8fc65d" />
          </linearGradient>
          <linearGradient id="footer-asphalt" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#46534c" />
            <stop offset="1" stopColor="#263b31" />
          </linearGradient>
        </defs>
        <rect width="1440" height="120" fill="url(#footer-meadow)" />
        <path d="M0 40c113-27 169-3 254 4 113 9 184-23 294-14 120 10 180 29 306 15 131-15 204-39 339-23 104 13 167 28 247 9v89H0Z" fill="#88bd59" />
        <path d="M0 54c87-29 146-26 202-15 59 12 92 14 138 2 62-16 105-24 159-12v42H0Zm936-23c83-18 136-12 186 2 61 18 119 18 178-3 60-21 98-15 140-2v43H936Z" fill="#377c3e" />
        <g fill="#17623c">
          <circle cx="29" cy="45" r="28" /><circle cx="66" cy="35" r="30" /><circle cx="112" cy="45" r="27" /><circle cx="153" cy="37" r="29" /><circle cx="197" cy="45" r="26" />
          <circle cx="1240" cy="42" r="28" /><circle cx="1280" cy="35" r="32" /><circle cx="1328" cy="45" r="27" /><circle cx="1372" cy="34" r="32" /><circle cx="1417" cy="43" r="30" />
        </g>
        <g fill="#2e8849">
          <circle cx="15" cy="29" r="22" /><circle cx="91" cy="25" r="24" /><circle cx="173" cy="28" r="22" />
          <circle cx="1261" cy="25" r="23" /><circle cx="1350" cy="25" r="24" /><circle cx="1430" cy="24" r="23" />
        </g>
        <path d="M0 120 540 25q180-21 360 0l540 95Z" fill="#f4f1dd" />
        <path d="M0 120 555 30q165-17 330 0l555 90Z" fill="url(#footer-asphalt)" />
        <path d="M0 120 555 30q165-17 330 0l555 90" fill="none" stroke="#f9f7e9" strokeWidth="3" />
        <path d="M720 32v12m0 9v9m0 12v10m0 12v9" fill="none" stroke="#fffdf0" strokeWidth="4" strokeLinecap="round" strokeDasharray="11 8" />
      </svg>
    </div>
  );
}
