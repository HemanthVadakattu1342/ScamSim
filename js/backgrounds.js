/* ==========================================================================
   SCAMSIM — Illustrated 2D Environments (Animated SVGs)
   ========================================================================== */

window.ScamBackgrounds = (function () {
  let renderCount = 0;

  function scopeSvgIds(markup) {
    const prefix = `scam-bg-${renderCount++}`;
    const replacements = new Map();
    const scopedMarkup = markup.replace(/\bid="([^"]+)"/g, (match, id) => {
      const uniqueId = `${prefix}-${id}`;
      replacements.set(id, uniqueId);
      return `id="${uniqueId}"`;
    });
    return scopedMarkup.replace(/url\(#([^)]+)\)/g, (match, id) => `url(#${replacements.get(id) || id})`);
  }

  function bedroom() {
    return `
      <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bedWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fef3c7"/>
            <stop offset="100%" stop-color="#fde68a"/>
          </linearGradient>
          <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(251,191,36,0.48)"/>
            <stop offset="100%" stop-color="rgba(251,191,36,0)"/>
          </radialGradient>
        </defs>

        <!-- Wall & Floor -->
        <rect width="1280" height="530" fill="url(#bedWall)"/>
        <rect y="530" width="1280" height="190" fill="#d97706" opacity="0.22"/>
        <rect y="530" width="1280" height="190" fill="#92400e" opacity="0.18"/>
        <rect y="524" width="1280" height="12" fill="#b45309" opacity="0.45"/>

        <!-- Window with Animated Clouds -->
        <rect x="780" y="74" width="320" height="240" rx="14" fill="#78350f"/>
        <rect x="794" y="88" width="292" height="212" rx="8" fill="url(#skyDay)"/>
        <g class="bg-cloud">
          <ellipse cx="860" cy="145" rx="44" ry="18" fill="#ffffff" opacity="0.9"/>
          <ellipse cx="885" cy="136" rx="28" ry="16" fill="#ffffff" opacity="0.9"/>
        </g>
        <g class="bg-cloud-slow">
          <ellipse cx="1010" cy="185" rx="38" ry="15" fill="#ffffff" opacity="0.85"/>
        </g>
        <!-- Window Crossbars -->
        <rect x="936" y="88" width="8" height="212" fill="#78350f"/>
        <rect x="794" y="190" width="292" height="8" fill="#78350f"/>
        <!-- Sunbeam -->
        <polygon points="794,300 1086,300 1220,560 660,560" fill="rgba(255,255,255,0.22)"/>

        <!-- Wall Poster & Bookshelf -->
        <rect x="115" y="92" width="145" height="195" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="5"/>
        <circle cx="187" cy="175" r="44" fill="#0d9488"/>
        <text x="187" y="182" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">CODE</text>
        <rect x="142" y="238" width="90" height="10" rx="5" fill="#38bdf8"/>

        <!-- Shelf -->
        <rect x="330" y="170" width="250" height="16" rx="6" fill="#78350f"/>
        <rect x="348" y="114" width="24" height="56" rx="3" fill="#2563eb"/>
        <rect x="376" y="124" width="20" height="46" rx="3" fill="#dc2626"/>
        <rect x="400" y="110" width="26" height="60" rx="3" fill="#059669"/>
        <circle cx="515" cy="150" r="20" fill="#0f766e"/>

        <!-- Bed on Left -->
        <rect x="40" y="425" width="330" height="125" rx="14" fill="#1e3a8a"/>
        <rect x="55" y="405" width="95" height="36" rx="14" fill="#f8fafc"/>
        <rect x="40" y="470" width="330" height="80" rx="10" fill="#3b82f6"/>

        <!-- Study Desk on Right -->
        <rect x="700" y="415" width="520" height="24" rx="8" fill="#78350f"/>
        <rect x="735" y="439" width="26" height="135" fill="#451a03"/>
        <rect x="1160" y="439" width="26" height="135" fill="#451a03"/>

        <!-- Desk Lamp + Glow -->
        <circle cx="1110" cy="315" r="88" fill="url(#lampGlow)" class="bg-pulse"/>
        <rect x="1102" y="340" width="12" height="75" fill="#334155"/>
        <polygon points="1072,340 1146,340 1130,300 1088,300" fill="#f59e0b"/>

        <!-- Laptop on Desk -->
        <polygon points="845,415 995,415 975,330 825,330" fill="#1e293b"/>
        <polygon points="854,407 984,407 967,338 837,338" fill="#38bdf8" class="bg-pulse"/>
        <rect x="835" y="410" width="175" height="8" rx="4" fill="#475569"/>

        <!-- Phone resting on desk -->
        <rect x="1028" y="403" width="46" height="12" rx="4" fill="#0f172a"/>
        <rect x="1034" y="405" width="34" height="4" rx="2" fill="#2dd4bf" class="bg-pulse"/>
      </svg>
    `;
  }

  function campus() {
    return `
      <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="campusSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="65%" stop-color="#bae6fd"/>
            <stop offset="100%" stop-color="#e0f2fe"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="520" fill="url(#campusSky)"/>
        <circle cx="1090" cy="115" r="52" fill="#fde047" opacity="0.9"/>
        <g class="bg-cloud">
          <ellipse cx="260" cy="120" rx="68" ry="24" fill="#ffffff" opacity="0.88"/>
          <ellipse cx="305" cy="110" rx="42" ry="22" fill="#ffffff" opacity="0.88"/>
        </g>
        <g class="bg-cloud-slow">
          <ellipse cx="760" cy="150" rx="58" ry="20" fill="#ffffff" opacity="0.8"/>
        </g>

        <!-- Campus Academic Building -->
        <rect x="270" y="190" width="740" height="310" rx="8" fill="#b45309"/>
        <polygon points="240,195 640,115 1040,195" fill="#7c2d12"/>
        <rect x="570" y="340" width="140" height="160" fill="#1e293b"/>
        <rect x="595" y="218" width="90" height="52" rx="8" fill="#f8fafc"/>
        <text x="640" y="250" text-anchor="middle" font-size="18" font-weight="800" fill="#1e3a8a">CAMPUS</text>
        <!-- Windows -->
        <g fill="#bae6fd" stroke="#78350f" stroke-width="4">
          <rect x="320" y="235" width="75" height="65" rx="4"/>
          <rect x="430" y="235" width="75" height="65" rx="4"/>
          <rect x="775" y="235" width="75" height="65" rx="4"/>
          <rect x="885" y="235" width="75" height="65" rx="4"/>
        </g>

        <!-- Lawn & Walkway -->
        <rect y="495" width="1280" height="225" fill="#16a34a"/>
        <polygon points="520,495 760,495 940,720 340,720" fill="#cbd5e1"/>

        <!-- Swaying Trees -->
        <g class="bg-sway">
          <rect x="125" y="320" width="28" height="190" fill="#78350f"/>
          <circle cx="139" cy="270" r="82" fill="#15803d"/>
          <circle cx="102" cy="300" r="56" fill="#22c55e"/>
        </g>
        <g class="bg-sway">
          <rect x="1125" y="325" width="28" height="190" fill="#78350f"/>
          <circle cx="1139" cy="275" r="78" fill="#15803d"/>
          <circle cx="1172" cy="305" r="52" fill="#22c55e"/>
        </g>

        <!-- Campus Bench -->
        <rect x="830" y="495" width="180" height="18" rx="5" fill="#92400e"/>
        <rect x="850" y="513" width="14" height="36" fill="#451a03"/>
        <rect x="975" y="513" width="14" height="36" fill="#451a03"/>
      </svg>
    `;
  }

  function living_room() {
    return `
      <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lrWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e0f2fe"/>
            <stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="525" fill="url(#lrWall)"/>
        <rect y="525" width="1280" height="195" fill="#b45309" opacity="0.35"/>
        <rect y="520" width="1280" height="10" fill="#78350f" opacity="0.4"/>

        <!-- Framed Wall Art & Clock -->
        <rect x="440" y="110" width="210" height="135" rx="10" fill="#ffffff" stroke="#78350f" stroke-width="8"/>
        <circle cx="515" cy="175" r="34" fill="#f59e0b"/>
        <polygon points="510,220 570,145 625,220" fill="#0d9488"/>
        <circle cx="770" cy="155" r="42" fill="#ffffff" stroke="#334155" stroke-width="6"/>
        <line x1="770" y1="155" x2="770" y2="128" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
        <line x1="770" y1="155" x2="792" y2="155" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>

        <!-- Cozy Sofa -->
        <rect x="330" y="365" width="600" height="170" rx="26" fill="#0f766e"/>
        <rect x="365" y="435" width="530" height="80" rx="14" fill="#14b8a6"/>
        <rect x="395" y="385" width="90" height="65" rx="14" fill="#fbbf24"/>
        <rect x="780" y="385" width="90" height="65" rx="14" fill="#f97316"/>

        <!-- Indoor Plant -->
        <g class="bg-sway">
          <polygon points="145,455 215,455 202,535 158,535" fill="#c2410c"/>
          <ellipse cx="165" cy="400" rx="24" ry="60" fill="#16a34a" transform="rotate(-18 165 400)"/>
          <ellipse cx="195" cy="395" rx="24" ry="62" fill="#15803d" transform="rotate(16 195 395)"/>
          <ellipse cx="180" cy="375" rx="20" ry="65" fill="#22c55e"/>
        </g>

        <!-- Floor Lamp -->
        <rect x="1085" y="250" width="12" height="285" fill="#334155"/>
        <polygon points="1035,250 1148,250 1125,180 1058,180" fill="#fde047"/>
        <circle cx="1090" cy="245" r="95" fill="rgba(253,224,71,0.22)" class="bg-pulse"/>
      </svg>
    `;
  }

  function street() {
    return `
      <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="streetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#fef3c7"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="510" fill="url(#streetSky)"/>
        <g class="bg-cloud">
          <ellipse cx="320" cy="100" rx="64" ry="22" fill="#ffffff" opacity="0.9"/>
        </g>

        <!-- Shopfronts -->
        <rect x="80" y="210" width="380" height="300" fill="#f97316"/>
        <polygon points="60,210 480,210 460,260 80,260" fill="#dc2626"/>
        <rect x="130" y="290" width="280" height="150" rx="8" fill="#bae6fd" stroke="#ffffff" stroke-width="6"/>
        <rect x="175" y="220" width="190" height="32" rx="6" fill="#fef3c7"/>
        <text x="270" y="242" text-anchor="middle" font-size="17" font-weight="800" fill="#9a3412">CHAI &amp; SNACKS</text>

        <rect x="520" y="170" width="340" height="340" fill="#2563eb"/>
        <rect x="560" y="260" width="260" height="175" rx="8" fill="#e0f2fe" stroke="#ffffff" stroke-width="6"/>
        <rect x="585" y="195" width="210" height="38" rx="8" fill="#fbbf24"/>
        <text x="690" y="220" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">TECH MART</text>

        <rect x="910" y="225" width="310" height="285" fill="#0d9488"/>
        <rect x="955" y="295" width="220" height="145" rx="8" fill="#fefce8"/>

        <!-- Sidewalk & Road -->
        <rect y="505" width="1280" height="90" fill="#cbd5e1"/>
        <rect y="595" width="1280" height="125" fill="#334155"/>
        <rect x="120" y="652" width="130" height="12" rx="4" fill="#fde047"/>
        <rect x="420" y="652" width="130" height="12" rx="4" fill="#fde047"/>
        <rect x="720" y="652" width="130" height="12" rx="4" fill="#fde047"/>
        <rect x="1020" y="652" width="130" height="12" rx="4" fill="#fde047"/>
      </svg>
    `;
  }

  function cyber_room() {
    return `
      <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cyberBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="55%" stop-color="#1e1b4b"/>
            <stop offset="100%" stop-color="#0f3d4c"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#cyberBg)"/>

        <!-- Subtle Tech Grid -->
        <g stroke="rgba(56,189,248,0.14)" stroke-width="1.5">
          <line x1="0" y1="140" x2="1280" y2="140"/>
          <line x1="0" y1="280" x2="1280" y2="280"/>
          <line x1="0" y1="420" x2="1280" y2="420"/>
          <line x1="220" y1="0" x2="220" y2="720"/>
          <line x1="640" y1="0" x2="640" y2="720"/>
          <line x1="1060" y1="0" x2="1060" y2="720"/>
        </g>

        <!-- Glowing Cyber Shield Emblem -->
        <g class="bg-pulse" transform="translate(530, 80)">
          <circle cx="110" cy="110" r="105" fill="rgba(45,212,191,0.1)" stroke="rgba(45,212,191,0.45)" stroke-width="3"/>
          <path d="M110,40 L170,66 L170,122 Q170,168 110,192 Q50,168 50,122 L50,66 Z" fill="rgba(37,99,235,0.28)" stroke="#2dd4bf" stroke-width="4"/>
          <path d="M88,116 L104,132 L136,96" stroke="#2dd4bf" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- Dual Evidence Monitors on Back Wall -->
        <rect x="110" y="130" width="270" height="170" rx="12" fill="#020617" stroke="#38bdf8" stroke-width="3"/>
        <rect x="135" y="155" width="120" height="14" rx="4" fill="#38bdf8" opacity="0.8"/>
        <rect x="135" y="182" width="210" height="10" rx="4" fill="#64748b"/>
        <rect x="135" y="204" width="180" height="10" rx="4" fill="#64748b"/>
        <rect x="135" y="236" width="90" height="32" rx="6" fill="#dc2626" opacity="0.85"/>

        <rect x="900" y="130" width="270" height="170" rx="12" fill="#020617" stroke="#2dd4bf" stroke-width="3"/>
        <rect x="925" y="155" width="145" height="14" rx="4" fill="#2dd4bf" opacity="0.85"/>
        <circle cx="1035" cy="232" r="38" fill="none" stroke="#f59e0b" stroke-width="5" stroke-dasharray="14 8"/>

        <!-- Investigation Desk Floor -->
        <rect y="545" width="1280" height="175" fill="#020617" opacity="0.65"/>
        <rect y="542" width="1280" height="6" fill="#2dd4bf" opacity="0.45"/>
      </svg>
    `;
  }

  const MAP = { bedroom, campus, living_room, street, cyber_room };

  return {
    render(envId) {
      const fn = MAP[envId] || bedroom;
      return scopeSvgIds(fn());
    }
  };
})();
