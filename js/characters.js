/* ==========================================================================
   SCAMSIM — Consistent 2D Cartoon Character System (Customizable Alex Outfit)
   ========================================================================== */

window.ScamCharacters = (function () {
  const OUTFIT_COLORS = [
    { id: 'teal', label: 'Teal', main: '#0d9488', dark: '#0f766e', line: '#115e59' },
    { id: 'indigo', label: 'Indigo', main: '#4f46e5', dark: '#4338ca', line: '#312e81' },
    { id: 'coral', label: 'Coral', main: '#f97316', dark: '#ea580c', line: '#9a3412' },
    { id: 'emerald', label: 'Emerald', main: '#16a34a', dark: '#15803d', line: '#14532d' },
    { id: 'berry', label: 'Berry', main: '#db2777', dark: '#be185d', line: '#831843' },
    { id: 'gold', label: 'Mustard', main: '#eab308', dark: '#ca8a04', line: '#854d0e' }
  ];

  let activeOutfit = OUTFIT_COLORS[0];

  const META = {
    alex: { name: 'Alex', teName: 'అలెక్స్', role: 'Student', teRole: 'విద్యార్థి', color: '#38bdf8' },
    maya: { name: 'Maya', teName: 'మాయ', role: 'Friend', teRole: 'స్నేహితురాలు', color: '#f59e0b' },
    mentor: { name: 'Cyber Mentor', teName: 'సైబర్ మెంటర్', role: 'Guide', teRole: 'గైడ్', color: '#2dd4bf' },
    narrator: { name: 'Story', teName: 'కథ', role: 'Narrator', teRole: 'కథకుడు', color: '#94a3b8' }
  };

  function getMeta(id, lang = 'en') {
    const m = META[id] || META.narrator;
    return {
      name: lang === 'te' ? (m.teName || m.name) : m.name,
      role: lang === 'te' ? (m.teRole || m.role) : m.role,
      color: m.color
    };
  }

  function setAlexOutfit(outfitId) {
    const found = OUTFIT_COLORS.find((o) => o.id === outfitId);
    if (found) activeOutfit = found;
  }

  function getOutfitColors() {
    return OUTFIT_COLORS;
  }

  function getActiveOutfit() {
    return activeOutfit;
  }

  function renderBrows(state, baseColor) {
    if (state === 'worried' || state === 'confused') {
      return `
        <path d="M98,94 Q108,89 117,95" stroke="${baseColor}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M143,95 Q152,88 162,92" stroke="${baseColor}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      `;
    }
    if (state === 'surprised' || state === 'shocked') {
      return `
        <path d="M97,87 Q108,80 119,86" stroke="${baseColor}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M141,86 Q152,80 163,87" stroke="${baseColor}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      `;
    }
    return `
      <path d="M98,93 Q108,89 118,92" stroke="${baseColor}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <path d="M142,92 Q152,89 162,93" stroke="${baseColor}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    `;
  }

  function renderEyes(state, skinColor, eyeY = 107) {
    const scaleY = (state === 'surprised' || state === 'shocked') ? 1.2 : 1;
    const pupilShiftY = state === 'looking_phone' ? 3 : 0;
    const pupilShiftX = state === 'thinking' ? 2.5 : 0;

    return `
      <g>
        <ellipse cx="109" cy="${eyeY}" rx="9.5" ry="${9.5 * scaleY}" fill="#ffffff" stroke="#1e1b4b" stroke-width="1.8"/>
        <circle cx="${109 + pupilShiftX}" cy="${eyeY + pupilShiftY}" r="5" fill="#1e1b4b"/>
        <circle cx="${111 + pupilShiftX}" cy="${eyeY - 2 + pupilShiftY}" r="1.8" fill="#ffffff"/>
        <ellipse cx="151" cy="${eyeY}" rx="9.5" ry="${9.5 * scaleY}" fill="#ffffff" stroke="#1e1b4b" stroke-width="1.8"/>
        <circle cx="${151 + pupilShiftX}" cy="${eyeY + pupilShiftY}" r="5" fill="#1e1b4b"/>
        <circle cx="${153 + pupilShiftX}" cy="${eyeY - 2 + pupilShiftY}" r="1.8" fill="#ffffff"/>
        <g class="char-eyelids">
          <ellipse cx="109" cy="${eyeY}" rx="10" ry="${10 * scaleY}" fill="${skinColor}"/>
          <ellipse cx="151" cy="${eyeY}" rx="10" ry="${10 * scaleY}" fill="${skinColor}"/>
        </g>
      </g>
    `;
  }

  function renderMouth(state) {
    if (state === 'talking' || state === 'explaining') {
      return `
        <g class="char-mouth-talk">
          <ellipse cx="130" cy="136" rx="9" ry="6.5" fill="#7f1d1d" stroke="#1e1b4b" stroke-width="1.8"/>
          <path d="M123,134 Q130,131 137,134" stroke="#ffffff" stroke-width="2.2" fill="none"/>
        </g>
      `;
    }
    if (state === 'happy' || state === 'celebrating') {
      return `<path d="M115,132 Q130,150 145,132 Z" fill="#ffffff" stroke="#1e1b4b" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    if (state === 'surprised') {
      return `<ellipse cx="130" cy="137" rx="6.5" ry="8" fill="#7f1d1d" stroke="#1e1b4b" stroke-width="2"/>`;
    }
    if (state === 'shocked') {
      return `<ellipse cx="130" cy="138" rx="9.5" ry="11" fill="#7f1d1d" stroke="#1e1b4b" stroke-width="2.2"/>`;
    }
    if (state === 'worried') {
      return `<path d="M119,140 Q130,133 141,140" stroke="#1e1b4b" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }
    if (state === 'confused' || state === 'thinking') {
      return `<path d="M121,137 Q130,135 138,139" stroke="#1e1b4b" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }
    return `<path d="M119,134 Q130,142 141,134" stroke="#1e1b4b" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }

  function renderEmote(state) {
    if (state === 'confused') {
      return `
        <g class="char-emote-bubble" transform="translate(188, 40)">
          <circle cx="18" cy="18" r="18" fill="#fde047" stroke="#1e1b4b" stroke-width="2.5"/>
          <text x="18" y="25" text-anchor="middle" font-size="20" font-weight="900" fill="#1e1b4b">?</text>
        </g>
      `;
    }
    if (state === 'surprised' || state === 'shocked') {
      return `
        <g class="char-emote-bubble" transform="translate(188, 36)">
          <circle cx="18" cy="18" r="18" fill="#fee2e2" stroke="#1e1b4b" stroke-width="2.5"/>
          <text x="18" y="25" text-anchor="middle" font-size="21" font-weight="900" fill="#dc2626">!</text>
        </g>
      `;
    }
    if (state === 'worried') {
      return `<path class="char-emote-bubble" d="M180,82 Q188,96 180,104 Q172,96 180,82 Z" fill="#38bdf8" stroke="#1e1b4b" stroke-width="2"/>`;
    }
    if (state === 'celebrating') {
      return `<g class="char-emote-bubble"><text x="48" y="64" font-size="24">✨</text><text x="195" y="56" font-size="24">🎉</text></g>`;
    }
    return '';
  }

  function renderAlex(state = 'idle') {
    const skin = '#c68b59';
    const skinShadow = '#b07444';
    const hair = '#18181b';
    const ink = '#1e1b4b';
    const hoodie = activeOutfit.main;
    const hoodieDark = activeOutfit.dark;
    const hoodieLine = activeOutfit.line;
    const holdingPhone = state === 'looking_phone' || state === 'happy' || state === 'idle';
    const celebrating = state === 'celebrating';

    return `
      <svg class="char-svg" viewBox="0 0 260 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alex">
        <ellipse cx="130" cy="348" rx="58" ry="9" fill="rgba(30,27,75,0.2)"/>
        <g class="char-body-group">
          <rect x="96" y="252" width="28" height="72" rx="10" fill="#1e3a8a" stroke="${ink}" stroke-width="3"/>
          <rect x="136" y="252" width="28" height="72" rx="10" fill="#1e3a8a" stroke="${ink}" stroke-width="3"/>
          <path d="M90,320 Q92,312 110,312 L126,312 Q128,328 124,332 L88,332 Z" fill="#ffffff" stroke="${ink}" stroke-width="2.6"/>
          <rect x="88" y="328" width="38" height="6" rx="3" fill="#ef4444" stroke="${ink}" stroke-width="1.5"/>
          <path d="M134,312 L152,312 Q168,312 170,320 L172,332 L136,332 Q132,328 134,312 Z" fill="#ffffff" stroke="${ink}" stroke-width="2.6"/>
          <rect x="134" y="328" width="38" height="6" rx="3" fill="#ef4444" stroke="${ink}" stroke-width="1.5"/>

          <!-- Customizable Hoodie -->
          <path d="M74,176 Q78,156 105,152 L155,152 Q182,156 186,176 L192,258 Q192,268 180,268 L80,268 Q68,268 68,258 Z" fill="${hoodie}" stroke="${ink}" stroke-width="3"/>
          <path d="M114,152 L146,152 L140,210 L120,210 Z" fill="#ffffff"/>
          <line x1="130" y1="168" x2="130" y2="266" stroke="${hoodieLine}" stroke-width="3"/>
          <line x1="118" y1="162" x2="116" y2="195" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="142" y1="162" x2="144" y2="195" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M94,226 L166,226 L172,256 L88,256 Z" fill="${hoodieDark}" stroke="${ink}" stroke-width="2"/>

          ${celebrating
            ? `<path d="M76,174 Q48,136 56,96" stroke="${hoodie}" stroke-width="22" stroke-linecap="round" fill="none"/>
               <circle cx="56" cy="92" r="11" fill="${skin}" stroke="${ink}" stroke-width="2.5"/>`
            : `<path d="M76,174 Q60,212 76,242" stroke="${hoodie}" stroke-width="22" stroke-linecap="round" fill="none"/>
               <circle cx="78" cy="245" r="10.5" fill="${skin}" stroke="${ink}" stroke-width="2.5"/>`
          }

          <g class="char-arm-gesture">
            ${celebrating
              ? `<path d="M184,174 Q212,136 204,96" stroke="${hoodie}" stroke-width="22" stroke-linecap="round" fill="none"/>
                 <circle cx="204" cy="92" r="11" fill="${skin}" stroke="${ink}" stroke-width="2.5"/>`
              : holdingPhone
              ? `<path d="M184,174 Q202,206 168,214" stroke="${hoodie}" stroke-width="21" stroke-linecap="round" fill="none"/>
                 <circle cx="164" cy="214" r="10" fill="${skin}" stroke="${ink}" stroke-width="2.5"/>
                 <g transform="translate(136, 178) rotate(-12)">
                   <rect x="0" y="0" width="32" height="54" rx="6" fill="#1e1b4b" stroke="#0f172a" stroke-width="2"/>
                   <rect x="3" y="5" width="26" height="42" rx="3" fill="#38bdf8"/>
                   <rect x="6" y="10" width="20" height="8" rx="2" fill="#ffffff"/>
                   <rect x="6" y="21" width="16" height="4" rx="2" fill="#bae6fd"/>
                 </g>`
              : `<path d="M184,174 Q202,212 184,242" stroke="${hoodie}" stroke-width="22" stroke-linecap="round" fill="none"/>
                 <circle cx="182" cy="245" r="10.5" fill="${skin}" stroke="${ink}" stroke-width="2.5"/>`
            }
          </g>

          <rect x="118" y="138" width="24" height="22" rx="8" fill="${skinShadow}"/>
        </g>

        <g class="char-head-group">
          <circle cx="84" cy="112" r="10" fill="${skinShadow}" stroke="${ink}" stroke-width="2.5"/>
          <circle cx="176" cy="112" r="10" fill="${skinShadow}" stroke="${ink}" stroke-width="2.5"/>
          <path d="M86,98 Q86,52 130,52 Q174,52 174,98 Q174,148 130,152 Q86,148 86,98 Z" fill="${skin}" stroke="${ink}" stroke-width="3"/>
          <ellipse cx="101" cy="122" rx="8" ry="4.5" fill="#e07a5f" opacity="0.32"/>
          <ellipse cx="159" cy="122" rx="8" ry="4.5" fill="#e07a5f" opacity="0.32"/>
          <path d="M82,98 Q78,56 106,42 Q128,32 154,42 Q182,55 177,98 Q170,74 152,70 Q138,80 124,68 Q106,80 94,72 Q86,84 82,98 Z" fill="${hair}" stroke="${ink}" stroke-width="2.5"/>
          <path d="M114,44 Q124,28 138,40 Q150,30 156,46" stroke="${hair}" stroke-width="7" fill="none" stroke-linecap="round"/>

          ${renderBrows(state, '#18181b')}
          ${renderEyes(state, skin, 108)}
          <path d="M130,112 Q126,122 132,124" stroke="${skinShadow}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          ${renderMouth(state)}
        </g>

        ${renderEmote(state)}
      </svg>
    `;
  }

  function renderMaya(state = 'idle') {
    const skin = '#ce9363';
    const skinShadow = '#b57a4c';
    const hair = '#1c1917';
    const ink = '#1e1b4b';
    const thinking = state === 'thinking';

    return `
      <svg class="char-svg" viewBox="0 0 260 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Maya">
        <ellipse cx="130" cy="348" rx="55" ry="9" fill="rgba(30,27,75,0.2)"/>
        <g class="char-body-group">
          <path d="M164,84 Q204,96 196,158 Q182,146 172,118 Z" fill="${hair}" stroke="${ink}" stroke-width="2.5"/>
          <circle cx="171" cy="88" r="6" fill="#fde047" stroke="${ink}" stroke-width="2"/>
          <rect x="100" y="254" width="24" height="72" rx="9" fill="#334155" stroke="${ink}" stroke-width="2.8"/>
          <rect x="136" y="254" width="24" height="72" rx="9" fill="#334155" stroke="${ink}" stroke-width="2.8"/>
          <ellipse cx="110" cy="328" rx="18" ry="8" fill="#ffffff" stroke="${ink}" stroke-width="2.5"/>
          <ellipse cx="150" cy="328" rx="18" ry="8" fill="#ffffff" stroke="${ink}" stroke-width="2.5"/>

          <path d="M80,174 Q84,154 108,152 L152,152 Q176,154 180,174 L184,258 L76,258 Z" fill="#f59e0b" stroke="${ink}" stroke-width="3"/>
          <path d="M112,152 L148,152 L144,258 L116,258 Z" fill="#fefce8" stroke="${ink}" stroke-width="2"/>
          <path d="M82,174 Q64,210 80,240" stroke="#f59e0b" stroke-width="19" stroke-linecap="round" fill="none"/>
          <circle cx="82" cy="243" r="9.5" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>

          <g class="char-arm-gesture">
            ${thinking
              ? `<path d="M178,174 Q194,205 150,152" stroke="#f59e0b" stroke-width="18" stroke-linecap="round" fill="none"/>
                 <circle cx="147" cy="150" r="9" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>`
              : `<path d="M178,174 Q196,210 180,240" stroke="#f59e0b" stroke-width="19" stroke-linecap="round" fill="none"/>
                 <circle cx="178" cy="243" r="9.5" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>`
            }
          </g>
          <rect x="119" y="138" width="22" height="20" rx="8" fill="${skinShadow}"/>
        </g>

        <g class="char-head-group">
          <circle cx="87" cy="112" r="9" fill="${skinShadow}" stroke="${ink}" stroke-width="2.4"/>
          <circle cx="173" cy="112" r="9" fill="${skinShadow}" stroke="${ink}" stroke-width="2.4"/>
          <path d="M88,98 Q88,54 130,54 Q172,54 172,98 Q172,146 130,150 Q88,146 88,98 Z" fill="${skin}" stroke="${ink}" stroke-width="3"/>
          <ellipse cx="102" cy="122" rx="7.5" ry="4" fill="#e07a5f" opacity="0.32"/>
          <ellipse cx="158" cy="122" rx="7.5" ry="4" fill="#e07a5f" opacity="0.32"/>
          <path d="M84,96 Q84,50 130,48 Q176,50 176,96 Q164,70 136,68 Q112,72 84,96 Z" fill="${hair}" stroke="${ink}" stroke-width="2.5"/>
          <rect x="150" y="68" width="14" height="5" rx="2.5" fill="#fde047" stroke="${ink}" stroke-width="1.5" transform="rotate(18 157 70)"/>

          ${renderBrows(state, '#1c1917')}
          ${renderEyes(state, skin, 108)}
          <path d="M130,113 Q127,121 132,123" stroke="${skinShadow}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          ${renderMouth(state)}
        </g>

        ${renderEmote(state)}
      </svg>
    `;
  }

  function renderMentor(state = 'idle') {
    const skin = '#c99165';
    const skinShadow = '#ae774c';
    const hair = '#1e293b';
    const ink = '#1e1b4b';
    const pointing = state === 'pointing' || state === 'explaining';

    return `
      <svg class="char-svg" viewBox="0 0 260 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cyber Mentor">
        <ellipse cx="130" cy="348" rx="60" ry="9" fill="rgba(30,27,75,0.2)"/>
        <g class="char-body-group">
          <rect x="96" y="256" width="28" height="70" rx="8" fill="#1e293b" stroke="${ink}" stroke-width="2.8"/>
          <rect x="136" y="256" width="28" height="70" rx="8" fill="#1e293b" stroke="${ink}" stroke-width="2.8"/>
          <ellipse cx="108" cy="328" rx="19" ry="8" fill="#475569" stroke="${ink}" stroke-width="2.5"/>
          <ellipse cx="152" cy="328" rx="19" ry="8" fill="#475569" stroke="${ink}" stroke-width="2.5"/>

          <path d="M72,174 Q76,152 106,150 L154,150 Q184,152 188,174 L192,262 L68,262 Z" fill="#4f46e5" stroke="${ink}" stroke-width="3"/>
          <path d="M112,150 L148,150 L138,236 L122,236 Z" fill="#e0f2fe" stroke="${ink}" stroke-width="2"/>
          <polygon points="112,150 100,192 122,230" fill="#312e81"/>
          <polygon points="148,150 160,192 138,230" fill="#312e81"/>
          <path d="M150,192 L162,192 L162,202 Q156,210 150,202 Z" fill="#fde047" stroke="${ink}" stroke-width="1.8"/>

          <path d="M74,174 Q58,214 76,244" stroke="#4f46e5" stroke-width="21" stroke-linecap="round" fill="none"/>
          <circle cx="78" cy="247" r="10" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>

          <g class="char-arm-gesture">
            ${pointing
              ? `<path d="M186,174 Q220,164 236,142" stroke="#4f46e5" stroke-width="20" stroke-linecap="round" fill="none"/>
                 <circle cx="238" cy="140" r="10" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>`
              : `<path d="M186,174 Q202,214 184,244" stroke="#4f46e5" stroke-width="21" stroke-linecap="round" fill="none"/>
                 <circle cx="182" cy="247" r="10" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>`
            }
          </g>
          <rect x="118" y="138" width="24" height="20" rx="8" fill="${skinShadow}"/>
        </g>

        <g class="char-head-group">
          <circle cx="85" cy="110" r="9.5" fill="${skinShadow}" stroke="${ink}" stroke-width="2.4"/>
          <circle cx="175" cy="110" r="9.5" fill="${skinShadow}" stroke="${ink}" stroke-width="2.4"/>
          <path d="M86,96 Q86,52 130,52 Q174,52 174,96 Q174,146 130,150 Q86,146 86,96 Z" fill="${skin}" stroke="${ink}" stroke-width="3"/>
          <path d="M84,92 Q84,48 130,44 Q176,48 176,92 Q164,66 130,66 Q96,66 84,92 Z" fill="${hair}" stroke="${ink}" stroke-width="2.5"/>
          <path d="M102,55 Q118,48 132,53" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/>

          ${renderBrows(state, '#1e293b')}
          ${renderEyes(state, skin, 108)}

          <rect x="94" y="96" width="30" height="22" rx="7" fill="rgba(56,189,248,0.14)" stroke="${ink}" stroke-width="2.6"/>
          <rect x="136" y="96" width="30" height="22" rx="7" fill="rgba(56,189,248,0.14)" stroke="${ink}" stroke-width="2.6"/>
          <line x1="124" y1="106" x2="136" y2="106" stroke="${ink}" stroke-width="2.6"/>

          <path d="M130,113 Q127,121 132,123" stroke="${skinShadow}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          ${renderMouth(state)}
        </g>

        ${renderEmote(state)}
      </svg>
    `;
  }

  return {
    getMeta,
    setAlexOutfit,
    getOutfitColors,
    getActiveOutfit,
    render(id, state = 'idle') {
      const safeState = state || 'idle';
      let svg = '';
      if (id === 'alex') svg = renderAlex(safeState);
      else if (id === 'maya') svg = renderMaya(safeState);
      else if (id === 'mentor') svg = renderMentor(safeState);
      else return '';
      return `<div class="char-wrapper entering char-state-${safeState}" data-character="${id}" data-state="${safeState}">${svg}</div>`;
    }
  };
})();
