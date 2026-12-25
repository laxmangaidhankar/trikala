import Icon from './Icon.jsx';

function HeroRoadScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <svg viewBox="0 0 1440 690" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="hero-hill" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#dcefd4" />
            <stop offset="1" stopColor="#c2dfb5" />
          </linearGradient>
          <linearGradient id="hero-road" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#36463d" />
            <stop offset="1" stopColor="#18392e" />
          </linearGradient>
          <linearGradient id="hero-shield" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#07563f" />
            <stop offset="1" stopColor="#103c30" />
          </linearGradient>
          <radialGradient id="hero-sun">
            <stop stopColor="#ffd35d" />
            <stop offset="1" stopColor="#ffac35" />
          </radialGradient>
        </defs>
        <path d="M0 506c174-59 302-62 461-13 147 46 202 3 337-50 169-67 373-73 642 8v239H0Z" fill="url(#hero-hill)" />
        <g className="hero-clouds" fill="#c5e3c6">
          <path d="M794 231c11-25 40-31 60-15 12-31 59-33 72 1 27-13 57 2 58 29H782c-1-7 4-12 12-15Z" />
          <path d="M1221 197c10-23 37-29 57-14 11-29 54-31 66 1 25-12 52 2 53 26h-187c-1-6 4-10 11-13Z" />
        </g>
        <circle className="hero-sun-disc" cx="1080" cy="225" r="50" fill="url(#hero-sun)" />
        <g className="hero-city" fill="#8fc5a8" opacity=".37">
          <path d="M629 493V376h31v117zm38 0V330h42v163zm49 0V405h26v88zm34 0V356h38v137zm45 0V402h30v91zm39 0V321h43v172zm53 0V380h29v113zm38 0V347h45v146zm52 0V405h31v88zm40 0V365h41v128zm49 0V318h36v175zm44 0V380h42v113zm52 0V343h33v150zm45 0V391h41v102zm50 0V348h33v145z" />
          <path d="M656 393h8v11h-8zm15 0h8v11h-8zm63-44h8v12h-8zm18 0h8v12h-8zm55 27h8v12h-8zm63-38h8v12h-8zm18 0h8v12h-8zm62 31h8v12h-8zm76-38h8v12h-8zm19 0h8v12h-8zm62 42h8v12h-8zm92-37h8v12h-8z" />
        </g>
        <path d="M0 552c130-42 206-24 307 3 111 29 161-1 254-39 135-55 246-65 386-54 172 14 305-40 493-76v304H0Z" fill="#5f9b4b" />
        <path d="M0 581c151-56 236-40 337-13 115 31 178-3 279-41 138-51 265-53 389-37 172 22 281-24 435-58v258H0Z" fill="#327947" />
        <path d="M0 635c147-71 231-43 328-19 129 32 184-17 296-58 136-50 241-41 366-23 154 23 286-9 450-47v202H0Z" fill="#24663f" />
        <g fill="#1f7044">
          <circle cx="32" cy="605" r="57" /><circle cx="89" cy="620" r="45" /><circle cx="141" cy="610" r="39" />
          <circle cx="694" cy="568" r="38" /><circle cx="735" cy="552" r="45" /><circle cx="780" cy="572" r="37" />
          <circle cx="1290" cy="541" r="53" /><circle cx="1354" cy="550" r="67" /><circle cx="1412" cy="531" r="73" />
        </g>
        <g fill="#38864d">
          <circle cx="16" cy="566" r="41" /><circle cx="76" cy="584" r="38" /><circle cx="126" cy="575" r="34" />
          <circle cx="713" cy="541" r="31" /><circle cx="762" cy="543" r="34" /><circle cx="1324" cy="502" r="42" /><circle cx="1393" cy="499" r="52" />
        </g>
        <path d="M280 690c216-112 399-185 580-190 218-7 349 36 580 137v53Z" fill="#e6e8d8" />
        <path d="M299 690c213-108 395-172 567-177 216-7 360 39 574 135v42Z" fill="url(#hero-road)" />
        <path d="M312 682c214-103 389-163 554-168 216-7 356 37 574 132" fill="none" stroke="#f4f2df" strokeWidth="4" />
        <path d="M338 690c222-111 395-164 535-169 228-8 384 39 567 125" fill="none" stroke="#87947c" strokeWidth="8" />
        <path d="M338 690c222-111 395-164 535-169 228-8 384 39 567 125" fill="none" stroke="#31473c" strokeWidth="3" />
        <path d="M741 690c96-74 183-119 282-143" fill="none" stroke="#f7f4df" strokeWidth="9" strokeDasharray="55 41" />
        <g transform="translate(1127 523) rotate(5)" className="hero-car">
          <path d="M8 30 16 10Q19 4 27 4h43q9 0 13 7l10 19 8 5v27H0V37Z" fill="#18352c" />
          <path d="m23 13-6 16h55L65 13q-2-4-8-4H31q-6 0-8 4Z" fill="#a8c3ad" />
          <path d="M4 43h92v12H4z" fill="#23493b" />
          <rect x="8" y="43" width="12" height="7" rx="2" fill="#f25f48" /><rect x="80" y="43" width="12" height="7" rx="2" fill="#f25f48" />
          <circle cx="20" cy="62" r="7" fill="#15241d" /><circle cx="80" cy="62" r="7" fill="#15241d" />
        </g>
        <g transform="translate(1312 451)">
          <path d="M0 0 43 73h-86Z" fill="#fff" stroke="#e34835" strokeWidth="7" strokeLinejoin="round" />
          <path d="M0 22v22m0 11v1" stroke="#25332a" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g className="hero-signal-rings" fill="none" stroke="#9ed0a8">
          <circle cx="1056" cy="266" r="155" opacity=".22" />
          <circle cx="1056" cy="266" r="177" opacity=".17" />
          <circle cx="1056" cy="266" r="198" opacity=".12" />
        </g>
        <g className="hero-shield-art">
          <path d="m1057 146 124 37-7 105c-5 67-49 113-117 154-68-41-112-87-117-154l-7-105Z" fill="url(#hero-shield)" />
          <path d="m1057 163 106 32-6 91c-4 55-38 93-100 131-62-38-96-76-100-131l-6-91Z" fill="#fff9df" />
          <path d="M997 327c20-23 35-42 51-68 15 22 26 36 44 47 10 6 19 6 28-3l27 25c-21 28-50 54-90 79-28-18-49-37-65-58Z" fill="#07563f" />
          <path d="M1050 306c11 16 22 27 37 37m-28-48c13 18 28 31 49 42m-72-26c8 12 16 21 28 31" fill="none" stroke="#fff7dc" strokeWidth="5" strokeDasharray="9 9" strokeLinecap="round" />
          <circle cx="1056" cy="232" r="39" fill="url(#hero-sun)" />
          <g fill="#07563f">
            <circle cx="1003" cy="228" r="11" /><path d="M988 246q15-12 30 0l8 29h-44Zm10 24h8l7 27h-8Zm-12 0h8l-8 27h-8Z" />
            <circle cx="1129" cy="236" r="9" /><path d="M1117 251q12-9 24 0l6 29h-36Zm4 27h7l-2 33h-7Zm9 0h7l8 31h-7Z" />
          </g>
          <g fill="none" stroke="#ff8a00" strokeWidth="11" strokeLinecap="round">
            <path d="M1003 130q53-41 106 0" />
            <path d="M1016 150q40-29 80 0" />
          </g>
          <circle cx="1056" cy="131" r="5" fill="#ff8a00" />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero section-dark" id="home">
      <HeroRoadScene />
      <div className="hero-grid page-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> INTELLIGENT ROAD SAFETY</div>
          <h1>Every second matters.<br /><span className="hero-heading-light">Every <em>life</em> counts.</span></h1>
          <p className="hero-description">A smarter approach to road safety—helping people spot risk sooner, stay aware together, and get the right response moving when it matters most.</p>
          <div className="hero-actions">
            <a className="button button-lime" href="#simulator"><span className="hero-play">▶</span> Explore the demo <Icon name="arrow" size={17} /></a>
            <a className="button button-outline" href="#how-it-works"><span className="hero-play hero-play-outline">▶</span> How TRIKALA works</a>
          </div>
          <div className="hero-highlights">
            <span><Icon name="shield" size={22} />Early risk<br />awareness</span>
            <span><Icon name="wifi" size={22} />Connected<br />safety</span>
            <span><Icon name="bolt" size={22} />Faster response</span>
          </div>
        </div>
      </div>
    </section>
  );
}
