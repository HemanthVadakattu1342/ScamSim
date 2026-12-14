/* ==========================================================================
   SCAMSIM — Layer 3 Right-Panel Interactive Window (Comic Cards & Red Flag Hunt)
   ========================================================================== */

window.ScamDevices = (function () {
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHotspot(clue, inspectedSet, spotlightMode, extraInnerHtml = '') {
    const isInspected = inspectedSet && inspectedSet.has(clue.id);
    const cls = [
      'inspectable-hotspot',
      isInspected ? 'inspected' : '',
      spotlightMode ? 'clue-spotlight' : ''
    ].filter(Boolean).join(' ');

    const badge = spotlightMode
      ? `<span class="inspect-badge" style="background:#dc2626;">🚩 ${esc(clue.flagLabel || 'Red Flag')}</span>`
      : isInspected
      ? `<span class="inspect-badge">✓ Inspected</span>`
      : `<span class="inspect-badge">🔍 Inspect</span>`;

    return `
      <div class="${cls}" data-clue-id="${esc(clue.id)}" role="button" tabindex="0">
        <div class="hotspot-top">
          <span class="email-field-label">${esc(clue.label)}</span>
          ${badge}
        </div>
        <div class="${clue.mono ? 'email-mono' : 'email-field-val'}">${esc(clue.value)}</div>
        ${spotlightMode ? `<div class="clue-pin">💡 ${esc(clue.shortWhy || clue.reaction)}</div>` : ''}
        ${extraInnerHtml}
      </div>
    `;
  }

  function getHeaderTitle(spec, clues) {
    if (!spec) return 'ScamSim Story';
    if (spec.url) return spec.url;
    if (spec.senderLabel) return spec.senderLabel;
    if (spec.handle) return spec.handle;
    if (spec.callerNumber) return `${spec.callerName} • ${spec.callerNumber}`;
    if (clues && clues.length && clues[0].mono) return clues[0].value;
    return spec.windowTitle || 'Fictional Message (Training Simulation)';
  }

  function render(spec, ctx) {
    if (!spec) return { html: '', barTitle: 'ScamSim' };
    const inspected = ctx.inspectedClues || new Set();
    const huntFound = ctx.huntFound || new Set();
    const inspectMode = !!spec.inspectMode;
    const spotlight = !!spec.spotlightClues;
    const clues = spec.clues || [];
    const barTitle = getHeaderTitle(spec, clues);

    let html = '';

    switch (spec.type) {
      case 'phone_notification': {
        html = `
          <span class="sim-tag-pill">${esc(spec.appIcon || '📧')} ${esc(spec.appName || 'Notification')} • Fictional Alert</span>
          <div class="pastel-msg-box">
            <div style="font-weight:900; font-size:15.5px; margin-bottom:5px;">${esc(spec.title)}</div>
            <div>${esc(spec.preview)}</div>
          </div>
          ${spec.tapAction ? `
            <button class="comic-btn comic-btn-primary" data-device-action="${esc(spec.tapAction)}">
              ${esc(spec.tapLabel || 'Open Message')}
            </button>
          ` : ''}
        `;
        break;
      }

      case 'phone_email':
      case 'phone_sms':
      case 'phone_upi':
      case 'phone_social':
      case 'phone_call':
      case 'laptop_portal': {
        const themeClass =
          spec.type === 'phone_sms' ? 'sms' :
          spec.type === 'phone_upi' ? 'upi' :
          spec.type === 'phone_social' ? 'social' :
          spec.type === 'phone_call' ? 'call' : '';

        if (!inspectMode && !spotlight) {
          // Clean simple comic message card just like the reference screenshot!
          const mainText = clues.map((c) => c.value).slice(0, 2).join(' — ');
          html = `
            <span class="sim-tag-pill">SIMULATED MESSAGE • FICTIONAL</span>
            <div class="pastel-msg-box ${themeClass}">
              ${spec.amount ? `<div style="font-size:18px; font-weight:900; color:#b91c1c; margin-bottom:4px;">Request: ${esc(spec.amount)}</div>` : ''}
              ${spec.pageTitle ? `<div style="font-weight:900; margin-bottom:5px;">${esc(spec.pageTitle)}</div>` : ''}
              <div>${esc(mainText)}</div>
            </div>
            ${spec.ctaText ? `<div style="font-size:12.5px; font-weight:700; color:#475569;">Button inside email: <strong>[${esc(spec.ctaText)}]</strong></div>` : ''}
          `;
        } else {
          // Interactive Clue Inspection or Spotlight Breakdown
          const wrapCls = inspectMode ? 'inspect-mode' : '';
          const hotspotsHtml = clues.map((clue) => {
            const extra = clue.isLink
              ? `<div style="margin-top:6px; font-size:12px; font-weight:800; color:#4f46e5;">Button: [${esc(spec.ctaText || 'View Selection')}]</div>`
              : '';
            return renderHotspot(clue, inspected, spotlight, extra);
          }).join('');

          html = `
            <div class="${wrapCls}" style="display:flex; flex-direction:column; gap:9px;">
              <span class="sim-tag-pill">${spotlight ? '🔎 CYBER MENTOR CLUE BREAKDOWN' : '🔍 TAP ANY PART TO INSPECT CLUES'}</span>
              ${hotspotsHtml}
            </div>
          `;
        }
        break;
      }

      case 'sim_website': {
        html = `
          <span class="sim-tag-pill" style="background:#fee2e2;">SIMULATION ONLY — FICTIONAL LOGIN PAGE</span>
          <div class="sim-warning-box">
            <strong>Safety Rule:</strong> Never enter real passwords, emails, or personal info! Use dummy demo values only: <code>alex.demo</code> / <code>demo123</code>.
          </div>
          <form id="sim-phish-form" class="sim-form-grid">
            <input id="sim-user-input" class="comic-input" type="text" value="alex.demo" aria-label="Dummy username" />
            <input id="sim-pass-input" class="comic-input" type="password" value="demo123" aria-label="Dummy password" />
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="submit" class="comic-btn comic-btn-danger" style="flex:1;">Submit Demo Login</button>
              <button type="button" id="btn-sim-abort" class="comic-btn comic-btn-white">Wait—Back Out!</button>
            </div>
          </form>
        `;
        break;
      }

      case 'consequence_alert': {
        const isSafe = !!spec.safe;
        html = `
          <div class="consequence-box ${isSafe ? 'safe' : 'risky'}">
            <div style="font-size:12px; font-weight:900; text-transform:uppercase; margin-bottom:4px;">
              ${isSafe ? '✅ Verified Safe Outcome' : '🚨 Simulated Consequence'}
            </div>
            <h3 style="margin:0 0 6px; font-size:1.1rem;">${esc(spec.title)}</h3>
            <p style="margin:0 0 8px; font-size:13.5px; line-height:1.45;">${esc(spec.message)}</p>
            ${spec.detail ? `<div style="background:#ffffff; border:2px solid #1e1b4b; border-radius:9px; padding:8px 10px; font-family:var(--font-mono); font-size:11.5px;">${esc(spec.detail)}</div>` : ''}
          </div>
        `;
        break;
      }

      case 'red_flag_hunt': {
        const items = spec.huntItems || [];
        const totalFlags = items.filter((i) => i.isSuspicious).length;
        const foundCount = huntFound.size;
        const allDone = foundCount >= totalFlags;

        const itemsHtml = items.map((item) => {
          const found = huntFound.has(item.id);
          return `
            <div class="inspectable-hotspot ${found ? 'inspected' : ''}" data-hunt-id="${esc(item.id)}" role="button" tabindex="0">
              <div class="hotspot-top">
                <span class="email-field-label">${esc(item.label)}</span>
                <span class="inspect-badge" style="background:${found ? '#16a34a' : '#4f46e5'};">
                  ${found ? '🚩 Red Flag Found!' : 'Tap if Suspicious'}
                </span>
              </div>
              <div class="email-field-val">${esc(item.value)}</div>
              ${found ? `<div style="margin-top:5px; font-size:12px; font-weight:700; color:#15803d;">✓ ${esc(item.why)}</div>` : ''}
            </div>
          `;
        }).join('');

        html = `
          <div class="hunt-banner">
            <span>🎯 Red Flag Hunt: Tap all ${totalFlags} suspicious parts!</span>
            <span>${foundCount} / ${totalFlags}</span>
          </div>
          <div class="inspect-mode" style="display:flex; flex-direction:column; gap:8px;">
            ${itemsHtml}
          </div>
          ${allDone ? `
            <button class="comic-btn comic-btn-safe" data-device-action="finish_hunt">
              ✓ All Red Flags Found! See Protection Tips ▸
            </button>
          ` : ''}
        `;
        break;
      }

      case 'protection_card': {
        const tipsHtml = (spec.tips || []).map((tip) => `
          <div class="protection-item">
            <span style="font-size:18px;">🛡️</span>
            <div><strong>${esc(tip.title)}</strong><br/><span>${esc(tip.desc)}</span></div>
          </div>
        `).join('');
        html = `
          <span class="sim-tag-pill" style="background:#dcfce7;">🛡️ PRACTICAL DEFENSE CHECKLIST</span>
          <h3 style="margin:0; font-size:1.05rem;">${esc(spec.heading || 'How to Stay Safe')}</h3>
          <div class="protection-grid">${tipsHtml}</div>
        `;
        break;
      }

      case 'ending_card': {
        const isSafe = !!spec.safeOutcome;
        html = `
          <div class="ending-card-inner">
            <span class="ending-pill ${isSafe ? 'safe' : 'learned'}">
              ${isSafe ? '🌟 SAFE DECISION • STREAK +1' : '💡 LESSON LEARNED IN SIMULATION'}
            </span>
            <h3 style="margin:0; font-size:1.2rem;">${esc(spec.title)}</h3>
            <p style="margin:0; font-size:13.5px; color:#334155; font-weight:600;">${esc(spec.outcomeText)}</p>
            <div class="ending-stats">
              <span class="ending-stat-pill">★ +${spec.pointsEarned || 0} pts</span>
              <span class="ending-stat-pill">🚩 ${spec.huntCount || 0} Red Flags Hunted</span>
              ${spec.firstStepBonus ? `<span class="ending-stat-pill" style="background:#fef08a;">⚡ First-Step Spotter!</span>` : ''}
              ${spec.badgeUnlocked ? `<span class="ending-stat-pill" style="background:#e0e7ff;">🏆 ${esc(spec.badgeUnlocked)}</span>` : ''}
            </div>
            <div class="ending-lesson-box">
              <strong>Key Takeaway:</strong> ${esc(spec.lesson)}
            </div>
            <div class="ending-actions">
              <button class="comic-btn comic-btn-primary" data-device-action="replay">↺ Replay Story</button>
              <button class="comic-btn comic-btn-white" data-device-action="stories">📚 All Stories</button>
            </div>
          </div>
        `;
        break;
      }
    }

    return { html, barTitle };
  }

  return { render };
})();
