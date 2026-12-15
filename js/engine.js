/* ==========================================================================
   SCAMSIM — Core Comic-Story Engine, Profile, Ranks, Red Flag Hunt, Report & Daily
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'scamsim_progress_v2';

  const RANKS = [
    { id: 'rookie', icon: '🐣', key: 'rank_rookie', min: 0, nextMin: 150 },
    { id: 'spotter', icon: '🕵️', key: 'rank_spotter', min: 150, nextMin: 400 },
    { id: 'champion', icon: '🛡️', key: 'rank_champion', min: 400, nextMin: 400 }
  ];

  let storageWriteWarningShown = false;

  const ACHIEVEMENTS_CATALOG = [
    { id: 'first_story', icon: '🌟', title: 'First Case Closed', desc: 'Complete your first interactive ScamSim story.' },
    { id: 'first_step_hero', icon: '⚡', title: 'First-Step Spotter', desc: 'Spot a scam safely on the very first decision!' },
    { id: 'streak_3', icon: '🔥', title: '3-Story Safe Streak', desc: 'Stay safe 3 stories in a row.' },
    { id: 'phish_spotter', icon: '📧', title: 'Phish Spotter', desc: 'Complete Episode 1: The Internship Email.' },
    { id: 'clue_detective', icon: '🔍', title: 'Red Flag Hunter', desc: 'Hunt at least 8 suspicious red flags.' },
    { id: 'sms_sleuth', icon: '💬', title: 'Smishing Sleuth', desc: 'Complete Episode 2: The Suspicious Delivery Message.' },
    { id: 'upi_guardian', icon: '💳', title: 'UPI Guardian', desc: 'Complete Episode 3: The Payment Confusion.' },
    { id: 'voice_skeptic', icon: '🎙️', title: 'Voice Skeptic', desc: 'Complete Episode 8: AI Voice Impersonation.' },
    { id: 'all_12_master', icon: '🏆', title: 'Cyber Champion', desc: 'Complete every story.' }
  ];

  // Fictional campus contenders for local Top 10 leaderboard
  const SEEDED_RIVALS = [
    { nickname: 'Ananya_Sec', score: 620, outfit: 'indigo' },
    { nickname: 'Vikram99', score: 510, outfit: 'teal' },
    { nickname: 'PriyaByte', score: 430, outfit: 'berry' },
    { nickname: 'Karthik_K', score: 345, outfit: 'emerald' },
    { nickname: 'DivyaShield', score: 260, outfit: 'coral' },
    { nickname: 'RohanDev', score: 195, outfit: 'gold' },
    { nickname: 'Sneha_C', score: 130, outfit: 'teal' },
    { nickname: 'Arjun_07', score: 85, outfit: 'indigo' },
    { nickname: 'Meera_S', score: 45, outfit: 'berry' }
  ];

  let progress = loadProgress();

  // Runtime state
  let currentMode = null;
  let currentScenario = null;
  let currentNodeId = null;
  let currentBg = null;
  let inspectedClues = new Set();
  let huntFound = new Set();
  let activeHuntItems = [];
  let inDynamicHunt = false;
  let postHuntNextNode = null;
  let runPoints = 0;
  let runPath = 'safe';
  let firstStepSafe = false;
  let madeFirstChoice = false;
  let visitedCount = 0;
  let typewriterTimer = null;
  let fullDialogueText = '';
  let isTyping = false;
  let dailyIndex = 0;
  let lastTypingSoundAt = 0;
  let afterThemeChoice = null;

  function navigate(route) {
    const nextHash = `#${route}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = route;
    }
  }

  function applyTheme(theme, persist = true) {
    document.body.dataset.theme = theme;
    if (persist) {
      progress.theme = theme;
      saveProgress();
    }
    const isDark = theme === 'dark';
    const label = ScamI18n.t(isDark ? 'switchToLight' : 'switchToDark');
    ['btn-theme-toggle', 'btn-title-theme-toggle'].forEach((id) => {
      const button = $(id);
      button.textContent = isDark ? '☀️' : '🌙';
      button.setAttribute('aria-label', label);
      button.title = label;
    });
  }

  function continueAfterThemeChoice(action) {
    if (progress.theme) {
      action();
      return;
    }
    afterThemeChoice = action;
    $('modal-theme-choice').classList.remove('hidden');
  }

  function updateSceneUrl(sceneId) {
    if (!currentScenario || !sceneId) return;
    const route = currentMode === 'episode'
      ? `/game/${encodeURIComponent(currentScenario.id)}/${encodeURIComponent(sceneId)}`
      : `/intro/${encodeURIComponent(sceneId)}`;
    const nextHash = `#${route}`;
    if (window.location.hash !== nextHash) {
      history.pushState(null, '', nextHash);
    }
  }

  function closeAllModals() {
    ['modal-profile', 'modal-report', 'modal-leaderboard', 'modal-daily', 'modal-case-files', 'modal-theme-choice'].forEach((id) => {
      $(id).classList.add('hidden');
    });
  }

  function applyRoute() {
    closeAllModals();
    const route = window.location.hash.replace(/^#/, '') || '/';

    if (route === '/' || route === '') {
      document.title = 'ScamSim — Start';
      ScamAudio.stopSpeech();
      switchScreen(screenTitle);
      return;
    }
    if (route === '/stories') {
      document.title = 'ScamSim — Stories';
      openStoriesScreen(true);
      return;
    }
    const introMatch = route.match(/^\/intro(?:\/([^/]+))?$/);
    if (introMatch) {
      document.title = 'ScamSim — Introduction';
      startIntro(true, introMatch[1] ? decodeURIComponent(introMatch[1]) : null);
      return;
    }
    if (route === '/profile') {
      document.title = 'ScamSim — Player Profile';
      switchScreen(screenStories);
      openProfileModal(true);
      return;
    }
    if (route === '/report') {
      document.title = 'ScamSim — My Report';
      switchScreen(screenStories);
      openReportModal(true);
      return;
    }
    if (route === '/leaderboard') {
      document.title = 'ScamSim — Leaderboard';
      switchScreen(screenStories);
      openLeaderboardModal(true);
      return;
    }
    if (route === '/daily') {
      document.title = 'ScamSim — Daily Challenge';
      switchScreen(screenStories);
      openDailyModal(true);
      return;
    }
    if (route === '/cases') {
      document.title = 'ScamSim — Case Files';
      switchScreen(screenStories);
      openCaseFilesModal(true);
      return;
    }

    const gameMatch = route.match(/^\/game\/([^/]+)(?:\/([^/]+))?$/);
    if (gameMatch) {
      const episodeId = decodeURIComponent(gameMatch[1]);
      const sceneId = gameMatch[2] ? decodeURIComponent(gameMatch[2]) : null;
      const ep = window.ScamScenarios.EPISODES.find((item) => item.id === episodeId);
      if (ep) {
        document.title = `ScamSim — ${ep.title}`;
        if (sceneId && !ep.nodes[sceneId]) {
          navigate(`/game/${encodeURIComponent(episodeId)}/${encodeURIComponent(ep.startNode)}`);
        } else if (currentMode === 'episode' && currentScenario && currentScenario.id === episodeId && sceneId) {
          renderNode(sceneId);
        } else {
          startEpisode(episodeId, true, sceneId);
        }
      } else {
        navigate('/stories');
      }
      return;
    }

    navigate('/stories');
  }

  const $ = (id) => document.getElementById(id);
  const hud = $('game-hud');
  const screenTitle = $('screen-title');
  const screenStories = $('screen-stories');
  const screenGame = $('screen-game');
  const stageViewport = $('stage-viewport');
  const layerBg = $('layer-background');
  const layerAtmos = $('layer-atmosphere');
  const slotLeft = $('slot-left');
  const slotCenter = $('slot-center');
  const slotRight = $('slot-right');
  const interactiveContainer = $('interactive-container');
  const deviceBarTitle = $('device-bar-title');
  const clueTracker = $('clue-tracker');
  const clueTrackerText = $('clue-tracker-text');
  const sceneCurtain = $('scene-curtain');
  const curtainLabel = $('curtain-label');
  const choicesPanel = $('choices-panel');
  const speakerDot = $('speaker-dot');
  const speakerName = $('speaker-name');
  const speakerRole = $('speaker-role');
  const dialogueText = $('dialogue-text');
  const btnContinue = $('btn-continue');

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          nickname: (p.nickname || 'Player').slice(0, 16),
          outfit: p.outfit || 'teal',
          lang: p.lang === 'te' ? 'te' : 'en',
          theme: p.theme === 'dark' || p.theme === 'light' ? p.theme : '',
          totalScore: Number(p.totalScore) || 0,
          streak: Number(p.streak) || 0,
          bestStreak: Number(p.bestStreak) || 0,
          completed: p.completed || {},
          categoryStats: p.categoryStats || {},
          cluesFoundTotal: Number(p.cluesFoundTotal) || 0,
          badges: Array.isArray(p.badges) ? p.badges : [],
          seenIntro: !!p.seenIntro,
          dailyAnswered: p.dailyAnswered || {}
        };
      }
    } catch (error) {
      console.warn('ScamSim could not load saved progress; starting with default progress.', error);
    }
    return {
      nickname: 'Player',
      outfit: 'teal',
      lang: 'en',
      theme: '',
      totalScore: 0,
      streak: 0,
      bestStreak: 0,
      completed: {},
      categoryStats: {},
      cluesFoundTotal: 0,
      badges: [],
      seenIntro: false,
      dailyAnswered: {}
    };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error('ScamSim could not save progress:', error);
      if (!storageWriteWarningShown && $('toast-container')) {
        storageWriteWarningShown = true;
        showToast('Progress could not be saved in this browser.');
      }
    }
    updateHudAndRanks();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function getRank(score) {
    if (score >= 400) return RANKS[2];
    if (score >= 150) return RANKS[1];
    return RANKS[0];
  }

  function showToast(msg) {
    const container = $('toast-container');
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function unlockBadge(badgeId) {
    if (!badgeId || progress.badges.includes(badgeId)) return false;
    const info = ACHIEVEMENTS_CATALOG.find((b) => b.id === badgeId);
    progress.badges.push(badgeId);
    saveProgress();
    ScamAudio.reward();
    if (info) showToast(`🏆 Badge Unlocked: ${info.title}!`);
    return true;
  }

  function applyTranslations() {
    const lang = ScamI18n.getLang();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = ScamI18n.t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', ScamI18n.t(el.getAttribute('data-i18n-placeholder')));
    });
    $('lang-label').textContent = lang === 'en' ? 'EN / తె' : 'తె / EN';
    $('btn-title-lang').textContent = lang === 'en' ? '🌐 తెలుగు / EN' : '🌐 EN / తెలుగు';
    updateHudAndRanks();
    if (screenStories.classList.contains('active')) {
      renderStoriesGrid();
    }
    if (screenGame.classList.contains('active') && currentNodeId && !inDynamicHunt) {
      if (currentMode === 'episode' && currentScenario) {
        $('stage-episode-title').textContent = ScamI18n.getEpisodeText(currentScenario.id, 'title', currentScenario.title);
      }
      performRenderNode(currentNodeId, true);
    }
  }

  function updateHudAndRanks() {
    const rank = getRank(progress.totalScore);
    const rankName = ScamI18n.t(rank.key);
    const nick = progress.nickname || 'Player';
    const doneCount = Object.keys(progress.completed).length;
    const totalEps = window.ScamScenarios.EPISODES.length;
    const lang = ScamI18n.getLang();

    $('hud-summary-text').textContent = `${nick}: ${progress.totalScore} ${ScamI18n.t('pts')}, ${rankName}, streak ${progress.streak}`;

    if ($('hero-greeting')) {
      $('hero-greeting').textContent = lang === 'te'
        ? `హాయ్ ${nick}, ఒక కథను ఎంచుకోండి!`
        : `Hi ${nick}, pick a story!`;
    }
    if ($('stories-rank-chip')) {
      $('stories-rank-chip').textContent = `${rank.icon} ${rankName}`;
    }
    $('stories-completed-count').textContent = lang === 'te'
      ? `${totalEps}లో ${doneCount} ఆడారు`
      : `${doneCount} of ${totalEps} played`;

    if ($('stories-played-bar')) {
      const pct = Math.round((doneCount / totalEps) * 100);
      $('stories-played-bar').style.width = `${pct}%`;
    }
  }

  function renderOutfitSwatches(containerId, onPick) {
    const container = $(containerId);
    const colors = ScamCharacters.getOutfitColors();
    container.innerHTML = colors.map((c) => `
      <button
        type="button"
        class="outfit-swatch-btn ${progress.outfit === c.id ? 'selected' : ''}"
        style="background:${c.main};"
        title="${c.label}"
        aria-label="${c.label} hoodie"
        data-outfit="${c.id}"
      ></button>
    `).join('');
    container.querySelectorAll('[data-outfit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        progress.outfit = btn.getAttribute('data-outfit');
        ScamCharacters.setAlexOutfit(progress.outfit);
        saveProgress();
        renderOutfitSwatches('title-outfit-swatches', onPick);
        renderOutfitSwatches('profile-outfit-swatches', onPick);
        initTitleVisuals();
        if (onPick) onPick();
        ScamAudio.tap();
      });
    });
  }

  function initTitleVisuals() {
    $('title-characters-preview').innerHTML =
      ScamCharacters.render('maya', 'happy') +
      ScamCharacters.render('alex', 'celebrating') +
      ScamCharacters.render('mentor', 'explaining');
    if ($('profile-alex-preview')) {
      $('profile-alex-preview').innerHTML = ScamCharacters.render('alex', 'happy');
    }
    if ($('hero-alex-figure')) {
      $('hero-alex-figure').innerHTML = ScamCharacters.render('alex', 'happy');
    }
  }

  function switchScreen(target) {
    [screenTitle, screenStories, screenGame].forEach((s) => s.classList.remove('active'));
    target.classList.add('active');
    if (target === screenTitle) {
      hud.classList.add('hidden');
      ScamAudio.stopSpeech();
    } else {
      hud.classList.remove('hidden');
    }
  }

  function renderAtmosphere(bgId) {
    if (bgId === 'bedroom' || bgId === 'living_room') {
      let motes = '';
      for (let i = 0; i < 6; i++) {
        motes += `<div class="dust-mote" style="left:${14 + i * 14}%; top:${20 + ((i * 19) % 50)}%; animation-delay:${(i * 0.8).toFixed(1)}s;"></div>`;
      }
      layerAtmos.innerHTML = motes;
    } else {
      layerAtmos.innerHTML = '';
    }
  }

  function renderStoriesGrid() {
    const grid = $('stories-grid');
    const episodes = window.ScamScenarios.EPISODES;
    const searchTerm = $('story-search').value.trim().toLocaleLowerCase();
    const visibleEpisodes = episodes.filter((ep) => {
      const searchableText = [
        ep.number,
        `ep ${ep.number}`,
        ScamI18n.getEpisodeText(ep.id, 'title', ep.title),
        ScamI18n.getEpisodeText(ep.id, 'category', ep.category),
        ScamI18n.getEpisodeText(ep.id, 'description', ep.description),
        ScamI18n.getEpisodeText(ep.id, 'setting', ep.setting)
      ].join(' ').toLocaleLowerCase();
      return searchableText.includes(searchTerm);
    });
    grid.innerHTML = visibleEpisodes.length ? visibleEpisodes.map((ep) => {
      const done = progress.completed[ep.id];
      const title = ScamI18n.getEpisodeText(ep.id, 'title', ep.title);
      const cat = ScamI18n.getEpisodeText(ep.id, 'category', ep.category);
      const desc = ScamI18n.getEpisodeText(ep.id, 'description', ep.description);
      const setting = ScamI18n.getEpisodeText(ep.id, 'setting', ep.setting);
      const hasTe = ScamI18n.hasTeluguEpisode(ep.id);

      const statusHtml = done
        ? `<span class="story-status-tag done">✓ ${ScamI18n.t('completed')}</span>`
        : ep.featured
        ? `<span class="story-status-tag featured-tag">★ Start Here</span>`
        : '';

      return `
        <article class="story-card comic-panel ${ep.featured ? 'featured' : ''}" role="listitem">
          <div class="story-card-banner">
            ${ScamBackgrounds.render(ep.bg)}
            <span class="story-ep-tag">EP ${ep.number}</span>
            ${statusHtml}
            ${hasTe ? `<span class="story-lang-tag">${ScamI18n.t('teluguBadge')}</span>` : ''}
          </div>
          <div class="story-card-body">
            <div class="story-category">${cat}</div>
            <h3 class="story-card-title">${title}</h3>
            <p class="story-card-desc">${desc}</p>
            <div class="story-card-meta">
              <span class="story-setting-pill">📍 ${setting}</span>
              <button class="comic-btn comic-btn-primary" style="padding:6px 13px; font-size:12.5px;" data-episode-id="${ep.id}">
                ${done ? '↺ Replay' : '▶ Play'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('') : `<div class="story-search-empty" role="listitem">${ScamI18n.t('noStoriesFound')}</div>`;
    updateHudAndRanks();
  }

  function startIntro(fromRoute, sceneId) {
    if (!fromRoute) {
      navigate('/intro');
      return;
    }
    ScamAudio.page();
    currentMode = 'intro';
    currentScenario = window.ScamScenarios.INTRO;
    currentBg = null;
    inspectedClues = new Set();
    huntFound = new Set();
    inDynamicHunt = false;
    runPoints = 0;
    visitedCount = 0;
    switchScreen(screenGame);
    $('stage-episode-title').textContent = 'Welcome to ScamSim';
    renderNode(sceneId && currentScenario.nodes[sceneId] ? sceneId : currentScenario.startNode);
  }

  function startEpisode(episodeId, fromRoute, sceneId) {
    if (!fromRoute) {
      navigate(`/game/${encodeURIComponent(episodeId)}`);
      return;
    }
    const ep = window.ScamScenarios.EPISODES.find((e) => e.id === episodeId);
    if (!ep) return;
    ScamAudio.page();
    currentMode = 'episode';
    currentScenario = ep;
    currentBg = null;
    inspectedClues = new Set();
    huntFound = new Set();
    inDynamicHunt = false;
    runPoints = 0;
    runPath = 'safe';
    firstStepSafe = false;
    madeFirstChoice = false;
    visitedCount = 0;
    switchScreen(screenGame);
    $('stage-episode-title').textContent = ScamI18n.getEpisodeText(ep.id, 'title', ep.title);
    renderNode(sceneId && ep.nodes[sceneId] ? sceneId : ep.startNode);
  }

  function renderCharacters(charSpec, speakingId, isSpeakingNow) {
    const slots = { left: slotLeft, center: slotCenter, right: slotRight };
    Object.keys(slots).forEach((pos) => {
      const slotEl = slots[pos];
      const cfg = charSpec && charSpec[pos];
      if (!cfg) {
        slotEl.innerHTML = '';
        slotEl.classList.remove('speaking', 'dimmed');
        return;
      }
      const isSpeaker = cfg.id === speakingId;
      const effectiveState = isSpeaker && isSpeakingNow && cfg.state === 'idle' ? 'talking' : cfg.state;
      slotEl.innerHTML = ScamCharacters.render(cfg.id, effectiveState);
      slotEl.classList.toggle('speaking', isSpeaker);
      slotEl.classList.toggle('dimmed', !isSpeaker && Object.keys(charSpec).length > 1);
    });
  }

  function typeDialogue(speakerId, text) {
    clearInterval(typewriterTimer);
    const meta = ScamCharacters.getMeta(speakerId, ScamI18n.getLang());
    speakerDot.style.background = meta.color;
    speakerName.textContent = meta.name;
    speakerRole.textContent = meta.role;

    fullDialogueText = text || '';
    dialogueText.textContent = '';
    isTyping = true;

    ScamAudio.dialogue(speakerId);
    ScamAudio.speak(speakerId, fullDialogueText, ScamI18n.getLang());

    let idx = 0;
    let lastTickAt = 0;
    typewriterTimer = setInterval(() => {
      idx += 3;
      if (idx - lastTickAt >= 30 && idx < fullDialogueText.length) {
        ScamAudio.textTick();
        lastTickAt = idx;
      }
      if (idx >= fullDialogueText.length) {
        finishTyping();
      } else {
        dialogueText.textContent = fullDialogueText.slice(0, idx);
      }
    }, 16);
  }

  function finishTyping() {
    clearInterval(typewriterTimer);
    dialogueText.textContent = fullDialogueText;
    isTyping = false;
    const node = currentScenario && currentScenario.nodes[currentNodeId];
    if (node) {
      renderCharacters(node.chars, node.speaker, false);
    }
  }

  function buildHuntItems(scenario) {
    const clues = (scenario.clues || []).map((c) => ({
      id: `hunt_${c.id}`,
      label: c.label,
      value: c.value,
      isSuspicious: true,
      why: c.shortWhy || c.reaction
    }));
    // Add 1 realistic benign decoy so players practice distinguishing real vs suspicious details
    clues.push({
      id: 'hunt_decoy_time',
      label: 'Timestamp / Formatting',
      value: 'Message received at 14:22 in standard text format',
      isSuspicious: false,
      why: 'Receiving a message during daytime in normal text is harmless on its own.'
    });
    return clues;
  }

  function startRedFlagHunt(nextNodeId) {
    inDynamicHunt = true;
    ScamAudio.huntStart();
    postHuntNextNode = nextNodeId;
    huntFound = new Set();
    activeHuntItems = buildHuntItems(currentScenario);

    $('stage-scene-pill').textContent = 'Skill Drill • Red Flag Hunt';
    $('stage-progress-fill').style.width = '82%';

    layerBg.innerHTML = ScamBackgrounds.render('cyber_room');
    renderCharacters({ left: { id: 'alex', state: 'looking_phone' }, right: { id: 'mentor', state: 'pointing' } }, 'mentor', true);
    typeDialogue('mentor', 'Quick Red Flag Hunt! Tap every suspicious part of the message on the right before we wrap up!');

    btnContinue.classList.add('hidden');
    choicesPanel.classList.add('hidden');
    renderHuntPanel();
  }

  function renderHuntPanel() {
    const res = ScamDevices.render(
      { type: 'red_flag_hunt', huntItems: activeHuntItems, windowTitle: 'Red Flag Hunt — Tap Suspicious Parts' },
      { huntFound }
    );
    deviceBarTitle.textContent = res.barTitle;
    interactiveContainer.innerHTML = res.html;
    const totalFlags = activeHuntItems.filter((i) => i.isSuspicious).length;
    clueTracker.classList.remove('hidden');
    clueTrackerText.textContent = `${huntFound.size} / ${totalFlags}`;

    interactiveContainer.querySelectorAll('[data-hunt-id]').forEach((el) => {
      const onTap = () => {
        const hid = el.getAttribute('data-hunt-id');
        const item = activeHuntItems.find((i) => i.id === hid);
        if (!item) return;

        if (!item.isSuspicious) {
          el.classList.add('hunt-wrong');
          ScamAudio.alert();
          typeDialogue('mentor', `Not quite! "${item.label}" is normal—look for fake domains, urgency, or risky demands.`);
          setTimeout(() => el.classList.remove('hunt-wrong'), 500);
          return;
        }

        if (!huntFound.has(hid)) {
          huntFound.add(hid);
          runPoints += 15;
          progress.cluesFoundTotal += 1;
          if (progress.cluesFoundTotal >= 8) unlockBadge('clue_detective');
          saveProgress();
          ScamAudio.clueFound();
          typeDialogue('alex', `Nice! Found it: ${item.why}`);
          renderHuntPanel();
        }
      };
      el.addEventListener('click', onTap);
    });

    const doneBtn = interactiveContainer.querySelector('[data-device-action="finish_hunt"]');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        ScamAudio.reward();
        inDynamicHunt = false;
        clueTracker.classList.add('hidden');
        renderNode(postHuntNextNode);
      });
    }
  }

  function bindInteractiveHandlers(node) {
    interactiveContainer.querySelectorAll('[data-clue-id]').forEach((el) => {
      const handleInspect = () => {
        const clueId = el.getAttribute('data-clue-id');
        if (!node.device || !node.device.inspectMode) return;
        const clue = (currentScenario.clues || []).find((c) => c.id === clueId);
        if (!clue) return;

        if (!inspectedClues.has(clueId)) {
          inspectedClues.add(clueId);
          runPoints += 10;
          progress.cluesFoundTotal += 1;
          if (progress.cluesFoundTotal >= 8) unlockBadge('clue_detective');
          saveProgress();
          ScamAudio.clueFound();
        } else {
          ScamAudio.click();
        }

        renderDeviceForNode(node, false);
        clueTracker.classList.remove('hidden');
        clueTrackerText.textContent = `${inspectedClues.size} / ${currentScenario.clues.length}`;

        const reactedChars = { ...(node.chars || {}) };
        if (reactedChars.left && reactedChars.left.id === 'alex') {
          reactedChars.left = { id: 'alex', state: clue.alexState || 'surprised' };
        } else if (reactedChars.center && reactedChars.center.id === 'alex') {
          reactedChars.center = { id: 'alex', state: clue.alexState || 'surprised' };
        }
        renderCharacters(reactedChars, 'alex', true);
        typeDialogue('alex', clue.reaction);
      };
      el.addEventListener('click', handleInspect);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleInspect();
        }
      });
    });

    interactiveContainer.querySelectorAll('[data-device-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-device-action');
        if (act === 'finish_hunt') ScamAudio.reward();
        else if (act === 'replay' || act === 'stories') ScamAudio.page();
        else ScamAudio.tap();
        if (act === 'advance' && node.next) renderNode(node.next);
        else if (act === 'replay' && currentScenario) startEpisode(currentScenario.id);
        else if (act === 'stories') openStoriesScreen();
      });
    });

    const simForm = $('sim-phish-form');
    if (simForm) {
      simForm.addEventListener('submit', (e) => {
        e.preventDefault();
        ScamAudio.send();
        runPath = 'risky';
        renderNode(node.device.onSubmitNext);
      });
    }
    const simAbort = $('btn-sim-abort');
    if (simAbort) {
      simAbort.addEventListener('click', () => {
        ScamAudio.cancel();
        runPoints += 25;
        runPath = 'safe';
        renderNode(node.device.onAbortNext);
      });
    }
  }

  function recordCategoryOutcome(category, safeOutcome) {
    const key = category || 'General';
    if (!progress.categoryStats[key]) {
      progress.categoryStats[key] = { safe: 0, risky: 0 };
    }
    if (safeOutcome) progress.categoryStats[key].safe += 1;
    else progress.categoryStats[key].risky += 1;
  }

  function renderDeviceForNode(node, playSceneSound = true) {
    const authoredDevice = !!node.device;
    let deviceSpec = node.device ? { ...node.device } : null;

    if (node.isEnding) {
      const safeOutcome = runPath === 'safe';
      const firstBonus = firstStepSafe ? 40 : 0;
      const totalEarned = runPoints + firstBonus + (safeOutcome ? 30 : 20);

      progress.totalScore += totalEarned;
      if (safeOutcome) {
        progress.streak += 1;
        progress.bestStreak = Math.max(progress.bestStreak, progress.streak);
        if (progress.streak >= 3) unlockBadge('streak_3');
      } else {
        progress.streak = 0;
      }
      if (firstStepSafe) unlockBadge('first_step_hero');

      progress.completed[currentScenario.id] = {
        bestScore: Math.max(totalEarned, (progress.completed[currentScenario.id] && progress.completed[currentScenario.id].bestScore) || 0),
        safeOutcome
      };
      recordCategoryOutcome(currentScenario.category, safeOutcome);
      saveProgress();

      unlockBadge('first_story');
      unlockBadge(currentScenario.badgeId);
      if (Object.keys(progress.completed).length >= window.ScamScenarios.EPISODES.length) {
        unlockBadge('all_12_master');
      }

      deviceSpec = {
        type: 'ending_card',
        safeOutcome,
        title: node.endingTitle,
        outcomeText: safeOutcome
          ? `Awesome! You avoided the trap safely in "${currentScenario.title}".`
          : `You tested the trap safely in the simulator and mastered how to stop it next time!`,
        pointsEarned: totalEarned,
        huntCount: huntFound.size,
        firstStepBonus: firstStepSafe,
        badgeUnlocked: currentScenario.badgeName,
        lesson: node.endingLesson
      };
    } else if (!deviceSpec) {
      // Even in opening normal-life scene, show a clean preview card on the right panel
      deviceSpec = {
        type: 'phone_notification',
        appIcon: '📱',
        appName: currentScenario.title || 'ScamSim',
        title: currentScenario.setting || 'Everyday Scene',
        preview: 'Watch Alex’s story unfold on the left, then inspect incoming messages right here!'
      };
    } else {
      deviceSpec.clues = currentScenario.clues || [];
      if (node.protectionTips) deviceSpec.tips = node.protectionTips;
    }

    if (playSceneSound) {
      const hasSceneSound = (name) => Array.isArray(node.sfx) && node.sfx.includes(name);
      switch (deviceSpec.type) {
        case 'phone_notification':
          if (authoredDevice && !hasSceneSound('notification')) ScamAudio.incomingMessage();
          break;
        case 'phone_email':
        case 'phone_sms':
        case 'phone_social':
          if (!hasSceneSound('notification')) ScamAudio.incomingMessage();
          break;
        case 'phone_call':
          ScamAudio.phoneRing();
          break;
        case 'phone_upi':
        case 'laptop_portal':
        case 'sim_website':
          ScamAudio.deviceOpen();
          break;
        case 'consequence_alert':
          if (!hasSceneSound(deviceSpec.safe ? 'success' : 'alert')) {
            if (deviceSpec.safe) ScamAudio.success();
            else ScamAudio.alert();
          }
          break;
        case 'protection_card':
          if (!hasSceneSound('success')) ScamAudio.clueFound();
          break;
        case 'ending_card':
          if (!hasSceneSound('success')) ScamAudio.ending(deviceSpec.safeOutcome);
          break;
      }
    }

    const res = ScamDevices.render(deviceSpec, { inspectedClues, huntFound });
    deviceBarTitle.textContent = res.barTitle;
    interactiveContainer.innerHTML = res.html;
    interactiveContainer.classList.toggle('vibrating', !!deviceSpec.vibrate);

    if (node.showClueTracker && currentScenario.clues) {
      clueTracker.classList.remove('hidden');
      clueTrackerText.textContent = `${inspectedClues.size} / ${currentScenario.clues.length}`;
    } else {
      clueTracker.classList.add('hidden');
    }

    bindInteractiveHandlers(node);
  }

  function performRenderNode(nodeId, skipCount = false) {
    currentNodeId = nodeId;
    const node = currentScenario.nodes[nodeId];
    if (!node) return;
    updateSceneUrl(nodeId);
    if (currentMode === 'episode') {
      document.title = `ScamSim — ${ScamI18n.getEpisodeText(currentScenario.id, 'title', currentScenario.title)} — ${node.sceneLabel || 'Scene'}`;
    } else {
      document.title = `ScamSim — Introduction — ${node.sceneLabel || 'Scene'}`;
    }
    if (!skipCount) visitedCount += 1;

    $('stage-scene-pill').textContent = node.sceneLabel || 'Scene';
    const totalEst = Object.keys(currentScenario.nodes).length + 1;
    const pct = node.isEnding ? 100 : Math.min(92, Math.round((visitedCount / totalEst) * 100));
    $('stage-progress-fill').style.width = `${Math.max(12, pct)}%`;

    const targetBg = node.bg || currentScenario.bg || 'bedroom';
    if (targetBg !== currentBg) {
      currentBg = targetBg;
      layerBg.innerHTML = ScamBackgrounds.render(targetBg);
      renderAtmosphere(targetBg);
      if (!skipCount) ScamAudio.ambience(targetBg);
    }
    stageViewport.classList.toggle('camera-focus-phone', node.cameraFocus === 'phone');

    if (Array.isArray(node.sfx)) {
      node.sfx.forEach((s) => { if (ScamAudio[s]) ScamAudio[s](); });
    }

    renderCharacters(node.chars, node.speaker, true);
    renderDeviceForNode(node, !skipCount);

    const localizedText = currentMode === 'episode'
      ? ScamI18n.getNodeText(currentScenario.id, nodeId, node.text)
      : node.text;
    typeDialogue(node.speaker, localizedText);

    if (node.choices && node.choices.length) {
      btnContinue.classList.add('hidden');
      choicesPanel.classList.remove('hidden');
      choicesPanel.innerHTML = node.choices.map((ch, i) => {
        const lbl = currentMode === 'episode'
          ? ScamI18n.getChoiceLabel(currentScenario.id, nodeId, i, ch.label)
          : ch.label;
        return `<button class="choice-btn" data-choice-index="${i}">${lbl}</button>`;
      }).join('');

      choicesPanel.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-choice-index'));
          const chosen = node.choices[idx];
          if (chosen.path === 'safe') ScamAudio.choiceSafe();
          else if (chosen.path === 'risky') ScamAudio.choiceRisky();
          else ScamAudio.choice();
          if (chosen.action === 'start_story_1') {
            progress.seenIntro = true;
            saveProgress();
            startEpisode('ep1_phishing');
            return;
          }
          if (chosen.action === 'open_stories') {
            progress.seenIntro = true;
            saveProgress();
            openStoriesScreen();
            return;
          }
          if (!madeFirstChoice) {
            madeFirstChoice = true;
            if (chosen.path === 'safe') firstStepSafe = true;
          }
          if (typeof chosen.points === 'number') runPoints += chosen.points;
          if (chosen.path) runPath = chosen.path === 'risky' ? 'risky' : 'safe';
          if (chosen.next) renderNode(chosen.next);
        });
      });
    } else if (node.next) {
      choicesPanel.classList.add('hidden');
      choicesPanel.innerHTML = '';
      btnContinue.classList.remove('hidden');
    } else {
      choicesPanel.classList.add('hidden');
      choicesPanel.innerHTML = '';
      btnContinue.classList.add('hidden');
    }
  }

  function renderNode(nodeId) {
    const node = currentScenario && currentScenario.nodes[nodeId];
    if (!node) return;
    const nextBg = node.bg || currentScenario.bg || 'bedroom';
    if (currentBg && nextBg !== currentBg) {
      curtainLabel.textContent = node.sceneLabel || 'Next Scene';
      sceneCurtain.classList.add('active');
      ScamAudio.transition();
      setTimeout(() => {
        performRenderNode(nodeId);
        setTimeout(() => sceneCurtain.classList.remove('active'), 160);
      }, 240);
    } else {
      performRenderNode(nodeId);
    }
  }

  function handleContinue() {
    if (inDynamicHunt || !currentScenario || !currentNodeId) return;
    const node = currentScenario.nodes[currentNodeId];
    if (!node) return;
    if (isTyping) {
      finishTyping();
      return;
    }
    if (node.next) {
      ScamAudio.click();
      // Inject interactive Red Flag Hunt right before Protection Checklist in episodes!
      const nextNode = currentScenario.nodes[node.next];
      if (
        currentMode === 'episode' &&
        nextNode &&
        nextNode.device &&
        nextNode.device.type === 'protection_card' &&
        (currentScenario.clues || []).length > 0
      ) {
        startRedFlagHunt(node.next);
        return;
      }
      renderNode(node.next);
    }
  }

  function openStoriesScreen(fromRoute) {
    if (!fromRoute) {
      navigate('/stories');
      return;
    }
    ScamAudio.page();
    ScamAudio.stopSpeech();
    renderStoriesGrid();
    switchScreen(screenStories);
  }

  function openReportModal(fromRoute) {
    if (!fromRoute) {
      navigate('/report');
      return;
    }
    ScamAudio.modal();
    const rank = getRank(progress.totalScore);
    $('stat-total-score').textContent = progress.totalScore;
    $('stat-rank-label').textContent = `${rank.icon} ${ScamI18n.t(rank.key)}`;
    $('stat-best-streak').textContent = `${progress.bestStreak} 🔥`;

    const cats = Object.entries(progress.categoryStats);
    const strongCats = cats.filter(([, v]) => v.safe > 0 && v.risky === 0).map(([k]) => k);
    const weakCats = cats.filter(([, v]) => v.risky > 0).map(([k]) => k);

    let diag = 'Play stories to build your personal Scam Report Card!';
    if (cats.length) {
      const sPart = strongCats.length ? `Strong at: ${strongCats.join(', ')}` : 'Keep practicing safe first-step checks';
      const wPart = weakCats.length ? ` • Needs practice on: ${weakCats.join(', ')}` : ' • Zero risky slips so far!';
      diag = sPart + wPart;
    }
    $('report-diagnosis').textContent = diag;

    $('report-categories').innerHTML = cats.length
      ? cats.map(([cat, v]) => {
          const cls = v.risky > 0 ? 'weak' : 'strong';
          return `<div class="report-cat-card ${cls}"><strong>${cat}</strong><br/>Safe: ${v.safe} • Slips: ${v.risky}</div>`;
        }).join('')
      : `<div class="report-cat-card">No episodes completed yet.</div>`;

    $('achievements-list').innerHTML = ACHIEVEMENTS_CATALOG.map((ach) => {
      const unlocked = progress.badges.includes(ach.id);
      return `
        <div class="ach-item ${unlocked ? 'unlocked' : ''}">
          <span class="ach-icon">${ach.icon}</span>
          <div>
            <div class="ach-title">${ach.title} ${unlocked ? '✓' : ''}</div>
            <div class="ach-desc">${ach.desc}</div>
          </div>
        </div>
      `;
    }).join('');
    $('modal-report').classList.remove('hidden');
  }

  function openLeaderboardModal(fromRoute) {
    if (!fromRoute) {
      navigate('/leaderboard');
      return;
    }
    ScamAudio.modal();
    const combined = [
      ...SEEDED_RIVALS.map((r) => ({ ...r, isMe: false })),
      { nickname: progress.nickname || 'Player', score: progress.totalScore, outfit: progress.outfit, isMe: true }
    ].sort((a, b) => b.score - a.score).slice(0, 10);

    $('leaderboard-list').innerHTML = combined.map((row, idx) => {
      const rank = getRank(row.score);
      const color = (ScamCharacters.getOutfitColors().find((o) => o.id === row.outfit) || {}).main || '#0d9488';
      return `
        <div class="lb-row ${row.isMe ? 'me' : ''}">
          <span class="lb-rank">#${idx + 1}</span>
          <span class="lb-name">
            <span class="avatar-swatch" style="background:${color};"></span>
            <span>${escapeHtml(row.nickname)}${row.isMe ? ' (You)' : ''}</span>
            <span class="rank-mini">${rank.icon} ${ScamI18n.t(rank.key)}</span>
          </span>
          <span class="lb-score">${row.score} pts</span>
        </div>
      `;
    }).join('');
    $('modal-leaderboard').classList.remove('hidden');
  }

  function renderDailyChallenge() {
    const pool = ScamI18n.getDailyChallenges();
    const item = pool[dailyIndex % pool.length];
    const lang = ScamI18n.getLang();
    const msg = lang === 'te' ? item.teMsg : item.enMsg;
    const why = lang === 'te' ? item.teWhy : item.enWhy;
    const answered = progress.dailyAnswered[item.id];

    $('daily-body').innerHTML = `
      <div class="daily-msg-card">
        <div class="daily-msg-head">From: ${item.sender}</div>
        <div class="daily-msg-body">${msg}</div>
      </div>
      <div class="daily-actions">
        <button class="comic-btn comic-btn-danger" data-daily-guess="scam" ${answered ? 'disabled' : ''}>🚩 It's a SCAM</button>
        <button class="comic-btn comic-btn-safe" data-daily-guess="genuine" ${answered ? 'disabled' : ''}>✅ It's GENUINE</button>
      </div>
      <div id="daily-feedback-area">
        ${answered ? `<div class="daily-feedback ${answered.correct ? 'ok' : 'no'}">${why}</div>` : ''}
      </div>
    `;

    $('daily-body').querySelectorAll('[data-daily-guess]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const guessIsScam = btn.getAttribute('data-daily-guess') === 'scam';
        const correct = guessIsScam === item.isScam;
        progress.dailyAnswered[item.id] = { correct };
        if (correct) {
          progress.totalScore += 25;
          ScamAudio.success();
          showToast('⚡ +25 pts! Great judgment!');
        } else {
          ScamAudio.alert();
        }
        saveProgress();
        renderDailyChallenge();
      });
    });
  }

  function openDailyModal(fromRoute) {
    if (!fromRoute) {
      navigate('/daily');
      return;
    }
    ScamAudio.modal();
    ScamAudio.incomingMessage();
    renderDailyChallenge();
    $('modal-daily').classList.remove('hidden');
  }

  function openCaseFilesModal(fromRoute) {
    if (!fromRoute) {
      navigate('/cases');
      return;
    }
    ScamAudio.modal();
    const cases = window.ScamScenarios.EPISODES.filter((episode) => episode.category === 'Case Study');
    $('case-files-list').innerHTML = cases.map((episode) => `
      <article class="case-file-item">
        <h4>${episode.title}</h4>
        <button class="comic-btn comic-btn-primary" data-episode-id="${episode.id}" aria-label="${ScamI18n.t('playCase')}: ${episode.title}">
          ${ScamI18n.t('playCase')}
        </button>
      </article>
    `).join('');
    $('modal-case-files').classList.remove('hidden');
  }

  function openProfileModal(fromRoute) {
    if (!fromRoute) {
      navigate('/profile');
      return;
    }
    ScamAudio.modal();
    $('profile-nickname-input').value = progress.nickname || 'Player';
    renderOutfitSwatches('profile-outfit-swatches', () => {});
    initTitleVisuals();
    $('modal-profile').classList.remove('hidden');
  }

  function bindGlobalEvents() {
    document.addEventListener('pointerdown', () => ScamAudio.unlock(), { once: true });
    document.addEventListener('keydown', () => ScamAudio.unlock(), { once: true });
    document.addEventListener('input', (event) => {
      if (!event.target.matches('input, textarea')) return;
      const now = Date.now();
      if (now - lastTypingSoundAt < 90) return;
      lastTypingSoundAt = now;
      ScamAudio.typing();
    });

    $('title-nickname-input').value = progress.nickname === 'Player' ? '' : progress.nickname;
    $('title-nickname-input').addEventListener('input', (e) => {
      progress.nickname = e.target.value.trim().slice(0, 16) || 'Player';
      saveProgress();
    });

    $('btn-start-game').addEventListener('click', () => {
      const nick = $('title-nickname-input').value.trim().slice(0, 16);
      if (nick) progress.nickname = nick;
      saveProgress();
      continueAfterThemeChoice(() => {
        if (!progress.seenIntro) startIntro();
        else openStoriesScreen();
      });
    });

    $('btn-skip-to-stories').addEventListener('click', () => {
      const nick = $('title-nickname-input').value.trim().slice(0, 16);
      if (nick) progress.nickname = nick;
      progress.seenIntro = true;
      saveProgress();
      continueAfterThemeChoice(openStoriesScreen);
    });

    $('btn-replay-intro').addEventListener('click', startIntro);
    $('btn-back-stories').addEventListener('click', openStoriesScreen);
    $('btn-nav-play').addEventListener('click', openStoriesScreen);
    $('btn-home').addEventListener('click', () => {
      if (screenGame.classList.contains('active')) openStoriesScreen();
      else { navigate('/'); }
    });

    $('stories-grid').addEventListener('click', (e) => {
      const card = e.target.closest('.story-card');
      const btn = e.target.closest('[data-episode-id]') || (card && card.querySelector('[data-episode-id]'));
      if (btn) startEpisode(btn.getAttribute('data-episode-id'));
    });
    $('story-search').addEventListener('input', renderStoriesGrid);

    btnContinue.addEventListener('click', handleContinue);

    document.addEventListener('keydown', (e) => {
      if (!screenGame.classList.contains('active') || inDynamicHunt) return;
      if (['INPUT', 'TEXTAREA', 'BUTTON'].includes(document.activeElement.tagName)) return;
      if (e.key === ' ' || e.key === 'Enter') {
        const node = currentScenario && currentScenario.nodes[currentNodeId];
        if (node && (isTyping || node.next)) {
          e.preventDefault();
          handleContinue();
        }
      }
    });

    // Language toggle (Title & HUD)
    const toggleLangHandler = () => {
      const next = ScamI18n.toggleLang();
      progress.lang = next;
      saveProgress();
      applyTranslations();
      applyTheme(progress.theme || 'light', false);
      ScamAudio.page();
      showToast(next === 'te' ? 'తెలుగు భాష ఎంచుకోబడింది (మొదటి 4 కథలు)' : 'English language active');
    };
    $('btn-lang-toggle').addEventListener('click', toggleLangHandler);
    $('btn-title-lang').addEventListener('click', toggleLangHandler);

    // Audio HUD toggles
    $('btn-music-toggle').addEventListener('click', () => {
      const on = ScamAudio.toggleMusic();
      const btn = $('btn-music-toggle');
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? '🎵' : '🔇';
      btn.title = on ? 'Turn music off' : 'Turn music on';
    });
    const toggleTheme = () => applyTheme(progress.theme === 'dark' ? 'light' : 'dark');
    $('btn-theme-toggle').addEventListener('click', toggleTheme);
    $('btn-title-theme-toggle').addEventListener('click', toggleTheme);
    $('modal-theme-choice').querySelectorAll('[data-theme-choice]').forEach((button) => {
      button.addEventListener('click', () => {
        applyTheme(button.getAttribute('data-theme-choice'));
        $('modal-theme-choice').classList.add('hidden');
        const action = afterThemeChoice;
        afterThemeChoice = null;
        if (action) action();
      });
    });
    $('btn-sfx-toggle').addEventListener('click', () => {
      const on = ScamAudio.toggleSfx();
      const btn = $('btn-sfx-toggle');
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
      $('icon-sfx').textContent = on ? '🔊' : '🔇';
    });
    $('btn-voice-toggle').addEventListener('click', () => {
      const on = ScamAudio.toggleVoice();
      const btn = $('btn-voice-toggle');
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    // Modals
    $('btn-profile-open').addEventListener('click', openProfileModal);
    $('btn-save-profile').addEventListener('click', () => {
      progress.nickname = $('profile-nickname-input').value.trim().slice(0, 16) || 'Player';
      saveProgress();
      $('title-nickname-input').value = progress.nickname;
      $('modal-profile').classList.add('hidden');
      ScamAudio.success();
      showToast(`Saved profile for ${progress.nickname}!`);
    });
    $('btn-report-open').addEventListener('click', openReportModal);
    $('btn-leaderboard-open').addEventListener('click', openLeaderboardModal);
    $('btn-daily-open').addEventListener('click', openDailyModal);
    $('btn-case-files-open').addEventListener('click', openCaseFilesModal);
    $('case-files-list').addEventListener('click', (event) => {
      const button = event.target.closest('[data-episode-id]');
      if (button) startEpisode(button.getAttribute('data-episode-id'));
    });
    $('btn-daily-next').addEventListener('click', () => {
      ScamAudio.incomingMessage();
      dailyIndex += 1;
      renderDailyChallenge();
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ScamAudio.click();
        $(btn.getAttribute('data-close-modal')).classList.add('hidden');
        if (window.location.hash !== '#/stories') {
          navigate('/stories');
        }
      });
    });

    $('btn-reset-progress').addEventListener('click', () => {
      progress = {
        nickname: progress.nickname,
        outfit: progress.outfit,
        lang: progress.lang,
        theme: progress.theme,
        totalScore: 0,
        streak: 0,
        bestStreak: 0,
        completed: {},
        categoryStats: {},
        cluesFoundTotal: 0,
        badges: [],
        seenIntro: false,
        dailyAnswered: {}
      };
      saveProgress();
      renderStoriesGrid();
      ScamAudio.alert();
      showToast('Progress reset.');
    });

    let lastHoverSoundAt = 0;
    document.addEventListener('pointerover', (event) => {
      const interactive = event.target.closest('button, .story-card, .choice-btn');
      if (!interactive) return;
      const now = Date.now();
      if (now - lastHoverSoundAt < 180) return;
      lastHoverSoundAt = now;
      ScamAudio.hover();
    });
  }

  function init() {
    ScamCharacters.setAlexOutfit(progress.outfit);
    ScamI18n.setLang(progress.lang);
    renderOutfitSwatches('title-outfit-swatches');
    initTitleVisuals();
    applyTranslations();
    renderStoriesGrid();
    bindGlobalEvents();
    $('btn-sfx-toggle').classList.add('active');
    $('btn-music-toggle').classList.toggle('active', ScamAudio.isMusicEnabled());
    $('btn-music-toggle').setAttribute('aria-pressed', String(ScamAudio.isMusicEnabled()));
    $('btn-music-toggle').textContent = ScamAudio.isMusicEnabled() ? '🎵' : '🔇';
    $('btn-music-toggle').title = ScamAudio.isMusicEnabled() ? 'Turn music off' : 'Turn music on';
    applyTheme(progress.theme || 'light', false);
    window.addEventListener('hashchange', applyRoute);
    if (!window.location.hash) {
      history.replaceState(null, '', '#/');
    }
    applyRoute();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
