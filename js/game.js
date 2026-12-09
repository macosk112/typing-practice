// Pastel Sky Typer — Main Falling Words Game Engine & Kid-Friendly UI Controller
(function () {
  const PROGRESS_STORAGE_KEY = 'pastel_typer_progress_v1';
  const SETTINGS_STORAGE_KEY = 'pastel_typer_settings_v1';
  const MAX_HEARTS = 5;

  const SPEED_MULTIPLIERS = {
    slow: { fall: 0.72, spawn: 1.28, label: '🐢 Slow' },
    normal: { fall: 1.0, spawn: 1.0, label: '🐰 Normal' },
    fast: { fall: 1.32, spawn: 0.82, label: '🚀 Fast' }
  };

  const SPARKLE_COLORS = ['#FF9EBB', '#7CE0B8', '#89CAFF', '#FFD166', '#B99AFF', '#FFB88C'];

  // State
  let progress = loadProgress();
  let settings = loadSettings();

  let currentTrackId = settings.track || 'en';
  let speedMode = settings.speed || 'normal';
  let keyboardVisible = settings.kbVisible !== false;

  // Active Game Session State
  let activeUnit = null;
  let activeTrackId = 'en';
  let isPlaying = false;
  let isPaused = false;
  let endlessMode = false;
  let scoreWords = 0;
  let hearts = MAX_HEARTS;

  let bubbles = [];
  let nextBubbleId = 1;
  let lockedBubbleId = null;
  let recentWords = [];

  let rafId = null;
  let lastFrameTime = 0;
  let spawnTimerMs = 0;
  let shiftHeld = false;
  let virtualShiftLatched = false;
  let toastTimeout = null;

  // DOM Elements
  const homeScreen = document.getElementById('home-screen');
  const gameScreen = document.getElementById('game-screen');
  const unitsGrid = document.getElementById('units-grid');
  const homeTotalWords = document.getElementById('home-total-words');
  const trackSummaryText = document.getElementById('track-summary-text');
  const homeSoundBtn = document.getElementById('home-sound-btn');
  const resetProgressBtn = document.getElementById('reset-progress-btn');

  const backToMapBtn = document.getElementById('back-to-map-btn');
  const hudUnitIcon = document.getElementById('hud-unit-icon');
  const hudUnitTitle = document.getElementById('hud-unit-title');
  const hudUnitKeys = document.getElementById('hud-unit-keys');
  const scorePill = document.getElementById('score-pill');
  const hudScoreWords = document.getElementById('hud-score-words');
  const hudGoalLabel = document.getElementById('hud-goal-label');
  const hudBestLabel = document.getElementById('hud-best-label');
  const hudGoalFill = document.getElementById('hud-goal-fill');
  const hudHearts = document.getElementById('hud-hearts');
  const gameSpeedBtn = document.getElementById('game-speed-btn');
  const toggleKbBtn = document.getElementById('toggle-kb-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const gameSoundBtn = document.getElementById('game-sound-btn');

  const playfield = document.getElementById('playfield');
  const bubblesLayer = document.getElementById('bubbles-layer');
  const fxLayer = document.getElementById('fx-layer');
  const helperToast = document.getElementById('helper-toast');

  const keyboardDock = document.getElementById('keyboard-dock');
  const visualKeyboard = document.getElementById('visual-keyboard');
  const activeFingerDot = document.getElementById('active-finger-dot');
  const fingerText = document.getElementById('finger-text');

  const modalOverlay = document.getElementById('modal-overlay');
  const modalEmoji = document.getElementById('modal-emoji');
  const modalTitle = document.getElementById('modal-title');
  const modalStars = document.getElementById('modal-stars');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalWordCount = document.getElementById('modal-word-count');
  const modalBestNote = document.getElementById('modal-best-note');
  const modalButtons = document.getElementById('modal-buttons');

  const keyDomMap = {};

  // =========================================================================
  // Persistence Helpers
  // =========================================================================
  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({
          track: currentTrackId,
          speed: speedMode,
          kbVisible: keyboardVisible
        })
      );
    } catch (_) {}
  }

  function getUnitRecord(unitId) {
    return progress[unitId] || { stars: 0, bestWords: 0 };
  }

  function updateUnitRecord(unitId, wordsAchieved, starsEarned) {
    const prev = getUnitRecord(unitId);
    progress[unitId] = {
      stars: Math.max(prev.stars || 0, starsEarned || 0),
      bestWords: Math.max(prev.bestWords || 0, wordsAchieved || 0)
    };
    saveProgress();
  }

  function computeTotalBestWords() {
    return Object.values(progress).reduce((sum, item) => sum + (item.bestWords || 0), 0);
  }

  // =========================================================================
  // Build On-Screen Visual Keyboard
  // =========================================================================
  function buildVisualKeyboard() {
    visualKeyboard.innerHTML = '';
    KeyboardData.KEYBOARD_ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'kb-row';

      row.forEach((key) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.tabIndex = -1;
        const fingerInfo = KeyboardData.FINGERS[key.finger];
        btn.className = 'kb-key ' + (fingerInfo ? fingerInfo.colorClass : '');
        if (key.wide) btn.classList.add('wide-shift');
        if (key.space) btn.classList.add('space-key');
        if (key.home) btn.classList.add('home-key');
        if (key.bump) btn.classList.add('home-bump');

        if (key.special) {
          const span = document.createElement('span');
          span.className = 'key-main';
          span.textContent = key.label;
          btn.appendChild(span);
        } else {
          const corner = document.createElement('span');
          corner.className = 'key-corner';
          const main = document.createElement('span');
          main.className = 'key-main';
          btn.appendChild(corner);
          btn.appendChild(main);
        }

        // Allow clicking keys on screen (great for touchscreens or helping a young kid!)
        btn.addEventListener('click', () => {
          if (!isPlaying || isPaused) return;
          if (key.special === 'shift') {
            virtualShiftLatched = !virtualShiftLatched;
            refreshKeyboardGuide();
            return;
          }
          const guideLang = getCurrentKeyboardLang();
          const useShift = shiftHeld || virtualShiftLatched;
          let emitted = ' ';
          if (!key.special) {
            if (guideLang === 'th') {
              emitted = useShift ? key.thShift : key.th;
            } else {
              emitted = useShift ? key.enShift : key.en;
            }
          }
          virtualShiftLatched = false;
          flashKeyElement(key.code);
          handleTypedChar(emitted);
        });

        keyDomMap[key.code] = { el: btn, def: key };
        rowEl.appendChild(btn);
      });

      visualKeyboard.appendChild(rowEl);
    });
  }

  function flashKeyElement(code) {
    const entry = keyDomMap[code];
    if (!entry) return;
    entry.el.classList.add('pressed-now');
    setTimeout(() => {
      entry.el.classList.remove('pressed-now');
    }, 110);
  }

  // =========================================================================
  // Home Screen & Lesson Map Rendering
  // =========================================================================
  function renderHomeScreen() {
    homeTotalWords.textContent = computeTotalBestWords();
    updateSoundButtonsUI();
    updateSpeedButtonsUI();

    // Update Track Tabs
    document.querySelectorAll('.track-tab').forEach((tab) => {
      const isSelected = tab.dataset.track === currentTrackId;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    // Update Tip Banner
    if (currentTrackId === 'en') {
      trackSummaryText.innerHTML =
        'Start at <strong>Unit 1</strong> on standard home keys (<code>f d j k</code> → <code>a s d f j k l ;</code>) with small letters, then step up to <strong>Capitals</strong> &amp; <strong>Eng+ไทย Mix</strong>! Score = Correct Words!';
    } else if (currentTrackId === 'th') {
      trackSummaryText.innerHTML =
        'เริ่มจากแป้นเหย้ามาตรฐาน (<code>ฟ ห ก ด ่ า ส ว</code>) ค่อยๆ ไต่ระดับจากง่ายไปยาก จนถึงด่านผสมไทย+อังกฤษ! นับคะแนนจากจำนวน <strong>คำที่พิมพ์ถูก</strong>!';
    } else {
      trackSummaryText.innerHTML =
        '<strong>English + ภาษาไทย</strong> fall together in the same lesson! Switch your keyboard language (<code>🌐</code>) as bubbles appear &amp; watch English Capitals!';
    }

    // Render Unit Cards
    const track = LessonsData.TRACKS[currentTrackId];
    unitsGrid.innerHTML = '';

    // Find first unit without stars to highlight as "Next Up!"
    let recommendedFound = false;

    track.units.forEach((unit) => {
      const rec = getUnitRecord(unit.id);
      const isNext = !recommendedFound && rec.stars === 0;
      if (isNext) recommendedFound = true;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `unit-card theme-${unit.theme}` + (isNext ? ' recommended-next' : '');

      let starsHtml = '';
      for (let s = 1; s <= 3; s++) {
        starsHtml += `<span class="${s <= rec.stars ? 'star-earned' : 'star-empty'}">★</span>`;
      }

      const nextRibbon = isNext
        ? `<div class="next-up-ribbon">${unit.unitNum === 1 ? 'Start Here! 🌟' : 'Next Up! ✨'}</div>`
        : '';

      const bestText =
        rec.bestWords > 0 ? `🏅 Best: ${rec.bestWords} Words` : `🎯 Goal: ${unit.goalWords} Words`;

      card.innerHTML = `
        ${nextRibbon}
        <div>
          <div class="unit-card-top">
            <span class="unit-step-pill">Unit ${unit.unitNum}${unit.isMixed ? ' • MIX' : ''}</span>
            <span class="unit-stars" aria-label="${rec.stars} of 3 stars">${starsHtml}</span>
          </div>
          <div class="unit-main">
            <div class="unit-icon" aria-hidden="true">${unit.icon}</div>
            <div>
              <h3 class="unit-title">${unit.title}</h3>
              <p class="unit-sub">${unit.subtitleTh}</p>
              <p class="unit-desc">${unit.description}</p>
            </div>
          </div>
          <div class="unit-keys-pill">${escapeHtml(unit.keysBadge)}</div>
        </div>
        <div class="unit-card-footer">
          <span>${bestText}</span>
          <span class="play-chip">Play ▶</span>
        </div>
      `;

      card.addEventListener('click', () => {
        SoundFX.playClick();
        startUnit(currentTrackId, unit.id);
      });

      unitsGrid.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // =========================================================================
  // Starting & Managing a Lesson Session
  // =========================================================================
  function startUnit(trackId, unitId) {
    const track = LessonsData.TRACKS[trackId];
    if (!track) return;
    const unit = track.units.find((u) => u.id === unitId);
    if (!unit) return;

    activeTrackId = trackId;
    activeUnit = unit;
    isPlaying = true;
    isPaused = false;
    endlessMode = false;
    scoreWords = 0;
    hearts = MAX_HEARTS;
    lockedBubbleId = null;
    recentWords = [];
    virtualShiftLatched = false;

    clearAllBubbles();
    fxLayer.innerHTML = '';
    hideHelperToast();
    closeModal();

    // Switch Screens
    homeScreen.classList.remove('active');
    gameScreen.classList.add('active');

    // Populate HUD
    hudUnitIcon.textContent = unit.icon;
    hudUnitTitle.textContent = `Unit ${unit.unitNum}: ${unit.title}`;
    hudUnitKeys.textContent = unit.keysBadge;
    keyboardDock.classList.toggle('collapsed', !keyboardVisible);
    toggleKbBtn.classList.toggle('active-toggle', keyboardVisible);

    updateHudScoreAndGoal();
    renderHearts();
    updateSpeedButtonsUI();
    updateSoundButtonsUI();

    // Spawn first falling word right away after layout settles
    requestAnimationFrame(() => {
      spawnBubble();
      refreshKeyboardGuide();
      lastFrameTime = performance.now();
      spawnTimerMs = 0;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(gameLoop);
    });
  }

  function stopGameAndReturnHome() {
    isPlaying = false;
    isPaused = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    clearAllBubbles();
    closeModal();
    gameScreen.classList.remove('active');
    homeScreen.classList.add('active');
    renderHomeScreen();
  }

  function clearAllBubbles() {
    bubbles.forEach((b) => {
      if (b.el && b.el.parentNode) b.el.parentNode.removeChild(b.el);
    });
    bubbles = [];
    bubblesLayer.innerHTML = '';
  }

  // =========================================================================
  // Spawning & Rendering Falling Word Bubbles
  // =========================================================================
  function pickNextWord() {
    const pool = activeUnit.words;
    const activeTexts = new Set(bubbles.map((b) => b.word));
    const activeFirstChars = new Set(bubbles.map((b) => b.chars[0]));

    // Prefer words not currently visible AND with a distinct starting character
    let candidates = pool.filter(
      (w) => !activeTexts.has(w) && !activeFirstChars.has(Array.from(w)[0]) && !recentWords.includes(w)
    );
    if (candidates.length === 0) {
      candidates = pool.filter((w) => !activeTexts.has(w) && !activeFirstChars.has(Array.from(w)[0]));
    }
    if (candidates.length === 0) {
      candidates = pool.filter((w) => !activeTexts.has(w));
    }
    if (candidates.length === 0) {
      candidates = pool;
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    recentWords.push(chosen);
    if (recentWords.length > Math.min(5, Math.floor(pool.length / 2))) {
      recentWords.shift();
    }
    return chosen;
  }

  function spawnBubble() {
    if (!activeUnit || !isPlaying) return;

    const word = pickNextWord();
    const segmented = KeyboardData.segmentWordClusters(word);
    const lang = KeyboardData.detectWordLang(word);
    const id = nextBubbleId++;
    const tintIdx = id % 5;

    const el = document.createElement('div');
    el.className = `word-bubble lang-${lang} tint-${tintIdx}`;

    const bubble = {
      id,
      word,
      lang,
      chars: segmented.chars,
      clusters: segmented.clusters,
      typedIndex: 0,
      x: 60,
      y: -58,
      width: 120,
      height: 62,
      el
    };

    renderBubbleContent(bubble, false, false);
    bubblesLayer.appendChild(el);

    // Measure actual width/height & choose a clear horizontal lane
    const pfWidth = playfield.clientWidth || 900;
    const measuredW = el.offsetWidth || 120;
    const measuredH = el.offsetHeight || 62;
    bubble.width = measuredW;
    bubble.height = measuredH;

    const minX = 24;
    const maxX = Math.max(minX + 10, pfWidth - measuredW - 24);

    // Sample 7 candidate X positions and choose the one farthest from high bubbles
    let bestX = minX + Math.random() * (maxX - minX);
    let bestScore = -Infinity;
    for (let attempt = 0; attempt < 7; attempt++) {
      const candidateX = minX + Math.random() * (maxX - minX);
      let minDist = 9999;
      bubbles.forEach((other) => {
        if (other.y < 190) {
          const centerA = candidateX + measuredW / 2;
          const centerB = other.x + other.width / 2;
          const dist = Math.abs(centerA - centerB);
          if (dist < minDist) minDist = dist;
        }
      });
      if (minDist > bestScore) {
        bestScore = minDist;
        bestX = candidateX;
      }
    }

    bubble.x = bestX;
    bubble.y = -Math.min(48, measuredH - 8);
    el.style.transform = `translate3d(${bubble.x}px, ${bubble.y}px, 0)`;

    bubbles.push(bubble);
    updateBubbleTargetStyles();
    refreshKeyboardGuide();
  }

  function renderBubbleContent(bubble, isLocked, isSuggested) {
    const nextChar = bubble.chars[bubble.typedIndex];
    const nextKeyInfo = nextChar !== undefined ? KeyboardData.lookupKeyForChar(nextChar) : null;
    const needsShift = !!(nextKeyInfo && nextKeyInfo.shift);

    // Show language badge in Mixed units, plus Shift badge when next key needs Shift
    let badgesHtml = '';
    if (activeUnit && activeUnit.isMixed) {
      badgesHtml += `<span class="lang-tag ${bubble.lang}">${bubble.lang === 'th' ? 'ไทย' : 'EN'}</span>`;
    }
    if (needsShift && (isLocked || isSuggested)) {
      badgesHtml += `<span class="shift-mini-tag">⇧ Shift</span>`;
    }
    const badgeRowHtml = badgesHtml ? `<div class="bubble-badges-row">${badgesHtml}</div>` : '';

    // Render grapheme clusters so Thai combining vowels/tones NEVER split into broken dotted circles!
    let wordSpansHtml = '';
    bubble.clusters.forEach((cluster) => {
      let cls = 'cluster-todo';
      if (bubble.typedIndex >= cluster.endIndex) {
        cls = 'cluster-done';
      } else if (
        (isLocked || isSuggested) &&
        bubble.typedIndex >= cluster.startIndex &&
        bubble.typedIndex < cluster.endIndex
      ) {
        cls = 'cluster-active';
      }
      wordSpansHtml += `<span class="${cls}">${escapeHtml(cluster.text)}</span>`;
    });

    // Show mini next-key hint on locked bubble (especially helpful for multi-stroke Thai clusters!)
    let nextMiniHtml = '';
    if (isLocked && nextChar !== undefined) {
      const disp = KeyboardData.formatSingleCharDisplay(nextChar);
      nextMiniHtml = `<div class="next-key-mini">Next: <strong>${needsShift ? '⇧ + ' : ''}${escapeHtml(disp)}</strong> (${bubble.typedIndex}/${bubble.chars.length})</div>`;
    }

    bubble.el.innerHTML = `
      ${badgeRowHtml}
      <div class="word-text">${wordSpansHtml}</div>
      ${nextMiniHtml}
    `;
  }

  function getGuideBubble() {
    if (lockedBubbleId !== null) {
      const locked = bubbles.find((b) => b.id === lockedBubbleId);
      if (locked) return locked;
      lockedBubbleId = null;
    }
    if (bubbles.length === 0) return null;
    // Pick lowest bubble (closest to meadow)
    return bubbles.reduce((lowest, b) => (b.y > lowest.y ? b : lowest), bubbles[0]);
  }

  function updateBubbleTargetStyles() {
    const guide = getGuideBubble();
    bubbles.forEach((b) => {
      const isLocked = b.id === lockedBubbleId;
      const isSuggested = !isLocked && guide && b.id === guide.id && lockedBubbleId === null;
      b.el.classList.toggle('locked-target', isLocked);
      b.el.classList.toggle('suggested-target', isSuggested);
      renderBubbleContent(b, isLocked, isSuggested);
    });
  }

  // =========================================================================
  // Main Animation Loop (Falling Words)
  // =========================================================================
  function gameLoop(now) {
    if (!isPlaying) return;
    rafId = requestAnimationFrame(gameLoop);

    if (isPaused) {
      lastFrameTime = now;
      return;
    }

    const dt = Math.min((now - lastFrameTime) / 1000, 0.08);
    lastFrameTime = now;

    const mult = SPEED_MULTIPLIERS[speedMode] || SPEED_MULTIPLIERS.normal;
    const endlessBoost = endlessMode
      ? Math.min(1.45, 1 + Math.max(0, scoreWords - activeUnit.goalWords) * 0.018)
      : 1;
    const currentFallSpeed = activeUnit.fallSpeed * mult.fall * endlessBoost;
    const currentSpawnInterval = (activeUnit.spawnInterval * mult.spawn) / Math.sqrt(endlessBoost);

    // Spawn Timer
    spawnTimerMs += dt * 1000;
    const maxAllowed = endlessMode ? activeUnit.maxActive + 1 : activeUnit.maxActive;
    if (
      (bubbles.length === 0 && spawnTimerMs > 320) ||
      (bubbles.length < maxAllowed && spawnTimerMs >= currentSpawnInterval)
    ) {
      spawnTimerMs = 0;
      spawnBubble();
    }

    // Update Positions
    const groundY = (playfield.clientHeight || 400) - 28;
    const missedBubbles = [];

    bubbles.forEach((b) => {
      b.y += currentFallSpeed * dt;
      b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
      if (b.y + b.height >= groundY + 6) {
        missedBubbles.push(b);
      }
    });

    if (missedBubbles.length > 0) {
      missedBubbles.forEach((mb) => handleBubbleMissed(mb));
    }
  }

  function handleBubbleMissed(bubble) {
    removeBubble(bubble.id);
    if (lockedBubbleId === bubble.id) {
      lockedBubbleId = null;
    }
    SoundFX.playMissBubble();
    hearts = Math.max(0, hearts - 1);
    renderHearts();
    updateBubbleTargetStyles();
    refreshKeyboardGuide();

    if (hearts <= 0) {
      finishSessionOutOfHearts();
    }
  }

  function removeBubble(id) {
    const idx = bubbles.findIndex((b) => b.id === id);
    if (idx !== -1) {
      const [removed] = bubbles.splice(idx, 1);
      if (removed.el && removed.el.parentNode) {
        removed.el.parentNode.removeChild(removed.el);
      }
    }
  }

  // =========================================================================
  // Typing Input & Case/Language Smart Detection
  // =========================================================================
  function handleTypedChar(ch) {
    if (!isPlaying || isPaused || !activeUnit) return;
    if (!ch || ch.length !== 1) return;

    // 1. If locked onto an active bubble, check its next character
    if (lockedBubbleId !== null) {
      const locked = bubbles.find((b) => b.id === lockedBubbleId);
      if (!locked) {
        lockedBubbleId = null;
      } else {
        const expected = locked.chars[locked.typedIndex];
        if (ch === expected) {
          advanceBubbleProgress(locked);
        } else {
          handleMismatchFeedback(ch, expected, locked);
        }
        return;
      }
    }

    // 2. Not locked yet: find all bubbles starting with exact typed char `ch`
    const matches = bubbles.filter((b) => b.chars[0] === ch);
    if (matches.length > 0) {
      // Lock onto the lowest matching bubble (closest to ground)
      const target = matches.reduce((lowest, b) => (b.y > lowest.y ? b : lowest), matches[0]);
      lockedBubbleId = target.id;
      advanceBubbleProgress(target);
      return;
    }

    // 3. No bubble starts with `ch`: check smart hints (Language switch or Capital/Small letter!)
    const caseMatchBubble = bubbles.find((b) => b.chars[0].toLowerCase() === ch.toLowerCase());
    if (caseMatchBubble) {
      handleMismatchFeedback(ch, caseMatchBubble.chars[0], caseMatchBubble);
      return;
    }

    const guide = getGuideBubble();
    if (guide) {
      handleMismatchFeedback(ch, guide.chars[0], guide);
    }
  }

  function advanceBubbleProgress(bubble) {
    hideHelperToast();
    bubble.typedIndex += 1;

    if (bubble.typedIndex >= bubble.chars.length) {
      // Completed full word! Score +1 Word!
      const centerX = bubble.x + bubble.width / 2;
      const centerY = Math.max(36, bubble.y + bubble.height / 2);

      removeBubble(bubble.id);
      if (lockedBubbleId === bubble.id) {
        lockedBubbleId = null;
      }

      scoreWords += 1;
      SoundFX.playWordComplete();
      spawnCompletionFX(centerX, centerY);

      // Pop score showcase
      scorePill.classList.remove('score-pop');
      void scorePill.offsetWidth;
      scorePill.classList.add('score-pop');
      setTimeout(() => scorePill.classList.remove('score-pop'), 180);

      // Save high score live
      const prevRec = getUnitRecord(activeUnit.id);
      if (scoreWords > prevRec.bestWords) {
        updateUnitRecord(activeUnit.id, scoreWords, prevRec.stars);
      }

      updateHudScoreAndGoal();
      updateBubbleTargetStyles();
      refreshKeyboardGuide();

      // Check Unit Goal completion (when not yet in Endless Mode)
      if (!endlessMode && scoreWords >= activeUnit.goalWords) {
        celebrateUnitComplete();
        return;
      }

      // Keep pace lively if screen was cleared
      if (bubbles.length === 0) {
        spawnTimerMs = Math.max(spawnTimerMs, activeUnit.spawnInterval * 0.75);
      }
    } else {
      SoundFX.playKeyStep(bubble.typedIndex - 1);
      updateBubbleTargetStyles();
      refreshKeyboardGuide();
    }
  }

  function handleMismatchFeedback(typedChar, expectedChar, targetBubble) {
    const expectedIsThai = KeyboardData.isThaiChar(expectedChar);
    const typedIsThai = KeyboardData.isThaiChar(typedChar);
    const typedIsLatinKey = /[a-zA-Z;:'",.<>/?[\]\\]/.test(typedChar);

    // Friendly Keyboard Layout Detection (English vs Thai!)
    if (expectedIsThai && typedIsLatinKey) {
      SoundFX.playLanguageHint();
      showHelperToast('🌐 Switch your keyboard to ไทย (Thai)! เปลี่ยนแป้นเป็นภาษาไทยนะจ๊ะ');
      return;
    }
    if (!expectedIsThai && typedIsThai) {
      SoundFX.playLanguageHint();
      showHelperToast('🌐 Switch your keyboard to English (ABC)! เปลี่ยนแป้นเป็นภาษาอังกฤษนะจ๊ะ');
      return;
    }

    // Friendly Capital vs Small Letter Detection in English!
    if (
      !expectedIsThai &&
      expectedChar.toLowerCase() !== expectedChar.toUpperCase() &&
      typedChar.toLowerCase() === expectedChar.toLowerCase()
    ) {
      SoundFX.playWrongKey();
      triggerBubbleShake(targetBubble);
      if (expectedChar === expectedChar.toUpperCase()) {
        showHelperToast(`⇧ Capital "${expectedChar}" needed! Hold Shift + ${expectedChar.toLowerCase()}`);
      } else {
        showHelperToast(`✨ Small letter "${expectedChar}" needed! (Check Caps Lock / Shift)`);
      }
      return;
    }

    // Standard gentle wrong-key feedback
    SoundFX.playWrongKey();
    triggerBubbleShake(targetBubble);
  }

  function triggerBubbleShake(bubble) {
    if (!bubble || !bubble.el) return;
    bubble.el.classList.remove('wrong-shake');
    void bubble.el.offsetWidth;
    bubble.el.classList.add('wrong-shake');
  }

  function showHelperToast(msg) {
    helperToast.textContent = msg;
    helperToast.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      hideHelperToast();
    }, 3000);
  }

  function hideHelperToast() {
    helperToast.classList.add('hidden');
  }

  // =========================================================================
  // Visual Keyboard & Finger Guide Updates
  // =========================================================================
  function getCurrentKeyboardLang() {
    const guide = getGuideBubble();
    if (guide) return guide.lang;
    if (activeTrackId === 'th') return 'th';
    return 'en';
  }

  function refreshKeyboardGuide() {
    const guide = getGuideBubble();
    const nextChar = guide ? guide.chars[guide.typedIndex] : null;
    const keyInfo = nextChar !== null && nextChar !== undefined ? KeyboardData.lookupKeyForChar(nextChar) : null;

    const displayLang = keyInfo ? keyInfo.lang : getCurrentKeyboardLang();
    const showShiftedLabels = shiftHeld || virtualShiftLatched || !!(keyInfo && keyInfo.shift);
    const shiftCodeNeeded =
      keyInfo && keyInfo.shift ? KeyboardData.getShiftCodeForFinger(keyInfo.finger) : null;

    // Update every keycap label & highlight state
    Object.keys(keyDomMap).forEach((code) => {
      const { el, def } = keyDomMap[code];
      const isTarget =
        (keyInfo && keyInfo.code === code) ||
        (shiftCodeNeeded && shiftCodeNeeded === code) ||
        (virtualShiftLatched && def.special === 'shift');

      el.classList.toggle('target-key', !!isTarget);

      if (!def.special) {
        const cornerEl = el.querySelector('.key-corner');
        const mainEl = el.querySelector('.key-main');
        if (displayLang === 'th') {
          mainEl.textContent = showShiftedLabels ? def.thShift : def.th;
          cornerEl.textContent = def.en.toUpperCase();
        } else {
          mainEl.textContent = showShiftedLabels ? def.enShift : def.en;
          cornerEl.textContent = '';
        }
      }
    });

    // Update Finger Instruction Pill
    if (keyInfo) {
      const f = KeyboardData.FINGERS[keyInfo.finger];
      activeFingerDot.className = 'finger-dot ' + (f ? f.colorClass : '');
      const charDisp = KeyboardData.formatSingleCharDisplay(nextChar);
      const shiftPrefix = keyInfo.shift ? '<span class="keycap-inline">⇧ Shift</span> + ' : '';
      const fingerLabel =
        displayLang === 'th'
          ? `<strong>${f.nameTh}</strong> (${f.nameEn})`
          : `<strong>${f.nameEn}</strong> (${f.nameTh})`;
      fingerText.innerHTML = `${fingerLabel} ➜ Press ${shiftPrefix}<span class="keycap-inline">${escapeHtml(charDisp)}</span>`;
    } else {
      activeFingerDot.className = 'finger-dot finger-li';
      fingerText.innerHTML =
        displayLang === 'th'
          ? 'วางนิ้วบนแป้นเหย้า <strong>ฟ ห ก ด</strong> และ <strong>่ า ส ว</strong> พร้อมเลย!'
          : 'Place fingers on <strong>A S D F</strong> &amp; <strong>J K L ;</strong> — ready!';
    }
  }

  // =========================================================================
  // HUD, Particles & Celebration Modals
  // =========================================================================
  function updateHudScoreAndGoal() {
    hudScoreWords.textContent = scoreWords;
    const rec = activeUnit ? getUnitRecord(activeUnit.id) : { bestWords: 0 };
    const best = Math.max(rec.bestWords, scoreWords);
    hudBestLabel.textContent = `🏅 Best: ${best}`;

    if (!activeUnit) return;
    if (endlessMode) {
      hudGoalLabel.textContent = `∞ Bonus Mode! (${scoreWords} Words)`;
      hudGoalFill.style.width = '100%';
    } else {
      hudGoalLabel.textContent = `Goal: ${scoreWords} / ${activeUnit.goalWords} Words`;
      const pct = Math.min(100, Math.round((scoreWords / activeUnit.goalWords) * 100));
      hudGoalFill.style.width = pct + '%';
    }
  }

  function renderHearts() {
    let html = '';
    for (let i = 0; i < MAX_HEARTS; i++) {
      const lost = i >= hearts;
      html += `<span class="heart-icon ${lost ? 'lost' : ''}">🩷</span>`;
    }
    hudHearts.innerHTML = html;
  }

  function spawnCompletionFX(x, y) {
    const badge = document.createElement('div');
    badge.className = 'float-score';
    badge.style.left = `${x}px`;
    badge.style.top = `${y}px`;
    badge.textContent = '+1 Word! ⭐';
    fxLayer.appendChild(badge);
    setTimeout(() => {
      if (badge.parentNode) badge.parentNode.removeChild(badge);
    }, 950);

    for (let i = 0; i < 10; i++) {
      const dot = document.createElement('div');
      dot.className = 'sparkle-dot';
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.background = SPARKLE_COLORS[i % SPARKLE_COLORS.length];
      const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
      const dist = 28 + Math.random() * 34;
      dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      fxLayer.appendChild(dot);
      setTimeout(() => {
        if (dot.parentNode) dot.parentNode.removeChild(dot);
      }, 700);
    }
  }

  function celebrateUnitComplete() {
    isPaused = true;
    SoundFX.playUnitClear();

    let starsEarned = 3;
    if (hearts <= 1) starsEarned = 1;
    else if (hearts <= 3) starsEarned = 2;

    updateUnitRecord(activeUnit.id, scoreWords, starsEarned);
    updateHudScoreAndGoal();

    const rec = getUnitRecord(activeUnit.id);
    const nextUnit = findNextUnit(activeTrackId, activeUnit.unitNum);

    let starsHtml = '';
    for (let s = 1; s <= 3; s++) {
      starsHtml += `<span class="${s <= starsEarned ? 'star-earned' : 'star-empty'}">★</span>`;
    }

    const actions = [];
    if (nextUnit) {
      actions.push({
        label: `Next: Unit ${nextUnit.unitNum} (${nextUnit.title}) ➜`,
        cls: 'primary',
        onClick: () => startUnit(activeTrackId, nextUnit.id)
      });
    }
    actions.push({
      label: 'Keep Playing Endless ∞ (Get More Words!)',
      cls: nextUnit ? 'secondary' : 'primary',
      onClick: () => {
        endlessMode = true;
        isPaused = false;
        closeModal();
        updateHudScoreAndGoal();
        lastFrameTime = performance.now();
        if (bubbles.length === 0) {
          spawnBubble();
        }
      }
    });
    actions.push({
      label: 'Lesson Map 🏠',
      cls: 'tertiary',
      onClick: () => stopGameAndReturnHome()
    });

    openModal({
      emoji: '🎉',
      title: `Unit ${activeUnit.unitNum} Complete!`,
      starsHtml,
      subtitle: 'Wonderful typing! Ready to step up or keep catching words?',
      words: scoreWords,
      bestWords: rec.bestWords,
      actions
    });
  }

  function finishSessionOutOfHearts() {
    isPaused = true;
    const prev = getUnitRecord(activeUnit.id);
    let starsEarned = prev.stars;
    if (scoreWords >= Math.ceil(activeUnit.goalWords * 0.5) && starsEarned === 0) {
      starsEarned = 1;
    }
    updateUnitRecord(activeUnit.id, scoreWords, starsEarned);
    const rec = getUnitRecord(activeUnit.id);

    const actions = [
      {
        label: 'Try Again 🔄',
        cls: 'primary',
        onClick: () => startUnit(activeTrackId, activeUnit.id)
      },
      {
        label: 'Choose Another Lesson 🏠',
        cls: 'tertiary',
        onClick: () => stopGameAndReturnHome()
      }
    ];

    openModal({
      emoji: endlessMode ? '🌟' : '💪',
      title: endlessMode ? 'Amazing Bonus Run!' : 'Nice Try! Keep Going!',
      starsHtml: '',
      subtitle: endlessMode
        ? 'You caught so many falling words!'
        : `Goal is ${activeUnit.goalWords} words — you can do it!`,
      words: scoreWords,
      bestWords: rec.bestWords,
      actions
    });
  }

  function openPauseModal() {
    if (!isPlaying || isPaused) return;
    isPaused = true;
    const rec = getUnitRecord(activeUnit.id);
    openModal({
      emoji: '⏸️',
      title: 'Game Paused',
      starsHtml: '',
      subtitle: `${activeUnit.title} — take a breath!`,
      words: scoreWords,
      bestWords: Math.max(rec.bestWords, scoreWords),
      actions: [
        {
          label: 'Resume Typing ▶',
          cls: 'primary',
          onClick: () => {
            closeModal();
            isPaused = false;
            lastFrameTime = performance.now();
          }
        },
        {
          label: 'Restart Unit 🔄',
          cls: 'secondary',
          onClick: () => startUnit(activeTrackId, activeUnit.id)
        },
        {
          label: 'Back to Lesson Map 🏠',
          cls: 'tertiary',
          onClick: () => stopGameAndReturnHome()
        }
      ]
    });
  }

  function openModal({ emoji, title, starsHtml, subtitle, words, bestWords, actions }) {
    modalEmoji.textContent = emoji;
    modalTitle.textContent = title;
    modalStars.innerHTML = starsHtml || '';
    modalSubtitle.textContent = subtitle;
    modalWordCount.textContent = words;
    modalBestNote.textContent = `🏅 Best Score: ${bestWords} Words`;

    modalButtons.innerHTML = '';
    actions.forEach((act) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `modal-btn ${act.cls}`;
      btn.textContent = act.label;
      btn.addEventListener('click', () => {
        SoundFX.playClick();
        act.onClick();
      });
      modalButtons.appendChild(btn);
    });

    modalOverlay.classList.remove('hidden');
  }

  function closeModal() {
    modalOverlay.classList.add('hidden');
  }

  function findNextUnit(trackId, currentNum) {
    const track = LessonsData.TRACKS[trackId];
    if (!track) return null;
    return track.units.find((u) => u.unitNum === currentNum + 1) || null;
  }

  // =========================================================================
  // Controls & Global Keyboard Listeners
  // =========================================================================
  function updateSoundButtonsUI() {
    const on = SoundFX.isEnabled();
    homeSoundBtn.textContent = on ? '🔊 Sound ON' : '🔇 Sound OFF';
    gameSoundBtn.textContent = on ? '🔊' : '🔇';
  }

  function updateSpeedButtonsUI() {
    document.querySelectorAll('.speed-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.speed === speedMode);
    });
    const info = SPEED_MULTIPLIERS[speedMode] || SPEED_MULTIPLIERS.normal;
    gameSpeedBtn.textContent = info.label;
  }

  function cycleSpeedMode() {
    const order = ['slow', 'normal', 'fast'];
    const nextIdx = (order.indexOf(speedMode) + 1) % order.length;
    speedMode = order[nextIdx];
    saveSettings();
    updateSpeedButtonsUI();
    SoundFX.playClick();
  }

  function bindEvents() {
    // Track Tabs
    document.querySelectorAll('.track-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        currentTrackId = tab.dataset.track;
        saveSettings();
        SoundFX.playClick();
        renderHomeScreen();
      });
    });

    // Speed Buttons on Home
    document.querySelectorAll('.speed-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        speedMode = btn.dataset.speed;
        saveSettings();
        SoundFX.playClick();
        updateSpeedButtonsUI();
      });
    });

    // Sound Toggles
    homeSoundBtn.addEventListener('click', () => {
      SoundFX.setEnabled(!SoundFX.isEnabled());
      updateSoundButtonsUI();
    });

    gameSoundBtn.addEventListener('click', () => {
      SoundFX.setEnabled(!SoundFX.isEnabled());
      updateSoundButtonsUI();
    });

    // Reset Progress
    resetProgressBtn.addEventListener('click', () => {
      if (window.confirm('Reset all saved stars and best word scores?')) {
        progress = {};
        saveProgress();
        renderHomeScreen();
      }
    });

    // HUD Controls
    backToMapBtn.addEventListener('click', () => {
      SoundFX.playClick();
      stopGameAndReturnHome();
    });

    gameSpeedBtn.addEventListener('click', cycleSpeedMode);

    toggleKbBtn.addEventListener('click', () => {
      keyboardVisible = !keyboardVisible;
      saveSettings();
      keyboardDock.classList.toggle('collapsed', !keyboardVisible);
      toggleKbBtn.classList.toggle('active-toggle', keyboardVisible);
      SoundFX.playClick();
    });

    pauseBtn.addEventListener('click', () => {
      SoundFX.playClick();
      openPauseModal();
    });

    // Physical Keyboard Input
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Shift') {
        shiftHeld = true;
        if (isPlaying && !isPaused) refreshKeyboardGuide();
        return;
      }

      if (!isPlaying) return;

      // Allow OS shortcuts (Cmd+Space / Ctrl+Space / Alt+Shift for switching EN/TH!) without penalty
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (isPaused) return;
        if (lockedBubbleId !== null) {
          const locked = bubbles.find((b) => b.id === lockedBubbleId);
          if (locked) locked.typedIndex = 0;
          lockedBubbleId = null;
          updateBubbleTargetStyles();
          refreshKeyboardGuide();
        } else {
          openPauseModal();
        }
        return;
      }

      if (isPaused) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        if (lockedBubbleId !== null) {
          const locked = bubbles.find((b) => b.id === lockedBubbleId);
          if (locked && locked.typedIndex > 1) {
            locked.typedIndex -= 1;
          } else {
            if (locked) locked.typedIndex = 0;
            lockedBubbleId = null;
          }
          updateBubbleTargetStyles();
          refreshKeyboardGuide();
        }
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
      }

      flashKeyElement(e.code);

      if (e.key && e.key.length === 1) {
        virtualShiftLatched = false;
        handleTypedChar(e.key);
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.key === 'Shift') {
        shiftHeld = false;
        if (isPlaying && !isPaused) refreshKeyboardGuide();
      }
    });

    window.addEventListener('blur', () => {
      shiftHeld = false;
    });
  }

  // =========================================================================
  // Initialize App
  // =========================================================================
  buildVisualKeyboard();
  bindEvents();
  renderHomeScreen();
})();
