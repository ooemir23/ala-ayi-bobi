(function () {
  'use strict';

  const D = window.BOBI_DATA;
  const STORAGE_KEY = 'ayi_bobi_browser_state_v1';

  // DOM refs
  const scoreVal = document.getElementById('scoreVal');
  const bestVal = document.getElementById('bestVal');
  const streakChip = document.getElementById('streakChip');
  const streakLabel = document.getElementById('streakLabel');
  const streakVal = document.getElementById('streakVal');
  const rewardsCountVal = document.getElementById('rewardsCountVal');
  const headerPlayerName = document.getElementById('headerPlayerName');
  const playerPillBtn = document.getElementById('playerPillBtn');

  const openStudioBtn = document.getElementById('openStudioBtn');
  const studioNewBadge = document.getElementById('studioNewBadge');
  const mobileBoardBtn = document.getElementById('mobileBoardBtn');
  const soundBtn = document.getElementById('soundBtn');
  const soundIcon = document.getElementById('soundIcon');
  const restartBtn = document.getElementById('restartBtn');

  const nextRewardStrip = document.getElementById('nextRewardStrip');
  const nextRewardLabel = document.getElementById('nextRewardLabel');
  const nextRewardProgressText = document.getElementById('nextRewardProgressText');
  const nextRewardFill = document.getElementById('nextRewardFill');

  const stageContainer = document.getElementById('stageContainer');
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');

  const unlockToast = document.getElementById('unlockToast');
  const unlockToastEmoji = document.getElementById('unlockToastEmoji');
  const unlockToastTitle = document.getElementById('unlockToastTitle');
  const unlockToastDesc = document.getElementById('unlockToastDesc');

  const gameOverOverlay = document.getElementById('gameOverOverlay');
  const goBadge = document.getElementById('goBadge');
  const goTitle = document.getElementById('goTitle');
  const goMessage = document.getElementById('goMessage');
  const goScore = document.getElementById('goScore');
  const goBest = document.getElementById('goBest');
  const goPerfects = document.getElementById('goPerfects');
  const goNextTeaser = document.getElementById('goNextTeaser');
  const goNextLabel = document.getElementById('goNextLabel');
  const goNextFrac = document.getElementById('goNextFrac');
  const goNextFill = document.getElementById('goNextFill');
  const goUnlocksBox = document.getElementById('goUnlocksBox');
  const goUnlocksList = document.getElementById('goUnlocksList');
  const goWearBtn = document.getElementById('goWearBtn');
  const goNameInput = document.getElementById('goNameInput');
  const goOpenStudioBtn = document.getElementById('goOpenStudioBtn');
  const goReplayBtn = document.getElementById('goReplayBtn');

  const sideColumn = document.getElementById('sideColumn');
  const closeSideBtn = document.getElementById('closeSideBtn');
  const sideTabs = document.querySelectorAll('.side-tab');
  const sideBoardView = document.getElementById('sideBoardView');
  const sideRewardsView = document.getElementById('sideRewardsView');
  const sideDailyView = document.getElementById('sideDailyView');

  const sumBest = document.getElementById('sumBest');
  const sumTotalHits = document.getElementById('sumTotalHits');
  const sumGames = document.getElementById('sumGames');
  const sumDailyStreak = document.getElementById('sumDailyStreak');
  const leaderboardList = document.getElementById('leaderboardList');
  const resetBoardBtn = document.getElementById('resetBoardBtn');
  const resetAllBtn = document.getElementById('resetAllBtn');
  const rewardRoadmapList = document.getElementById('rewardRoadmapList');
  const dailyStreakTitle = document.getElementById('dailyStreakTitle');
  const dailyStreakSub = document.getElementById('dailyStreakSub');
  const dailyMissionsList = document.getElementById('dailyMissionsList');

  const playerModal = document.getElementById('playerModal');
  const playerModalInput = document.getElementById('playerModalInput');
  const playerModalCancel = document.getElementById('playerModalCancel');
  const playerModalSave = document.getElementById('playerModalSave');

  const studioModal = document.getElementById('studioModal');
  const studioProgressPill = document.getElementById('studioProgressPill');
  const filterAllBtn = document.getElementById('filterAllBtn');
  const filterUnlockedBtn = document.getElementById('filterUnlockedBtn');
  const studioRandomBtn = document.getElementById('studioRandomBtn');
  const studioDoneBtn = document.getElementById('studioDoneBtn');
  const studioToRewardsBtn = document.getElementById('studioToRewardsBtn');
  const studioToBoardBtn = document.getElementById('studioToBoardBtn');
  const previewCanvas = document.getElementById('previewCanvas');
  const pCtx = previewCanvas.getContext('2d');
  const studioSpeech = document.getElementById('studioSpeech');
  const studioRoadmapBtn = document.getElementById('studioRoadmapBtn');
  const studioTabStrip = document.getElementById('studioTabStrip');
  const studioOptionsArea = document.getElementById('studioOptionsArea');

  // Helper dates
  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function yesterdayKey() {
    const d = new Date(Date.now() - 86400000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatDateShort(ts) {
    const d = new Date(ts);
    const day = String(d.getDate()).padStart(2, '0');
    const mon = String(d.getMonth() + 1).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${day}.${mon} ${hh}:${mm}`;
  }

  function defaultState() {
    return {
      custom: { ...D.DEFAULT_CUSTOM },
      stats: {
        bestScore: 0,
        totalHits: 0,
        totalPerfects: 0,
        bestPerfectStreak: 0,
        gamesPlayed: 0,
        unlockedRewardIds: [],
        dailyStreak: 1,
        lastVisitDate: todayKey(),
        dailyState: {
          date: todayKey(),
          bestScoreToday: 0,
          hitsToday: 0,
          perfectsToday: 0,
          completedIds: []
        }
      },
      leaderboard: [],
      unseenRewardCount: 0,
      soundEnabled: true
    };
  }

  function loadAppState() {
    const fallback = defaultState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const st = defaultState();

      if (parsed.custom && typeof parsed.custom === 'object') {
        Object.keys(D.DEFAULT_CUSTOM).forEach((k) => {
          if (typeof parsed.custom[k] === typeof D.DEFAULT_CUSTOM[k]) {
            st.custom[k] = parsed.custom[k];
          }
        });
      }
      if (parsed.stats && typeof parsed.stats === 'object') {
        const ps = parsed.stats;
        st.stats.bestScore = Number(ps.bestScore) || 0;
        st.stats.totalHits = Number(ps.totalHits) || 0;
        st.stats.totalPerfects = Number(ps.totalPerfects) || 0;
        st.stats.bestPerfectStreak = Number(ps.bestPerfectStreak) || 0;
        st.stats.gamesPlayed = Number(ps.gamesPlayed) || 0;
        st.stats.unlockedRewardIds = Array.isArray(ps.unlockedRewardIds)
          ? ps.unlockedRewardIds.filter((id) => D.REWARDS.some((r) => r.id === id))
          : [];
        st.stats.dailyStreak = Math.max(1, Number(ps.dailyStreak) || 1);
        st.stats.lastVisitDate = typeof ps.lastVisitDate === 'string' ? ps.lastVisitDate : todayKey();
        if (ps.dailyState && typeof ps.dailyState === 'object') {
          st.stats.dailyState = {
            date: String(ps.dailyState.date || todayKey()),
            bestScoreToday: Number(ps.dailyState.bestScoreToday) || 0,
            hitsToday: Number(ps.dailyState.hitsToday) || 0,
            perfectsToday: Number(ps.dailyState.perfectsToday) || 0,
            completedIds: Array.isArray(ps.dailyState.completedIds) ? ps.dailyState.completedIds : []
          };
        }
      }
      if (Array.isArray(parsed.leaderboard)) {
        st.leaderboard = parsed.leaderboard.slice(0, 10);
      }
      st.unseenRewardCount = Math.max(0, Number(parsed.unseenRewardCount) || 0);
      st.soundEnabled = typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true;
      return st;
    } catch (_) {
      return fallback;
    }
  }

  let app = loadAppState();
  let returningWelcome = false;

  function syncDailyVisit() {
    const today = todayKey();
    const yest = yesterdayKey();
    if (app.stats.lastVisitDate !== today) {
      if (app.stats.lastVisitDate === yest) {
        app.stats.dailyStreak += 1;
        returningWelcome = true;
      } else {
        app.stats.dailyStreak = 1;
      }
      app.stats.lastVisitDate = today;
    }
    if (app.stats.dailyState.date !== today) {
      app.stats.dailyState = {
        date: today,
        bestScoreToday: 0,
        hitsToday: 0,
        perfectsToday: 0,
        completedIds: []
      };
    }
    saveAppState();
  }

  function saveAppState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(app));
    } catch (_) {}
  }

  // Unlock helpers
  function isUnlocked(key, value) {
    if (key === 'playerName') return true;
    const starter = D.STARTER_UNLOCKS[key];
    if (starter && starter.includes(value)) return true;
    return D.REWARDS.some(
      (r) =>
        app.stats.unlockedRewardIds.includes(r.id) &&
        r.unlocks.some((u) => u.key === key && u.value === value)
    );
  }

  function findRewardForItem(key, value) {
    return D.REWARDS.find((r) => r.unlocks.some((u) => u.key === key && u.value === value)) || null;
  }

  function sanitizeCustomSelections() {
    Object.keys(D.DEFAULT_CUSTOM).forEach((k) => {
      if (k === 'playerName') return;
      if (!isUnlocked(k, app.custom[k])) {
        app.custom[k] = D.DEFAULT_CUSTOM[k];
      }
    });
    if (!D.FUR_PRESETS[app.custom.fur]) app.custom.fur = 'classic';
    if (!D.OUTFIT_COLORS[app.custom.outfitColor]) app.custom.outfitColor = 'orange';
  }

  function getRewardProgress(r, liveScore, livePerfectStreak) {
    const bestS = Math.max(app.stats.bestScore, liveScore || 0);
    const totalH = app.stats.totalHits;
    const bestP = Math.max(app.stats.bestPerfectStreak, livePerfectStreak || 0);

    if (r.type === 'bestScore') {
      return { cur: Math.min(bestS, r.target), max: r.target, met: bestS >= r.target, ratio: Math.min(1, bestS / r.target) };
    }
    if (r.type === 'totalHits') {
      return { cur: Math.min(totalH, r.target), max: r.target, met: totalH >= r.target, ratio: Math.min(1, totalH / r.target) };
    }
    if (r.type === 'bestPerfectStreak') {
      return { cur: Math.min(bestP, r.target), max: r.target, met: bestP >= r.target, ratio: Math.min(1, bestP / r.target) };
    }
    if (r.type === 'bestScoreOrTotal') {
      const r1 = bestS / r.targetScore;
      const r2 = totalH / r.targetTotal;
      if (r1 >= r2) {
        return { cur: Math.min(bestS, r.targetScore), max: r.targetScore, met: bestS >= r.targetScore || totalH >= r.targetTotal, ratio: Math.min(1, Math.max(r1, r2)) };
      }
      return { cur: Math.min(totalH, r.targetTotal), max: r.targetTotal, met: bestS >= r.targetScore || totalH >= r.targetTotal, ratio: Math.min(1, Math.max(r1, r2)) };
    }
    return { cur: 0, max: 1, met: false, ratio: 0 };
  }

  function getNextLockedReward() {
    const locked = D.REWARDS.filter((r) => !app.stats.unlockedRewardIds.includes(r.id));
    if (!locked.length) return null;
    locked.sort((a, b) => {
      const pa = getRewardProgress(a, score, perfectStreak).ratio;
      const pb = getRewardProgress(b, score, perfectStreak).ratio;
      return pb - pa;
    });
    return locked[0];
  }

  function getPlayerName() {
    const cleaned = (app.custom.playerName || '').trim();
    return cleaned ? cleaned.slice(0, 16) : 'Ala';
  }

  function getSpeedCfg() {
    return D.SPEED_OPTIONS.find((s) => s.id === app.custom.speed) || D.SPEED_OPTIONS[1];
  }

  // Dialogue
  const deckState = {};
  function formatLine(line, vars) {
    let out = line.replace(/\{\{name\}\}/g, getPlayerName());
    if (vars) {
      Object.keys(vars).forEach((k) => {
        out = out.replace(new RegExp('\\{\\{' + k + '\\}\\}', 'g'), String(vars[k]));
      });
    }
    return out;
  }

  function pickLine(category, vars) {
    const pool = D.DIALOGUE[category];
    if (!pool || !pool.length) return '';
    let st = deckState[category];
    if (!st || st.idx >= st.order.length) {
      const order = pool.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      if (st && st.last === order[0] && order.length > 1) {
        [order[0], order[1]] = [order[1], order[0]];
      }
      st = { order, idx: 0, last: st ? st.last : -1 };
      deckState[category] = st;
    }
    const chosenIdx = st.order[st.idx++];
    st.last = chosenIdx;
    return formatLine(pool[chosenIdx], vars);
  }

  // Audio & Haptics
  let soundEnabled = app.soundEnabled !== false;
  let audioCtx = null;
  let audioUnlocked = false;

  function vibrate(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (_) {}
  }

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    if (!audioUnlocked && audioCtx) {
      try {
        const buf = audioCtx.createBuffer(1, 1, 22050);
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.connect(audioCtx.destination);
        src.start(0);
        audioUnlocked = true;
      } catch (_) {}
    }
    return audioCtx;
  }

  document.addEventListener('touchstart', () => {
    ensureAudio();
  }, { once: true, passive: true });

  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

  function playPop() {
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.06);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function playLockedBump() {
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.09);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  function playHit(isPerfect, combo) {
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = isPerfect ? 'triangle' : 'sine';
    const baseFreq = isPerfect ? 260 : 210;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.9, now + 0.08);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.15);

    const noteIdx = Math.min(Math.max(0, combo % PENTATONIC.length), PENTATONIC.length - 1);
    const freq = PENTATONIC[noteIdx] * (isPerfect ? 1 : 0.75);
    const ch = ac.createOscillator();
    const cg = ac.createGain();
    ch.type = 'sine';
    ch.frequency.setValueAtTime(freq, now + 0.02);
    if (isPerfect) ch.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.16);
    cg.gain.setValueAtTime(0.001, now + 0.02);
    cg.gain.linearRampToValueAtTime(isPerfect ? 0.12 : 0.075, now + 0.04);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    ch.connect(cg);
    cg.connect(ac.destination);
    ch.start(now + 0.02);
    ch.stop(now + 0.3);
  }

  function playWhiff() {
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  function playMiss() {
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.32);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  function playFanfare() {
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const t = now + i * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.37);
    });
  }

  // Toast queue
  const toastQueue = [];
  let toastActive = false;
  let toastTimer = null;

  function pushToast(emoji, title, desc) {
    toastQueue.push({ emoji, title, desc });
    if (!toastActive) showNextToast();
  }

  function showNextToast() {
    if (!toastQueue.length) {
      toastActive = false;
      unlockToast.classList.add('hidden');
      return;
    }
    toastActive = true;
    const item = toastQueue.shift();
    unlockToastEmoji.textContent = item.emoji;
    unlockToastTitle.textContent = item.title;
    unlockToastDesc.textContent = item.desc;
    unlockToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      unlockToast.classList.add('hidden');
      setTimeout(showNextToast, 160);
    }, 2900);
  }

  // Game runtime state
  let state = 'ready'; // 'ready' | 'playing' | 'gameover'
  let score = 0;
  let speedTier = 0;
  let perfectStreak = 0;
  let roundPerfects = 0;
  let isNewBestRun = false;
  let roundNewUnlocks = [];
  let gameOverAt = 0;
  let whiffCooldownUntil = 0;
  let globalTime = 0;
  let studioOpen = false;
  let activeStudioTab = 'bear';
  let studioFilterUnlocked = false;
  let pausedFromPlaying = false;
  let tabPaused = false;
  let previewTrailTimer = 0;
  let resetConfirmTimer = null;
  let resetAllConfirmTimer = null;

  // Dimensions
  let w = 640;
  let h = 520;
  let dpr = 1;
  let sceneScale = 1;
  let cx = 320;
  let groundY = 468;
  let pawY = 374;
  let ballRadius = 22;

  let pw = 240;
  let ph = 240;
  let pScale = 0.85;

  function idleBallY() {
    return pawY - Math.round(44 * sceneScale);
  }

  function isSheetMode() {
    return window.innerWidth <= 1023 || window.innerHeight <= 519;
  }

  const ball = {
    x: 320,
    y: 370,
    vy: 0,
    angle: 0,
    spin: 1.5,
    squash: 0,
    swayAmp: 0,
    swayPhase: 0,
    trail: []
  };

  const bobi = {
    hitTimer: 0,
    whiffTimer: 0,
    earWiggle: 0,
    mood: 'happy',
    moodTimer: 0,
    bounceY: 0,
    squash: 0
  };

  const speech = { text: '', pop: 1 };
  function say(text, isLockAlert) {
    speech.text = text;
    speech.pop = 0;
    if (studioOpen) {
      studioSpeech.textContent = text;
      studioSpeech.classList.toggle('lock-alert', Boolean(isLockAlert));
      studioRoadmapBtn.classList.toggle('hidden', !isLockAlert);
    }
  }

  const particles = [];
  const previewParticles = [];
  const popups = [];

  const clouds = [
    { x: 0.12, y: 0.15, s: 0.92, v: 9 },
    { x: 0.62, y: 0.12, s: 1.15, v: 6 },
    { x: 0.88, y: 0.24, s: 0.76, v: 11 }
  ];

  const stars = Array.from({ length: 34 }, (_, i) => ({
    x: ((i * 73) % 97) / 100 + 0.015,
    y: ((i * 41) % 58) / 100 + 0.03,
    r: (i % 3) * 0.55 + 0.9,
    phase: i * 1.37
  }));

  const ambientFlakes = Array.from({ length: 26 }, (_, i) => ({
    x: (i * 0.043 + 0.02) % 1,
    y: (i * 0.11) % 1,
    r: 1.8 + (i % 3) * 1.0,
    v: 18 + (i % 4) * 8,
    drift: (i % 2 === 0 ? 1 : -1) * (6 + (i % 3) * 4),
    hue: (i * 47) % 360
  }));

  // Canvas resizing
  function updateMainLayout() {
    const rect = stageContainer.getBoundingClientRect();
    w = Math.max(240, Math.round(rect.width || 640));
    h = Math.max(180, Math.round(rect.height || 520));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    sceneScale = Math.max(0.55, Math.min(1.12, Math.min(w / 440, h / 420)));
    cx = w / 2;
    groundY = Math.round(h - Math.max(24, 44 * sceneScale));
    pawY = Math.round(groundY - Math.round(86 * sceneScale));
    ballRadius = Math.max(14, Math.round(22 * sceneScale));

    if (state === 'ready') {
      ball.x = cx;
      ball.y = idleBallY();
    }
  }

  function updatePreviewLayout() {
    const frameEl = previewCanvas.parentElement;
    if (!frameEl) return;
    const rect = frameEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    pw = Math.round(rect.width);
    ph = Math.round(rect.height);
    const pdpr = Math.min(window.devicePixelRatio || 1, 2);
    previewCanvas.width = Math.round(pw * pdpr);
    previewCanvas.height = Math.round(ph * pdpr);
    pCtx.setTransform(pdpr, 0, 0, pdpr, 0, 0);
    pScale = Math.max(0.42, Math.min(0.95, Math.min(pw / 250, ph / 240)));
  }

  // Reward & daily mission evaluation
  function evaluateUnlocks(liveScore, livePerfectStreak) {
    let unlockedAny = false;
    D.REWARDS.forEach((r) => {
      if (app.stats.unlockedRewardIds.includes(r.id)) return;
      const prog = getRewardProgress(r, liveScore, livePerfectStreak);
      if (prog.met) {
        app.stats.unlockedRewardIds.push(r.id);
        app.unseenRewardCount += 1;
        roundNewUnlocks.push(r);
        unlockedAny = true;

        const desc = r.unlocks.map((u) => u.label).join(', ');
        pushToast(r.emoji, `YENİ ÖDÜL: ${r.title}!`, desc);
        say(pickLine('unlock', { reward: r.title }));
        spawnParticles(particles, cx, pawY - 30, 'rainbow', 26);
        playFanfare();
        vibrate([20, 30, 20, 30, 30]);
      }
    });

    // Check daily missions
    const ds = app.stats.dailyState;
    D.DAILY_MISSIONS_POOL.forEach((m) => {
      if (ds.completedIds.includes(m.id)) return;
      const val = Number(ds[m.metric]) || 0;
      if (val >= m.target) {
        ds.completedIds.push(m.id);
        pushToast('⭐', 'GÜNLÜK GÖREV TAMAM!', `${m.label}`);
        spawnParticles(particles, cx, pawY - 10, 'stars', 16);
      }
    });

    if (unlockedAny) {
      saveAppState();
      renderSideViews();
    }
    updateHud();
  }

  // UI Refreshers
  function updateHud() {
    headerPlayerName.textContent = getPlayerName();
    scoreVal.textContent = String(score);
    bestVal.textContent = String(app.stats.bestScore);
    streakChip.classList.toggle('hidden', perfectStreak < 1);
    streakLabel.textContent = perfectStreak >= 2 ? '🔥 Seri' : '✨ Seri';
    streakVal.textContent = String(perfectStreak);
    const unlockedCount = app.stats.unlockedRewardIds.length;
    rewardsCountVal.textContent = `${unlockedCount}/${D.REWARDS.length}`;
    studioProgressPill.textContent = `🎁 ${unlockedCount}/${D.REWARDS.length}`;

    if (app.unseenRewardCount > 0) {
      studioNewBadge.classList.remove('hidden');
      studioNewBadge.textContent = app.unseenRewardCount > 1 ? `${app.unseenRewardCount} YENİ` : 'YENİ';
    } else {
      studioNewBadge.classList.add('hidden');
    }

    // Next reward strip
    const nextR = getNextLockedReward();
    if (!nextR) {
      nextRewardLabel.textContent = '🏆 Tüm ödülleri açtın! Gerçek bir Ayı Bobi Efsanesisin!';
      nextRewardProgressText.textContent = `${D.REWARDS.length}/${D.REWARDS.length}`;
      nextRewardFill.style.width = '100%';
    } else {
      const prog = getRewardProgress(nextR, score, perfectStreak);
      const previewItems = nextR.unlocks.map((u) => u.label).slice(0, 2).join(' + ');
      nextRewardLabel.textContent = `🎁 Sıradaki (${nextR.reqLabel}): ${previewItems}`;
      nextRewardProgressText.textContent = `${prog.cur}/${prog.max}`;
      nextRewardFill.style.width = `${Math.round(prog.ratio * 100)}%`;
    }
  }

  function renderLeaderboard() {
    sumBest.textContent = String(app.stats.bestScore);
    sumTotalHits.textContent = String(app.stats.totalHits);
    sumGames.textContent = String(app.stats.gamesPlayed);
    sumDailyStreak.textContent = `${app.stats.dailyStreak} 🔥`;

    leaderboardList.innerHTML = '';
    if (!app.leaderboard.length) {
      const empty = document.createElement('div');
      empty.className = 'lb-empty';
      empty.textContent = 'Henüz skor kaydı yok. İlk oyunu oyna ve zirveye yerleş! 🏐';
      leaderboardList.appendChild(empty);
      return;
    }

    app.leaderboard.forEach((entry, idx) => {
      const row = document.createElement('div');
      row.className = 'lb-row' + (idx === 0 ? ' top-1' : idx === 1 ? ' top-2' : idx === 2 ? ' top-3' : '');

      const rank = document.createElement('div');
      rank.className = 'lb-rank';
      rank.textContent = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : String(idx + 1);

      const avatar = document.createElement('div');
      avatar.className = 'lb-avatar';
      avatar.style.backgroundColor = entry.furColor || '#b06d3b';
      avatar.textContent = entry.hat === 'crown' ? '👑' : entry.hat === 'cap' ? '🧢' : entry.hat === 'bow' ? '🎀' : '🐻';

      const info = document.createElement('div');
      info.className = 'lb-info';
      const nameEl = document.createElement('div');
      nameEl.className = 'lb-name';
      nameEl.textContent = entry.name || 'Ala';
      const meta = document.createElement('div');
      meta.className = 'lb-meta';
      const speedLabel = entry.speed === 'chill' ? 'Rahat' : entry.speed === 'fast' ? 'Hızlı' : 'Normal';
      meta.textContent = `✨ ${entry.perfects || 0} • ${speedLabel} • ${entry.dateStr || ''}`;
      info.appendChild(nameEl);
      info.appendChild(meta);

      const sc = document.createElement('div');
      sc.className = 'lb-score';
      sc.textContent = String(entry.score);

      row.appendChild(rank);
      row.appendChild(avatar);
      row.appendChild(info);
      row.appendChild(sc);
      leaderboardList.appendChild(row);
    });
  }

  function renderRoadmap() {
    rewardRoadmapList.innerHTML = '';
    D.REWARDS.forEach((r) => {
      const unlocked = app.stats.unlockedRewardIds.includes(r.id);
      const prog = getRewardProgress(r, score, perfectStreak);

      const card = document.createElement('div');
      card.className = 'rw-card' + (unlocked ? ' unlocked' : '');

      const top = document.createElement('div');
      top.className = 'rw-card-top';

      const tg = document.createElement('div');
      tg.className = 'rw-title-group';

      const icon = document.createElement('div');
      icon.className = 'rw-icon';
      icon.textContent = r.emoji;

      const txt = document.createElement('div');
      txt.className = 'rw-text';
      const ttl = document.createElement('div');
      ttl.className = 'rw-title';
      ttl.textContent = r.title;
      const req = document.createElement('div');
      req.className = 'rw-req';
      req.textContent = unlocked ? '✓ Açıldı!' : `Hedef: ${r.reqLabel}`;
      txt.appendChild(ttl);
      txt.appendChild(req);

      tg.appendChild(icon);
      tg.appendChild(txt);
      top.appendChild(tg);

      if (unlocked) {
        const wearBtn = document.createElement('button');
        wearBtn.type = 'button';
        wearBtn.className = 'rw-status-btn';
        wearBtn.textContent = 'Giydir';
        wearBtn.addEventListener('click', () => {
          applyRewardBundle(r);
          openStudio(true);
        });
        top.appendChild(wearBtn);
      } else {
        const lockPill = document.createElement('span');
        lockPill.className = 'rw-lock-pill';
        lockPill.textContent = `🔒 ${prog.cur}/${prog.max}`;
        top.appendChild(lockPill);
      }

      card.appendChild(top);

      const itemsRow = document.createElement('div');
      itemsRow.className = 'rw-items';
      r.unlocks.forEach((u) => {
        const tag = document.createElement('span');
        tag.className = 'rw-item-tag';
        tag.textContent = u.label;
        itemsRow.appendChild(tag);
      });
      card.appendChild(itemsRow);

      if (!unlocked) {
        const pwWrap = document.createElement('div');
        pwWrap.className = 'rw-prog';
        const track = document.createElement('div');
        track.className = 'progress-track progress-track-sm';
        const fill = document.createElement('div');
        fill.className = 'progress-fill';
        fill.style.width = `${Math.round(prog.ratio * 100)}%`;
        track.appendChild(fill);
        pwWrap.appendChild(track);
        card.appendChild(pwWrap);
      }

      rewardRoadmapList.appendChild(card);
    });
  }

  function renderDailyMissions() {
    dailyStreakTitle.textContent = `${app.stats.dailyStreak}. Gün — Hoş Geldin ${getPlayerName()}!`;
    dailyStreakSub.textContent =
      app.stats.dailyStreak >= 3
        ? 'Muhteşem bir alışkanlık! Bobi seni her gün bekliyor!'
        : 'Her gün gelip oyna, günlük serini büyüt!';

    dailyMissionsList.innerHTML = '';
    const ds = app.stats.dailyState;
    D.DAILY_MISSIONS_POOL.forEach((m) => {
      const cur = Math.min(Number(ds[m.metric]) || 0, m.target);
      const done = cur >= m.target || ds.completedIds.includes(m.id);
      const card = document.createElement('div');
      card.className = 'mission-card' + (done ? ' done' : '');

      const top = document.createElement('div');
      top.className = 'mission-top';
      const title = document.createElement('span');
      title.textContent = `${m.emoji} ${m.label}`;
      const badge = document.createElement('span');
      badge.className = 'mission-badge';
      badge.textContent = done ? '✓ Tamam' : `${cur}/${m.target}`;
      top.appendChild(title);
      top.appendChild(badge);
      card.appendChild(top);

      const track = document.createElement('div');
      track.className = 'progress-track progress-track-sm';
      const fill = document.createElement('div');
      fill.className = 'progress-fill' + (done ? ' progress-fill-green' : '');
      fill.style.width = `${Math.round((cur / m.target) * 100)}%`;
      track.appendChild(fill);
      card.appendChild(track);

      dailyMissionsList.appendChild(card);
    });
  }

  function renderSideViews() {
    renderLeaderboard();
    renderRoadmap();
    renderDailyMissions();
  }

  function applyRewardBundle(reward) {
    reward.unlocks.forEach((u) => {
      if (isUnlocked(u.key, u.value)) {
        app.custom[u.key] = u.value;
      }
    });
    saveAppState();
    say(`"${reward.title}" kombini giyildi ${getPlayerName()}! Çok şık! ✨`);
    triggerPreviewEffect('fx');
    playFanfare();
  }

  // Gameplay physics & transitions
  function currentGravity() {
    const sp = getSpeedCfg();
    return Math.min(sp.maxG, sp.minG + score * sp.ramp);
  }

  function currentSpeedMultiplier() {
    const sp = getSpeedCfg();
    return Math.sqrt(currentGravity() / sp.minG);
  }

  function launchBall(isPerfect, isFirstToss) {
    const mult = currentSpeedMultiplier();
    const g = currentGravity() * Math.max(0.75, Math.min(1.05, sceneScale + 0.1));
    const tighten = Math.min(0.08, (mult - 1) * 0.12);
    const minApex = Math.max(32, Math.round(h * (0.14 + tighten)));
    const maxApex = Math.max(minApex + 14, Math.round(h * (0.24 + tighten * 0.8)));
    const apexY = minApex + Math.random() * (maxApex - minApex);
    const rise = Math.max(Math.round(70 * sceneScale), pawY - apexY);
    const speed = Math.sqrt(2 * g * rise) * (isPerfect ? 1.03 : 1.0);

    ball.vy = -speed;
    ball.squash = isFirstToss ? 0.18 : isPerfect ? 0.34 : 0.24;
    ball.spin = (Math.random() < 0.5 ? -1 : 1) * (isPerfect ? 5.2 : 3.4) * Math.min(1.8, mult);
    ball.swayAmp = (isFirstToss ? 12 : Math.min(38, 14 + score * 0.7)) * sceneScale;
    ball.swayPhase = Math.random() * Math.PI * 2;
  }

  function spawnParticles(arr, x, y, effectOverride, count) {
    const mode = effectOverride || app.custom.hitEffect;
    const confettiColors = ['#fb7185', '#fbbf24', '#38bdf8', '#34d399', '#c084fc'];
    const heartColors = ['#fb7185', '#f43f5e', '#f9a8d4', '#fde047'];
    const starColors = ['#fde047', '#34d399', '#fb7185', '#ffffff'];

    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd =
        mode === 'rainbow'
          ? 90 + Math.random() * 185
          : mode === 'bubbles'
          ? 40 + Math.random() * 85
          : 60 + Math.random() * 135;

      let shape = 'star';
      let color = starColors[i % starColors.length];
      if (mode === 'hearts') {
        shape = 'heart';
        color = heartColors[i % heartColors.length];
      } else if (mode === 'rainbow') {
        shape = i % 3 === 0 ? 'star' : 'rect';
        color = confettiColors[i % confettiColors.length];
      } else if (mode === 'bubbles') {
        shape = 'bubble';
        color = ['#bae6fd', '#fbcfe8', '#ddd6fe', '#a7f3d0'][i % 4];
      } else if (mode === 'stars') {
        shape = i % 3 === 0 ? 'heart' : 'star';
        color = starColors[i % starColors.length];
      }

      arr.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (mode === 'bubbles' ? 65 : mode === 'rainbow' ? 120 : 50),
        size: mode === 'bubbles' ? 5 + Math.random() * 5 : mode === 'rainbow' ? 5 + Math.random() * 3.5 : 4 + Math.random() * 3.2,
        color,
        life: 0,
        maxLife: mode === 'bubbles' ? 0.95 + Math.random() * 0.45 : mode === 'rainbow' ? 1.0 + Math.random() * 0.45 : 0.6 + Math.random() * 0.25,
        shape,
        rot: Math.random() * Math.PI * 2,
        rotV: (Math.random() - 0.5) * 7
      });
    }
  }

  function spawnPopup(text, x, y, color) {
    popups.push({ text, x, y, vy: -52, life: 0, maxLife: 0.8, color });
  }

  function triggerPreviewEffect(kind) {
    bobi.earWiggle = 0.55;
    bobi.squash = 0.16;
    bobi.hitTimer = 0.24;
    bobi.mood = 'perfect';
    bobi.moodTimer = 0.85;
    if (kind === 'ball' || kind === 'trail' || kind === 'random') {
      previewTrailTimer = 1.6;
    }
    const bx = pw * 0.7;
    const by = ph * 0.42;
    if (kind === 'fx' || kind === 'random') {
      spawnParticles(previewParticles, bx, by, app.custom.hitEffect, 14);
    } else {
      spawnParticles(previewParticles, pw * 0.42, ph * 0.55, 'stars', 7);
    }
  }

  function resetGame(autoStart) {
    gameOverOverlay.classList.add('hidden');
    state = 'ready';
    pausedFromPlaying = false;
    score = 0;
    speedTier = 0;
    perfectStreak = 0;
    roundPerfects = 0;
    isNewBestRun = false;
    roundNewUnlocks = [];
    whiffCooldownUntil = 0;

    ball.x = cx;
    ball.y = idleBallY();
    ball.vy = 0;
    ball.angle = 0;
    ball.spin = 1.5;
    ball.squash = 0;
    ball.trail.length = 0;

    bobi.hitTimer = 0;
    bobi.whiffTimer = 0;
    bobi.earWiggle = 0;
    bobi.mood = 'happy';
    bobi.moodTimer = 0;
    bobi.bounceY = 0;
    bobi.squash = 0;

    particles.length = 0;
    popups.length = 0;

    updateHud();
    if (autoStart) startPlay();
    else say(pickLine('ready'));
  }

  function startPlay() {
    gameOverOverlay.classList.add('hidden');
    state = 'playing';
    bobi.hitTimer = 0.28;
    bobi.earWiggle = 0.45;
    bobi.squash = 0.2;
    bobi.mood = 'happy';
    bobi.moodTimer = 0.8;
    launchBall(false, true);
    spawnParticles(particles, cx, pawY, null, 7);
    playHit(false, 0);
    say(pickLine('start'));
  }

  function recordScoreboardRun() {
    if (score <= 0) return;
    const fur = D.FUR_PRESETS[app.custom.fur] || D.FUR_PRESETS.classic;
    app.leaderboard.push({
      id: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: getPlayerName(),
      score,
      perfects: roundPerfects,
      speed: app.custom.speed,
      furColor: fur.main,
      hat: app.custom.hat,
      dateStr: formatDateShort(Date.now())
    });
    app.leaderboard.sort((a, b) => (b.score - a.score) || ((b.perfects || 0) - (a.perfects || 0)));
    app.leaderboard = app.leaderboard.slice(0, 10);
  }

  function triggerGameOver() {
    state = 'gameover';
    gameOverAt = performance.now();
    ball.y = groundY - ballRadius;
    ball.vy = -125;
    ball.squash = 0.28;

    app.stats.gamesPlayed += 1;
    if (score > app.stats.bestScore) {
      app.stats.bestScore = score;
      isNewBestRun = true;
    } else {
      isNewBestRun = false;
    }
    if (score > app.stats.dailyState.bestScoreToday) {
      app.stats.dailyState.bestScoreToday = score;
    }

    evaluateUnlocks(score, perfectStreak);
    recordScoreboardRun();
    saveAppState();
    renderSideViews();
    updateHud();

    if (isNewBestRun) {
      bobi.mood = 'perfect';
      bobi.moodTimer = 99;
      bobi.earWiggle = 0.9;
      say(pickLine('newBest'));
      spawnParticles(particles, cx, pawY - 24, 'rainbow', 32);
      playFanfare();
    } else {
      bobi.mood = 'oops';
      bobi.moodTimer = 99;
      say(pickLine('gameover'));
      playMiss();
      vibrate(40);
    }

    // Populate Game Over overlay
    goBadge.textContent = isNewBestRun ? 'Yeni Rekor! 🏆' : 'Tur Bitti! 🐻';
    goBadge.className = 'go-badge' + (isNewBestRun ? ' record' : '');
    goTitle.textContent = isNewBestRun ? `Süpersin ${getPlayerName()}!` : `Güzel Oyundu ${getPlayerName()}!`;
    goMessage.textContent = speech.text;
    goScore.textContent = String(score);
    goBest.textContent = String(app.stats.bestScore);
    goPerfects.textContent = String(roundPerfects);
    goNameInput.value = getPlayerName();

    const nextR = getNextLockedReward();
    if (nextR) {
      const prog = getRewardProgress(nextR, score, perfectStreak);
      const rem = Math.max(1, prog.max - prog.cur);
      const unit = nextR.type === 'totalHits' ? 'pas' : nextR.type === 'bestPerfectStreak' ? 'seri' : 'skor';
      goNextTeaser.classList.remove('hidden');
      goNextLabel.textContent = `🎁 Sıradaki ${nextR.emoji} ${nextR.title}: ${rem} ${unit} kaldı!`;
      goNextFrac.textContent = `${prog.cur}/${prog.max}`;
      goNextFill.style.width = `${Math.round(prog.ratio * 100)}%`;
    } else {
      goNextTeaser.classList.add('hidden');
    }

    if (roundNewUnlocks.length > 0) {
      goUnlocksBox.classList.remove('hidden');
      goUnlocksList.innerHTML = '';
      roundNewUnlocks.forEach((r) => {
        r.unlocks.forEach((u) => {
          const chip = document.createElement('span');
          chip.className = 'go-unlock-chip';
          chip.textContent = u.label;
          goUnlocksList.appendChild(chip);
        });
      });
    } else {
      goUnlocksBox.classList.add('hidden');
    }

    gameOverOverlay.classList.remove('hidden');
  }

  function handleTap() {
    if (studioOpen || !playerModal.classList.contains('hidden') || sideColumn.classList.contains('sheet-open')) return;
    ensureAudio();

    if (state === 'ready') {
      startPlay();
      return;
    }
    if (state === 'gameover') {
      if (performance.now() - gameOverAt >= 450) {
        resetGame(true);
      }
      return;
    }

    const now = performance.now();
    if (now < whiffCooldownUntil) return;

    const sp = getSpeedCfg();
    const perfWin = Math.max(18, sp.perfectDist * sceneScale);
    const goodWin = Math.max(46, sp.goodDist * sceneScale);
    const dy = ball.y - pawY;
    const dist = Math.abs(dy);
    const isPerfect = ball.vy > 0 && dist <= perfWin;
    const isGood =
      (ball.vy > 0 && dist <= goodWin) ||
      (ball.vy > 0 && ball.y > pawY && ball.y < groundY - ballRadius + 2);

    if (isPerfect || isGood) {
      const prevScore = score;
      let pointsEarned = 1;
      let popupText = 'GÜZEL! +1';
      let popupColor = '#fb923c';

      if (isPerfect) {
        perfectStreak += 1;
        roundPerfects += 1;
        app.stats.totalPerfects += 1;
        app.stats.dailyState.perfectsToday += 1;
        if (perfectStreak > app.stats.bestPerfectStreak) {
          app.stats.bestPerfectStreak = perfectStreak;
        }
        if (perfectStreak >= 3) {
          pointsEarned = 5;
          popupText = 'SÜPER SERİ! +5 🌟';
          popupColor = '#ec4899';
        } else if (perfectStreak === 2) {
          pointsEarned = 4;
          popupText = 'MÜKEMMEL x2! +4 🔥';
          popupColor = '#10b981';
        } else {
          pointsEarned = 3;
          popupText = 'MÜKEMMEL! +3 ✨';
          popupColor = '#10b981';
        }
      } else {
        perfectStreak = 0;
        const isGreat = dist <= goodWin * 0.65;
        if (isGreat) {
          pointsEarned = 2;
          popupText = 'HARİKA! +2 ⭐';
          popupColor = '#f59e0b';
        }
      }

      score += pointsEarned;
      app.stats.totalHits += 1;
      app.stats.dailyState.hitsToday += 1;
      if (score > app.stats.dailyState.bestScoreToday) {
        app.stats.dailyState.bestScoreToday = score;
      }
      if (score > app.stats.bestScore) {
        app.stats.bestScore = score;
        isNewBestRun = true;
      }

      // Score bump animation
      scoreVal.classList.remove('score-bump');
      void scoreVal.offsetWidth;
      scoreVal.classList.add('score-bump');

      // Speed tier-up feedback every 15 points
      const nextTier = Math.floor(score / 15);
      if (nextTier > speedTier) {
        speedTier = nextTier;
        spawnPopup('⚡ HIZLANDI!', cx, Math.max(44, pawY - 82 * sceneScale), '#0ea5e9');
      }

      ball.y = Math.min(ball.y, pawY + 6);
      ball.x = ball.x * 0.35 + cx * 0.65;
      launchBall(isPerfect, false);

      bobi.hitTimer = 0.3;
      bobi.earWiggle = isPerfect ? 0.65 : 0.4;
      bobi.squash = isPerfect ? 0.28 : 0.18;
      bobi.mood = isPerfect ? 'perfect' : 'happy';
      bobi.moodTimer = isPerfect ? 0.9 : 0.55;

      spawnParticles(particles, ball.x, ball.y + ballRadius * 0.3, null, isPerfect ? (perfectStreak >= 3 ? 22 : 16) : pointsEarned === 2 ? 12 : 9);
      spawnPopup(popupText, ball.x, ball.y - ballRadius - 12, popupColor);

      playHit(isPerfect, score);
      vibrate(isPerfect ? [16, 24, 20] : 14);

      const prevUnlockCount = app.stats.unlockedRewardIds.length;
      evaluateUnlocks(score, perfectStreak);
      saveAppState();
      renderDailyMissions();

      if (app.stats.unlockedRewardIds.length === prevUnlockCount) {
        const MILESTONES = [10, 20, 30, 50, 75, 100];
        const crossedFixed = MILESTONES.some((m) => prevScore < m && score >= m);
        const crossedHigh = score > 100 && Math.floor(prevScore / 25) < Math.floor(score / 25);
        if (crossedFixed || crossedHigh) {
          say(pickLine('milestone', { score }));
          spawnParticles(particles, cx, pawY - 22, 'rainbow', 18);
        } else if (isPerfect) {
          say(pickLine('perfect'));
        } else {
          say(pickLine('good'));
        }
      }
      updateHud();
    } else {
      whiffCooldownUntil = now + 320;
      bobi.whiffTimer = 0.26;
      bobi.earWiggle = 0.25;
      spawnPopup('Biraz erken!', cx, pawY - 24, '#fb7185');
      playWhiff();
      say(pickLine('early'));
    }
  }

  // Redesigned Bobi Dolabı (5 equal-width logical tabs)
  const STUDIO_TABS = [
    { id: 'bear', label: '🐻 Ayı' },
    { id: 'outfit', label: '👕 Giyim' },
    { id: 'acc', label: '👑 Süs' },
    { id: 'ball', label: '🏐 Top' },
    { id: 'arena', label: '🏖️ Saha' }
  ];

  function switchSideTab(target) {
    sideTabs.forEach((t) => {
      const isA = t.dataset.sideTab === target;
      t.classList.toggle('active', isA);
      t.setAttribute('aria-selected', String(isA));
    });
    sideBoardView.classList.toggle('hidden', target !== 'board');
    sideRewardsView.classList.toggle('hidden', target !== 'rewards');
    sideDailyView.classList.toggle('hidden', target !== 'daily');
  }

  function openSideSheet(tabId) {
    if (tabId) switchSideTab(tabId);
    renderSideViews();
    if (isSheetMode()) {
      sideColumn.classList.add('sheet-open');
      if (state === 'playing') pausedFromPlaying = true;
    }
    ensureAudio();
    playPop();
  }

  function closeSideSheet() {
    if (!sideColumn.classList.contains('sheet-open')) return;
    sideColumn.classList.remove('sheet-open');
    if (pausedFromPlaying && state === 'playing' && !studioOpen) {
      pausedFromPlaying = false;
      ball.y = Math.min(ball.y, pawY - Math.round(40 * sceneScale));
      ball.vy = Math.min(ball.vy, -190);
    }
    playPop();
  }

  function openStudio(open) {
    studioOpen = open;
    if (studioOpen) {
      sideColumn.classList.remove('sheet-open');
      if (state === 'playing') pausedFromPlaying = true;
      app.unseenRewardCount = 0;
      saveAppState();
      updateHud();
      studioModal.classList.remove('hidden');
      requestAnimationFrame(() => updatePreviewLayout());
      renderStudioTabs();
      renderStudioOptions();
      studioSpeech.textContent = `Harika kombinler seni bekliyor ${getPlayerName()}! 🐻✨`;
      studioSpeech.classList.remove('lock-alert');
      studioRoadmapBtn.classList.add('hidden');
      previewTrailTimer = 1.4;
      ensureAudio();
      playPop();
    } else {
      studioModal.classList.add('hidden');
      if (pausedFromPlaying && state === 'playing') {
        pausedFromPlaying = false;
        ball.y = Math.min(ball.y, pawY - Math.round(40 * sceneScale));
        ball.vy = Math.min(ball.vy, -190);
      }
      renderSideViews();
      updateHud();
      playPop();
    }
  }

  function renderStudioTabs() {
    studioTabStrip.innerHTML = '';
    STUDIO_TABS.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'studio-tab' + (activeStudioTab === t.id ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(activeStudioTab === t.id));
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        activeStudioTab = t.id;
        renderStudioTabs();
        renderStudioOptions();
        playPop();
      });
      studioTabStrip.appendChild(btn);
    });
  }

  function makeItemCard(key, value, label, reactKey, previewKind, opts) {
    const unlocked = isUnlocked(key, value);
    const active = app.custom[key] === value;
    const reward = !unlocked ? findRewardForItem(key, value) : null;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item-card' + (active ? ' active' : '') + (!unlocked ? ' locked' : '');
    btn.setAttribute('aria-pressed', String(active));

    // Top-right status badge
    if (active) {
      const ck = document.createElement('span');
      ck.className = 'card-badge';
      ck.textContent = '✓';
      btn.appendChild(ck);
    } else if (!unlocked) {
      const lk = document.createElement('span');
      lk.className = 'card-badge';
      lk.textContent = '🔒';
      btn.appendChild(lk);
    }

    // Visual (color swatch or big emoji)
    if (opts && opts.swatchHex) {
      const sw = document.createElement('span');
      sw.className = 'item-visual-swatch';
      sw.style.backgroundColor = opts.swatchHex;
      btn.appendChild(sw);
    } else {
      const em = document.createElement('span');
      em.className = 'item-visual-emoji';
      em.textContent = (opts && opts.emoji) || '✨';
      btn.appendChild(em);
    }

    const nameSpan = document.createElement('span');
    nameSpan.className = 'item-name';
    nameSpan.textContent = label;
    btn.appendChild(nameSpan);

    // Locked target & built-in progress bar
    if (!unlocked && reward) {
      const prog = getRewardProgress(reward, score, perfectStreak);
      const meta = document.createElement('div');
      meta.className = 'item-lock-meta';
      const lbl = document.createElement('span');
      lbl.className = 'item-lock-label';
      lbl.textContent = `${reward.reqLabel} • ${prog.cur}/${prog.max}`;
      const track = document.createElement('div');
      track.className = 'progress-track progress-track-xs';
      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      fill.style.width = `${Math.round(prog.ratio * 100)}%`;
      track.appendChild(fill);
      meta.appendChild(lbl);
      meta.appendChild(track);
      btn.appendChild(meta);
    }

    btn.addEventListener('click', () => {
      if (!unlocked) {
        playLockedBump();
        btn.classList.remove('shake');
        void btn.offsetWidth;
        btn.classList.add('shake');
        const prog = reward ? getRewardProgress(reward, score, perfectStreak) : null;
        if (reward && prog) {
          const rem = Math.max(1, prog.max - prog.cur);
          const unit = reward.type === 'totalHits' ? 'pas' : reward.type === 'bestPerfectStreak' ? 'seri' : 'skor';
          say(`🔒 "${label}" için ${rem} ${unit} daha gerekli! (${prog.cur}/${prog.max})`, true);
        } else {
          say(`🔒 "${label}" henüz kilitli ${getPlayerName()}!`, true);
        }
        bobi.earWiggle = 0.28;
        return;
      }
      app.custom[key] = value;
      saveAppState();
      renderStudioOptions();
      if (reactKey) say(pickLine(reactKey), false);
      triggerPreviewEffect(previewKind || key);
      playPop();
    });

    return btn;
  }

  function makeSectionEl(title) {
    const wrap = document.createElement('div');
    const hEl = document.createElement('div');
    hEl.className = 'opt-section-title';
    hEl.textContent = title;
    wrap.appendChild(hEl);
    return wrap;
  }

  function appendFilteredGrid(parent, title, items, gridClass) {
    const list = studioFilterUnlocked ? items.filter((it) => isUnlocked(it.key, it.value)) : items;
    const sec = makeSectionEl(title);
    const grid = document.createElement('div');
    grid.className = 'cards-grid ' + (gridClass || '');
    if (!list.length) {
      const note = document.createElement('div');
      note.className = 'empty-filter-note';
      note.textContent = 'Bu bölümde henüz açık ödül yok. "Tümü" ile hedefleri görebilirsin! 🎁';
      grid.appendChild(note);
    } else {
      list.forEach((it) => {
        grid.appendChild(makeItemCard(it.key, it.value, it.label, it.reactKey, it.previewKind, it.opts));
      });
    }
    sec.appendChild(grid);
    parent.appendChild(sec);
  }

  function renderStudioOptions() {
    const prevScroll = studioOptionsArea.scrollTop;
    studioOptionsArea.innerHTML = '';

    if (activeStudioTab === 'bear') {
      appendFilteredGrid(
        studioOptionsArea,
        'Kürk Rengi',
        Object.keys(D.FUR_PRESETS).map((id) => ({
          key: 'fur',
          value: id,
          label: D.FUR_PRESETS[id].label,
          reactKey: 'reactBear',
          previewKind: 'bear',
          opts: { swatchHex: D.FUR_PRESETS[id].main }
        }))
      );
      appendFilteredGrid(
        studioOptionsArea,
        'Yanaklar',
        D.CHEEK_PRESETS.map((c) => ({
          key: 'cheeks',
          value: c.id,
          label: c.label,
          reactKey: 'reactBear',
          previewKind: 'bear',
          opts: { emoji: c.emoji }
        })),
        'cards-grid-4'
      );

      const nameSec = makeSectionEl('Oyuncu Adı');
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 16;
      input.value = app.custom.playerName;
      input.placeholder = 'Ala';
      input.className = 'text-input';
      input.style.width = '100%';
      input.addEventListener('input', () => {
        app.custom.playerName = input.value;
        saveAppState();
        updateHud();
        say(`Merhaba ${getPlayerName()}! Çok tatlı isim! 🐻💛`, false);
      });
      nameSec.appendChild(input);
      studioOptionsArea.appendChild(nameSec);
    } else if (activeStudioTab === 'outfit') {
      appendFilteredGrid(
        studioOptionsArea,
        'Kıyafet Stili',
        D.OUTFIT_STYLES.map((o) => ({
          key: 'outfit',
          value: o.id,
          label: o.label,
          reactKey: 'reactOutfit',
          previewKind: 'outfit',
          opts: { emoji: o.emoji }
        }))
      );
      appendFilteredGrid(
        studioOptionsArea,
        'Kıyafet Rengi',
        Object.keys(D.OUTFIT_COLORS).map((id) => ({
          key: 'outfitColor',
          value: id,
          label: D.OUTFIT_COLORS[id].label,
          reactKey: 'reactOutfit',
          previewKind: 'outfit',
          opts: { swatchHex: D.OUTFIT_COLORS[id].main }
        }))
      );
    } else if (activeStudioTab === 'acc') {
      appendFilteredGrid(
        studioOptionsArea,
        'Şapka & Saç Aksesuarı',
        D.HAT_OPTIONS.map((hOpt) => ({
          key: 'hat',
          value: hOpt.id,
          label: hOpt.label,
          reactKey: 'reactAcc',
          previewKind: 'acc',
          opts: { emoji: hOpt.emoji }
        }))
      );
      appendFilteredGrid(
        studioOptionsArea,
        'Gözlük',
        D.GLASSES_OPTIONS.map((g) => ({
          key: 'glasses',
          value: g.id,
          label: g.label,
          reactKey: 'reactAcc',
          previewKind: 'acc',
          opts: { emoji: g.emoji }
        })),
        'cards-grid-4'
      );
    } else if (activeStudioTab === 'ball') {
      appendFilteredGrid(
        studioOptionsArea,
        'Voleybol Topu',
        D.BALL_OPTIONS.map((b) => ({
          key: 'ballStyle',
          value: b.id,
          label: b.label,
          reactKey: 'reactBall',
          previewKind: 'ball',
          opts: { emoji: b.emoji }
        }))
      );
      appendFilteredGrid(
        studioOptionsArea,
        'Top İzi',
        D.TRAIL_OPTIONS.map((tr) => ({
          key: 'ballTrail',
          value: tr.id,
          label: tr.label,
          reactKey: 'reactBall',
          previewKind: 'trail',
          opts: { emoji: tr.emoji }
        })),
        'cards-grid-4'
      );
      appendFilteredGrid(
        studioOptionsArea,
        'Vuruş Efekti',
        D.HIT_EFFECT_OPTIONS.map((f) => ({
          key: 'hitEffect',
          value: f.id,
          label: f.label,
          reactKey: 'reactFx',
          previewKind: 'fx',
          opts: { emoji: f.emoji }
        })),
        'cards-grid-4'
      );
    } else if (activeStudioTab === 'arena') {
      appendFilteredGrid(
        studioOptionsArea,
        'Arena',
        D.ARENA_OPTIONS.map((a) => ({
          key: 'arena',
          value: a.id,
          label: a.label,
          reactKey: 'reactArena',
          previewKind: 'arena',
          opts: { emoji: a.emoji }
        }))
      );
      appendFilteredGrid(
        studioOptionsArea,
        'Atmosfer',
        D.ATMOSPHERE_OPTIONS.map((at) => ({
          key: 'atmosphere',
          value: at.id,
          label: at.label,
          reactKey: 'reactArena',
          previewKind: 'arena',
          opts: { emoji: at.emoji }
        })),
        'cards-grid-4'
      );
      appendFilteredGrid(
        studioOptionsArea,
        'Oyun Hızı',
        D.SPEED_OPTIONS.map((s) => ({
          key: 'speed',
          value: s.id,
          label: s.label,
          reactKey: 'reactFx',
          previewKind: 'speed',
          opts: { emoji: s.emoji }
        }))
      );
    }

    studioOptionsArea.scrollTop = prevScroll;
  }

  function randomizeUnlocked() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const onlyUnlocked = (key, vals) => vals.filter((v) => isUnlocked(key, v));
    const apply = (key, vals) => {
      const list = onlyUnlocked(key, vals);
      if (list.length) app.custom[key] = pick(list);
    };
    apply('fur', Object.keys(D.FUR_PRESETS));
    apply('cheeks', D.CHEEK_PRESETS.map((x) => x.id));
    apply('outfit', D.OUTFIT_STYLES.map((x) => x.id));
    apply('outfitColor', Object.keys(D.OUTFIT_COLORS));
    apply('hat', D.HAT_OPTIONS.map((x) => x.id));
    apply('glasses', D.GLASSES_OPTIONS.map((x) => x.id));
    apply('ballStyle', D.BALL_OPTIONS.map((x) => x.id));
    apply('ballTrail', D.TRAIL_OPTIONS.map((x) => x.id));
    apply('arena', D.ARENA_OPTIONS.map((x) => x.id));
    apply('atmosphere', D.ATMOSPHERE_OPTIONS.map((x) => x.id));
    apply('hitEffect', D.HIT_EFFECT_OPTIONS.map((x) => x.id));
    saveAppState();
    renderStudioOptions();
    say(pickLine('reactRandom'));
    triggerPreviewEffect('random');
    playPop();
  }

  // Event listeners
  canvas.addEventListener('pointerdown', (e) => {
    if (e.isPrimary === false) return;
    e.preventDefault();
    handleTap();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (state === 'playing' && !studioOpen) {
        tabPaused = true;
      }
    } else if (tabPaused) {
      tabPaused = false;
      if (state === 'playing' && !studioOpen) {
        ball.y = Math.min(ball.y, pawY - 45);
        ball.vy = Math.min(ball.vy, -200);
      }
      lastTime = performance.now();
    }
  });

  // Safe backdrop dismissal (prevents accidental close while touch scrolling)
  function bindBackdropClose(el, onClose) {
    let downOnBackdrop = false;
    el.addEventListener('pointerdown', (e) => {
      downOnBackdrop = e.target === el;
    });
    el.addEventListener('click', (e) => {
      if (downOnBackdrop && e.target === el) {
        onClose();
      }
      downOnBackdrop = false;
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape') {
      if (!playerModal.classList.contains('hidden')) { e.preventDefault(); playerModal.classList.add('hidden'); }
      else if (studioOpen) { e.preventDefault(); openStudio(false); }
      else if (sideColumn.classList.contains('sheet-open')) { e.preventDefault(); closeSideSheet(); }
      return;
    }
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (studioOpen || !playerModal.classList.contains('hidden') || sideColumn.classList.contains('sheet-open')) return;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'Enter') {
      if (e.code === 'Enter' && document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      handleTap();
    }
  });

  openStudioBtn.addEventListener('click', () => openStudio(true));
  studioDoneBtn.addEventListener('click', () => openStudio(false));
  studioRandomBtn.addEventListener('click', randomizeUnlocked);
  filterAllBtn.addEventListener('click', () => {
    studioFilterUnlocked = false;
    filterAllBtn.classList.add('active');
    filterAllBtn.setAttribute('aria-pressed', 'true');
    filterUnlockedBtn.classList.remove('active');
    filterUnlockedBtn.setAttribute('aria-pressed', 'false');
    renderStudioOptions();
    playPop();
  });
  filterUnlockedBtn.addEventListener('click', () => {
    studioFilterUnlocked = true;
    filterUnlockedBtn.classList.add('active');
    filterUnlockedBtn.setAttribute('aria-pressed', 'true');
    filterAllBtn.classList.remove('active');
    filterAllBtn.setAttribute('aria-pressed', 'false');
    renderStudioOptions();
    playPop();
  });
  studioToRewardsBtn.addEventListener('click', () => {
    openStudio(false);
    openSideSheet('rewards');
  });
  studioToBoardBtn.addEventListener('click', () => {
    openStudio(false);
    openSideSheet('board');
  });
  studioRoadmapBtn.addEventListener('click', () => {
    openStudio(false);
    openSideSheet('rewards');
  });
  bindBackdropClose(studioModal, () => openStudio(false));
  bindBackdropClose(sideColumn, closeSideSheet);
  closeSideBtn.addEventListener('click', closeSideSheet);
  nextRewardStrip.addEventListener('click', () => openSideSheet('rewards'));

  goOpenStudioBtn.addEventListener('click', () => openStudio(true));
  goReplayBtn.addEventListener('click', () => resetGame(true));
  goWearBtn.addEventListener('click', () => {
    if (roundNewUnlocks.length > 0) {
      roundNewUnlocks.forEach((r) => applyRewardBundle(r));
    }
    openStudio(true);
  });

  goNameInput.addEventListener('input', () => {
    app.custom.playerName = goNameInput.value;
    if (app.leaderboard.length && score > 0 && app.leaderboard[0].score === score) {
      app.leaderboard[0].name = getPlayerName();
    }
    saveAppState();
    updateHud();
    renderLeaderboard();
  });

  mobileBoardBtn.addEventListener('click', () => {
    openSideSheet('board');
  });

  sideTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchSideTab(tab.dataset.sideTab);
      playPop();
    });
  });

  resetBoardBtn.addEventListener('click', () => {
    if (!resetBoardBtn.classList.contains('confirm')) {
      resetBoardBtn.classList.add('confirm');
      resetBoardBtn.textContent = 'Emin misin?';
      clearTimeout(resetConfirmTimer);
      resetConfirmTimer = setTimeout(() => {
        resetBoardBtn.classList.remove('confirm');
        resetBoardBtn.textContent = 'Skorları Sıfırla';
      }, 3000);
      return;
    }
    clearTimeout(resetConfirmTimer);
    resetBoardBtn.classList.remove('confirm');
    resetBoardBtn.textContent = 'Skorları Sıfırla';
    app.leaderboard = [];
    saveAppState();
    renderLeaderboard();
    playPop();
  });

  resetAllBtn.addEventListener('click', () => {
    if (!resetAllBtn.classList.contains('confirm')) {
      resetAllBtn.classList.add('confirm');
      resetAllBtn.textContent = 'Hepsini sil?';
      clearTimeout(resetAllConfirmTimer);
      resetAllConfirmTimer = setTimeout(() => {
        resetAllBtn.classList.remove('confirm');
        resetAllBtn.textContent = 'İlerlemeyi Sıfırla';
      }, 3000);
      return;
    }
    clearTimeout(resetAllConfirmTimer);
    resetAllBtn.classList.remove('confirm');
    resetAllBtn.textContent = 'İlerlemeyi Sıfırla';
    const keepName = getPlayerName();
    app = defaultState();
    app.custom.playerName = keepName;
    app.soundEnabled = soundEnabled;
    saveAppState();
    resetGame(false);
    renderSideViews();
    updateHud();
    playPop();
  });

  playerPillBtn.addEventListener('click', () => {
    playerModalInput.value = getPlayerName();
    playerModal.classList.remove('hidden');
    setTimeout(() => playerModalInput.focus(), 40);
  });
  playerModalCancel.addEventListener('click', () => playerModal.classList.add('hidden'));
  playerModalSave.addEventListener('click', () => {
    app.custom.playerName = playerModalInput.value.trim() || 'Ala';
    saveAppState();
    playerModal.classList.add('hidden');
    updateHud();
    renderDailyMissions();
    say(`Merhaba ${getPlayerName()}! Hadi oynayalım! 🐻`);
    playPop();
  });
  bindBackdropClose(playerModal, () => playerModal.classList.add('hidden'));

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    app.soundEnabled = soundEnabled;
    saveAppState();
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
    if (soundEnabled) ensureAudio();
  });

  restartBtn.addEventListener('click', () => {
    ensureAudio();
    resetGame(false);
  });

  // Shared Scene Renderer (used by both main canvas and studio preview!)
  function getPalette() {
    const isDarkView = app.custom.atmosphere === 'night' || app.custom.arena === 'space';
    const isSunset = app.custom.atmosphere === 'sunset';
    let skyTop, skyMid, skyBot, floorTop, floorBot, farHill, courtLine, netPost, netMesh, netTape, cloudColor;

    switch (app.custom.arena) {
      case 'park':
        skyTop = isDarkView ? '#0f172a' : isSunset ? '#7c3aed' : '#7dd3fc';
        skyMid = isDarkView ? '#1e3a5f' : isSunset ? '#fb7185' : '#e0f2fe';
        skyBot = isDarkView ? '#14532d' : isSunset ? '#fde68a' : '#fef9c3';
        farHill = isDarkView ? '#166534' : '#86efac';
        floorTop = isDarkView ? '#15803d' : '#4ade80';
        floorBot = isDarkView ? '#14532d' : '#16a34a';
        courtLine = 'rgba(255,255,255,0.68)';
        netPost = '#78350f';
        netMesh = 'rgba(255,255,255,0.45)';
        netTape = '#ffffff';
        cloudColor = isDarkView ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.9)';
        break;
      case 'space':
        skyTop = '#020617';
        skyMid = isSunset ? '#4c1d95' : '#0f172a';
        skyBot = isSunset ? '#9d174d' : '#312e81';
        farHill = '#334155';
        floorTop = '#64748b';
        floorBot = '#334155';
        courtLine = 'rgba(56,189,248,0.72)';
        netPost = '#38bdf8';
        netMesh = 'rgba(56,189,248,0.35)';
        netTape = '#7dd3fc';
        cloudColor = 'rgba(167,139,250,0.15)';
        break;
      case 'candy':
        skyTop = isDarkView ? '#4a044e' : isSunset ? '#f43f5e' : '#f9a8d4';
        skyMid = isDarkView ? '#86198f' : isSunset ? '#fb923c' : '#fbcfe8';
        skyBot = isDarkView ? '#312e81' : '#fef3c7';
        farHill = isDarkView ? '#701a75' : '#d8b4fe';
        floorTop = isDarkView ? '#0d9488' : '#a7f3d0';
        floorBot = isDarkView ? '#115e59' : '#6ee7b7';
        courtLine = 'rgba(255,255,255,0.85)';
        netPost = '#fb7185';
        netMesh = 'rgba(255,255,255,0.55)';
        netTape = '#fde047';
        cloudColor = isDarkView ? 'rgba(252,231,243,0.22)' : 'rgba(255,255,255,0.92)';
        break;
      case 'snow':
        skyTop = isDarkView ? '#0f172a' : isSunset ? '#6366f1' : '#93c5fd';
        skyMid = isDarkView ? '#1e293b' : isSunset ? '#f472b6' : '#dbeafe';
        skyBot = isDarkView ? '#334155' : isSunset ? '#fed7aa' : '#f8fafc';
        farHill = isDarkView ? '#475569' : '#cbd5e1';
        floorTop = isDarkView ? '#cbd5e1' : '#f1f5f9';
        floorBot = isDarkView ? '#94a3b8' : '#cbd5e1';
        courtLine = 'rgba(56,189,248,0.55)';
        netPost = '#0284c7';
        netMesh = 'rgba(148,163,184,0.4)';
        netTape = '#38bdf8';
        cloudColor = isDarkView ? 'rgba(226,232,240,0.18)' : 'rgba(255,255,255,0.92)';
        break;
      case 'gym':
        skyTop = isDarkView ? '#1e1b4b' : '#334155';
        skyMid = isDarkView ? '#312e81' : '#475569';
        skyBot = isDarkView ? '#475569' : '#64748b';
        farHill = '#1e293b';
        floorTop = '#d97706';
        floorBot = '#92400e';
        courtLine = 'rgba(255,255,255,0.8)';
        netPost = '#e2e8f0';
        netMesh = 'rgba(255,255,255,0.42)';
        netTape = '#fbbf24';
        cloudColor = 'rgba(255,255,255,0.08)';
        break;
      default:
        skyTop = isDarkView ? '#1e293b' : isSunset ? '#7c2d12' : '#7dd3fc';
        skyMid = isDarkView ? '#3730a3' : isSunset ? '#ea580c' : '#e0f2fe';
        skyBot = isDarkView ? '#9a3412' : isSunset ? '#fde047' : '#fef3c7';
        farHill = isDarkView ? '#451a03' : '#fde68a';
        floorTop = isDarkView ? '#92400e' : '#fcd34d';
        floorBot = isDarkView ? '#78350f' : '#f59e0b';
        courtLine = isDarkView ? 'rgba(254,243,199,0.34)' : 'rgba(255,255,255,0.72)';
        netPost = isDarkView ? 'rgba(254,243,199,0.3)' : 'rgba(120,53,15,0.3)';
        netMesh = isDarkView ? 'rgba(254,243,199,0.22)' : 'rgba(255,255,255,0.48)';
        netTape = isDarkView ? 'rgba(254,243,199,0.52)' : 'rgba(255,255,255,0.88)';
        cloudColor = isDarkView ? 'rgba(254,215,170,0.16)' : 'rgba(255,255,255,0.9)';
    }

    const uiLight = !isDarkView && app.custom.arena !== 'gym';
    return {
      isDarkView,
      isSunset,
      skyTop,
      skyMid,
      skyBot,
      farHill,
      floorTop,
      floorBot,
      courtLine,
      netPost,
      netMesh,
      netTape,
      cloudColor,
      sunColor: isDarkView ? '#fef3c7' : isSunset ? '#fb923c' : '#fde047',
      sunGlow: isDarkView ? 'rgba(254,243,199,0.22)' : isSunset ? 'rgba(251,146,60,0.38)' : 'rgba(253,224,71,0.36)',
      bubbleBg: '#fffdf7',
      bubbleBorder: '#f59e0b',
      bubbleText: '#451a03',
      bubbleShadow: isDarkView ? 'rgba(0,0,0,0.32)' : 'rgba(120,53,15,0.16)',
      hintBg: uiLight ? 'rgba(255,255,255,0.86)' : 'rgba(15,23,42,0.7)',
      hintText: uiLight ? '#78350f' : '#fef3c7',
      shadowColor: isDarkView ? 'rgba(0,0,0,0.4)' : 'rgba(15,23,42,0.22)',
      ringIdle: isDarkView ? 'rgba(125,211,252,0.72)' : 'rgba(14,165,233,0.65)',
      ringGood: 'rgba(251,191,36,0.95)',
      ringPerfect: 'rgba(16,185,129,1)'
    };
  }

  function drawRoundedRect(c, x, y, rw, rh, rad) {
    const rr = Math.min(rad, rw / 2, rh / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.lineTo(x + rw - rr, y);
    c.quadraticCurveTo(x + rw, y, x + rw, y + rr);
    c.lineTo(x + rw, y + rh - rr);
    c.quadraticCurveTo(x + rw, y + rh, x + rw - rr, y + rh);
    c.lineTo(x + rr, y + rh);
    c.quadraticCurveTo(x, y + rh, x, y + rh - rr);
    c.lineTo(x, y + rr);
    c.quadraticCurveTo(x, y, x + rr, y);
    c.closePath();
  }

  function drawHeart(c, x, y, s) {
    c.beginPath();
    c.moveTo(x, y + s);
    c.bezierCurveTo(x - s * 1.4, y + s * 0.2, x - s * 1.2, y - s * 1.1, x, y - s * 0.35);
    c.bezierCurveTo(x + s * 1.2, y - s * 1.1, x + s * 1.4, y + s * 0.2, x, y + s);
    c.fill();
  }

  function drawSparkle(c, x, y, r) {
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.38;
      const ang = (Math.PI * i) / 4;
      if (i === 0) c.moveTo(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad);
      else c.lineTo(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad);
    }
    c.closePath();
    c.fill();
  }

  function drawStar5(c, x, y, rOuter, rInner) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const a = -Math.PI / 2 + (Math.PI * i) / 5;
      if (i === 0) c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      else c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    c.closePath();
  }

  function drawBackground(c, pal, cw, ch, gY, isPreview) {
    const skyGrad = c.createLinearGradient(0, 0, 0, gY);
    skyGrad.addColorStop(0, pal.skyTop);
    skyGrad.addColorStop(0.55, pal.skyMid);
    skyGrad.addColorStop(1, pal.skyBot);
    c.fillStyle = skyGrad;
    c.fillRect(0, 0, cw, ch);

    if (pal.isDarkView || app.custom.arena === 'space') {
      stars.forEach((s) => {
        const tw = 0.4 + 0.6 * Math.sin(globalTime * 2.2 + s.phase);
        c.fillStyle = `rgba(254, 249, 195, ${tw * 0.85})`;
        c.beginPath();
        c.arc(s.x * cw, s.y * gY, s.r, 0, Math.PI * 2);
        c.fill();
      });
    }

    if (app.custom.arena === 'space') {
      const px = cw * 0.18;
      const py = Math.min(72, gY * 0.34);
      c.save();
      c.translate(px, py);
      c.fillStyle = 'rgba(167,139,250,0.22)';
      c.beginPath();
      c.arc(0, 0, isPreview ? 24 : 38, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#c084fc';
      c.beginPath();
      c.arc(0, 0, isPreview ? 14 : 22, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(253,224,71,0.78)';
      c.lineWidth = isPreview ? 3 : 4;
      c.beginPath();
      c.ellipse(0, 0, isPreview ? 24 : 38, isPreview ? 6 : 9, -0.25, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    } else if (app.custom.arena === 'gym') {
      c.save();
      c.fillStyle = 'rgba(254,249,195,0.09)';
      c.beginPath();
      c.moveTo(cw * 0.22, 0);
      c.lineTo(cw * 0.02, gY);
      c.lineTo(cw * 0.44, gY);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(cw * 0.78, 0);
      c.lineTo(cw * 0.56, gY);
      c.lineTo(cw * 0.98, gY);
      c.closePath();
      c.fill();
      if (!isPreview) {
        c.fillStyle = '#ef4444';
        drawRoundedRect(c, cw * 0.12, 22, 54, 34, 5);
        c.fill();
        c.fillStyle = '#fbbf24';
        drawStar5(c, cw * 0.12 + 27, 39, 9, 4);
        c.fill();
      }
      c.restore();
    } else {
      const sunX = cw * 0.14;
      const sunY = isPreview ? 44 : 68;
      c.fillStyle = pal.sunGlow;
      c.beginPath();
      c.arc(sunX, sunY, isPreview ? 24 : 38, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = pal.sunColor;
      c.beginPath();
      c.arc(sunX, sunY, isPreview ? 14 : 22, 0, Math.PI * 2);
      c.fill();
      if (pal.isDarkView) {
        c.fillStyle = pal.skyTop;
        c.beginPath();
        c.arc(sunX + (isPreview ? 5 : 8), sunY - (isPreview ? 3 : 5), isPreview ? 12 : 18, 0, Math.PI * 2);
        c.fill();
      }

      c.fillStyle = pal.cloudColor;
      clouds.forEach((cl) => {
        const x = cl.x * cw;
        const y = cl.y * gY + 12;
        const s = cl.s * (isPreview ? 0.65 : 1.0);
        c.beginPath();
        c.arc(x, y, 16 * s, 0, Math.PI * 2);
        c.arc(x + 17 * s, y - 5 * s, 20 * s, 0, Math.PI * 2);
        c.arc(x + 36 * s, y, 15 * s, 0, Math.PI * 2);
        c.fill();
      });
    }

    if (app.custom.arena === 'snow') {
      c.fillStyle = pal.farHill;
      c.beginPath();
      c.moveTo(0, gY);
      c.lineTo(cw * 0.18, gY - (isPreview ? 52 : 90));
      c.lineTo(cw * 0.36, gY - 22);
      c.lineTo(cw * 0.62, gY - (isPreview ? 60 : 106));
      c.lineTo(cw * 0.85, gY - 26);
      c.lineTo(cw, gY - (isPreview ? 44 : 74));
      c.lineTo(cw, gY + 4);
      c.lineTo(0, gY + 4);
      c.closePath();
      c.fill();
    } else if (app.custom.arena === 'beach') {
      c.fillStyle = pal.isDarkView ? '#1e3a8a' : pal.isSunset ? '#c2410c' : '#38bdf8';
      c.fillRect(0, gY - (isPreview ? 16 : 26), cw, isPreview ? 18 : 28);
      c.fillStyle = pal.farHill;
      c.beginPath();
      c.moveTo(0, gY - 6);
      c.quadraticCurveTo(cw * 0.3, gY - 22, cw * 0.65, gY - 8);
      c.quadraticCurveTo(cw * 0.85, gY - 2, cw, gY - 14);
      c.lineTo(cw, gY + 8);
      c.lineTo(0, gY + 8);
      c.closePath();
      c.fill();
    } else if (app.custom.arena !== 'gym') {
      c.fillStyle = pal.farHill;
      c.beginPath();
      c.moveTo(0, gY - 6);
      c.quadraticCurveTo(cw * 0.28, gY - 46, cw * 0.56, gY - 16);
      c.quadraticCurveTo(cw * 0.82, gY + 2, cw, gY - 30);
      c.lineTo(cw, gY + 10);
      c.lineTo(0, gY + 10);
      c.closePath();
      c.fill();
    }

    // Side scenery props
    if (app.custom.arena === 'park') {
      [0.08, 0.92].forEach((fx) => {
        const tx = cw * fx;
        c.fillStyle = '#78350f';
        c.fillRect(tx - 4, gY - (isPreview ? 28 : 46), 8, isPreview ? 28 : 46);
        c.fillStyle = pal.isDarkView ? '#14532d' : '#22c55e';
        c.beginPath();
        c.arc(tx, gY - (isPreview ? 36 : 58), isPreview ? 16 : 26, 0, Math.PI * 2);
        c.fill();
      });
    } else if (app.custom.arena === 'candy') {
      [0.09, 0.91].forEach((fx, idx) => {
        const lx = cw * fx;
        c.fillStyle = '#ffffff';
        c.fillRect(lx - 2.5, gY - (isPreview ? 38 : 62), 5, isPreview ? 38 : 62);
        c.fillStyle = idx === 0 ? '#fb7185' : '#38bdf8';
        c.beginPath();
        c.arc(lx, gY - (isPreview ? 40 : 64), isPreview ? 12 : 18, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = '#ffffff';
        c.lineWidth = 2.5;
        c.beginPath();
        c.arc(lx, gY - (isPreview ? 40 : 64), isPreview ? 6 : 9, 0, Math.PI * 1.6);
        c.stroke();
      });
    } else if (app.custom.arena === 'snow') {
      [0.09, 0.91].forEach((fx) => {
        const px = cw * fx;
        c.fillStyle = '#78350f';
        c.fillRect(px - 3, gY - 14, 6, 14);
        c.fillStyle = '#0f766e';
        c.beginPath();
        c.moveTo(px, gY - (isPreview ? 46 : 70));
        c.lineTo(px - (isPreview ? 14 : 22), gY - 12);
        c.lineTo(px + (isPreview ? 14 : 22), gY - 12);
        c.closePath();
        c.fill();
      });
    }

    // Volleyball net silhouette
    const netLeft = Math.max(16, cw * 0.08);
    const netRight = Math.min(cw - 16, cw * 0.92);
    const netTop = gY - (isPreview ? 40 : 64);
    const netH = isPreview ? 20 : 32;
    c.strokeStyle = pal.netPost;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(netLeft, gY);
    c.lineTo(netLeft, netTop - 6);
    c.moveTo(netRight, gY);
    c.lineTo(netRight, netTop - 6);
    c.stroke();

    c.strokeStyle = pal.netMesh;
    c.lineWidth = 1;
    for (let x = netLeft; x <= netRight; x += 14) {
      c.beginPath();
      c.moveTo(x, netTop);
      c.lineTo(x, netTop + netH);
      c.stroke();
    }
    for (let y = netTop; y <= netTop + netH; y += 9) {
      c.beginPath();
      c.moveTo(netLeft, y);
      c.lineTo(netRight, y);
      c.stroke();
    }
    c.strokeStyle = pal.netTape;
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(netLeft, netTop);
    c.lineTo(netRight, netTop);
    c.stroke();

    // Floor
    const floorGrad = c.createLinearGradient(0, gY - 4, 0, ch);
    floorGrad.addColorStop(0, pal.floorTop);
    floorGrad.addColorStop(1, pal.floorBot);
    c.fillStyle = floorGrad;
    c.fillRect(0, gY - 4, cw, ch - gY + 4);

    c.strokeStyle = pal.courtLine;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(14, gY + 10);
    c.lineTo(cw - 14, gY + 10);
    c.stroke();

    if (app.custom.arena === 'park') {
      c.fillStyle = '#fef9c3';
      [0.14, 0.28, 0.72, 0.86].forEach((fx, i) => {
        c.beginPath();
        c.arc(cw * fx, gY + 14 + (i % 2) * 8, 3, 0, Math.PI * 2);
        c.fill();
      });
    } else if (app.custom.arena === 'gym') {
      c.strokeStyle = 'rgba(120,53,15,0.22)';
      c.lineWidth = 1;
      for (let y = gY + 14; y < ch; y += 10) {
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(cw, y);
        c.stroke();
      }
    }

    if (app.custom.arena === 'snow') {
      c.fillStyle = 'rgba(255,255,255,0.84)';
      ambientFlakes.forEach((f) => {
        c.beginPath();
        c.arc(f.x * cw, f.y * gY, f.r, 0, Math.PI * 2);
        c.fill();
      });
    }
    if (app.custom.atmosphere === 'festive') {
      ambientFlakes.forEach((f) => {
        c.fillStyle = `hsla(${f.hue}, 88%, 68%, 0.75)`;
        drawSparkle(c, f.x * cw, f.y * gY, f.r + 1.8);
      });
    }
  }

  function drawBobi(c, pal, posX, footY, scale, lookX, lookY, isPreview) {
    const fur = D.FUR_PRESETS[app.custom.fur] || D.FUR_PRESETS.classic;
    const outfitCol = D.OUTFIT_COLORS[app.custom.outfitColor] || D.OUTFIT_COLORS.orange;
    const limbColor = fur.panda ? fur.patch : fur.main;
    const limbDark = fur.panda ? '#0f172a' : fur.dark;
    const earColor = fur.panda ? fur.patch : fur.main;

    c.save();
    const squashX = 1 + bobi.squash * 0.22;
    const squashY = 1 - bobi.squash * 0.18;

    c.fillStyle = pal.shadowColor;
    c.beginPath();
    c.ellipse(posX, footY + 1, 40 * scale * (1 + bobi.bounceY * 0.008), 7.5 * scale, 0, 0, Math.PI * 2);
    c.fill();

    c.translate(posX, footY + bobi.bounceY * scale);
    c.scale(scale * squashX, scale * squashY);

    const earWig = Math.sin(globalTime * 30) * bobi.earWiggle * 0.14;

    if (app.custom.outfit === 'hero') {
      const flutter = Math.sin(globalTime * 5.2) * 6;
      c.fillStyle = outfitCol.accent;
      c.strokeStyle = outfitCol.dark;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-22, -52);
      c.quadraticCurveTo(-40, -28 + flutter * 0.4, -36 - flutter * 0.4, -6);
      c.quadraticCurveTo(0, 2 + flutter * 0.5, 36 + flutter * 0.4, -6);
      c.quadraticCurveTo(40, -28 - flutter * 0.4, 22, -52);
      c.closePath();
      c.fill();
      c.stroke();
    }

    // Feet
    c.fillStyle = limbColor;
    c.strokeStyle = limbDark;
    c.lineWidth = 2;
    [-18, 18].forEach((fx) => {
      c.beginPath();
      c.ellipse(fx, -4, 13, 8, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = fur.snout;
      c.beginPath();
      c.ellipse(fx, -3, 6, 4, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = limbColor;
    });

    // Torso
    c.fillStyle = app.custom.outfit === 'astro' ? '#f8fafc' : app.custom.outfit === 'overalls' ? '#ffffff' : outfitCol.main;
    c.strokeStyle = app.custom.outfit === 'astro' ? '#94a3b8' : app.custom.outfit === 'overalls' ? '#cbd5e1' : outfitCol.dark;
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(0, -32, 31, 30, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    if (app.custom.outfit === 'jersey') {
      c.fillStyle = outfitCol.light;
      c.beginPath();
      c.ellipse(0, -28, 17, 16, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = outfitCol.main;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(-14, -22);
      c.quadraticCurveTo(0, -17, 14, -22);
      c.stroke();
      c.fillStyle = '#fbbf24';
      c.beginPath();
      c.arc(0, -31, 4.5, 0, Math.PI * 2);
      c.fill();
    } else if (app.custom.outfit === 'hoodie') {
      c.fillStyle = outfitCol.dark;
      c.beginPath();
      c.ellipse(0, -54, 22, 8, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#ffffff';
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-7, -48);
      c.lineTo(-8, -35);
      c.moveTo(7, -48);
      c.lineTo(8, -35);
      c.stroke();
      c.fillStyle = outfitCol.dark;
      drawRoundedRect(c, -14, -28, 28, 14, 6);
      c.fill();
    } else if (app.custom.outfit === 'hero') {
      c.fillStyle = '#fbbf24';
      c.strokeStyle = '#b45309';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(0, -44);
      c.lineTo(11, -34);
      c.lineTo(0, -20);
      c.lineTo(-11, -34);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#ffffff';
      drawStar5(c, 0, -32.5, 5.5, 2.5);
      c.fill();
    } else if (app.custom.outfit === 'royal') {
      c.fillStyle = '#fbbf24';
      c.fillRect(-3.5, -52, 7, 42);
      c.fillStyle = '#fefce8';
      for (let i = 0; i < 5; i++) {
        c.beginPath();
        c.arc(-16 + i * 8, -54, 5.2, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = '#b45309';
      [-40, -29, -18].forEach((by) => {
        c.beginPath();
        c.arc(0, by, 2.2, 0, Math.PI * 2);
        c.fill();
      });
    } else if (app.custom.outfit === 'overalls') {
      c.fillStyle = outfitCol.main;
      c.strokeStyle = outfitCol.dark;
      c.lineWidth = 1.8;
      c.beginPath();
      c.arc(0, -26, 28, 0.05, Math.PI - 0.05);
      c.lineTo(-18, -42);
      c.lineTo(18, -42);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillRect(-16, -56, 7, 17);
      c.fillRect(9, -56, 7, 17);
      c.fillStyle = '#fbbf24';
      c.beginPath();
      c.arc(-12.5, -40, 3, 0, Math.PI * 2);
      c.arc(12.5, -40, 3, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = outfitCol.light;
      c.lineWidth = 1.5;
      drawRoundedRect(c, -9, -31, 18, 12, 3);
      c.stroke();
    } else if (app.custom.outfit === 'astro') {
      c.fillStyle = '#94a3b8';
      drawRoundedRect(c, -20, -56, 40, 8, 4);
      c.fill();
      c.fillStyle = '#e2e8f0';
      c.strokeStyle = '#64748b';
      c.lineWidth = 1.6;
      drawRoundedRect(c, -14, -40, 28, 20, 4);
      c.fill();
      c.stroke();
      c.fillStyle = outfitCol.main;
      c.beginPath();
      c.arc(-7, -30, 3, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#38bdf8';
      c.beginPath();
      c.arc(0, -30, 3, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#22c55e';
      c.beginPath();
      c.arc(7, -30, 3, 0, Math.PI * 2);
      c.fill();
    }

    // Arms
    let leftArmAngle = -0.55;
    let rightArmAngle = 0.55;
    let armReach = 0;

    if (isPreview) {
      leftArmAngle = -0.5 + Math.sin(globalTime * 3) * 0.08;
      rightArmAngle = 0.5 - Math.sin(globalTime * 3) * 0.08;
      armReach = 6 + (bobi.hitTimer > 0 ? 8 : 0);
    } else if (state === 'ready') {
      leftArmAngle = -0.45 + Math.sin(globalTime * 3.4) * 0.04;
      rightArmAngle = 0.45 - Math.sin(globalTime * 3.4) * 0.04;
      armReach = 6;
    } else if (state === 'playing') {
      if (bobi.hitTimer > 0) {
        const k = Math.sin((bobi.hitTimer / 0.3) * Math.PI);
        leftArmAngle = -0.22 - (1 - k) * 0.2;
        rightArmAngle = 0.22 + (1 - k) * 0.2;
        armReach = 14 * k;
      } else if (bobi.whiffTimer > 0) {
        const k = Math.sin((bobi.whiffTimer / 0.26) * Math.PI);
        leftArmAngle = -0.95 * k - 0.3;
        rightArmAngle = 0.95 * k + 0.3;
        armReach = 5;
      } else if (ball.vy > 0 && ball.y > pawY - 125) {
        const prep = Math.max(0, Math.min(1, (ball.y - (pawY - 125)) / 125));
        leftArmAngle = -0.7 + prep * 0.38;
        rightArmAngle = 0.7 - prep * 0.38;
        armReach = prep * 6;
      } else {
        leftArmAngle = -0.95 + Math.sin(globalTime * 4) * 0.06;
        rightArmAngle = 0.95 - Math.sin(globalTime * 4) * 0.06;
      }
    } else if (state === 'gameover') {
      if (isNewBestRun) {
        leftArmAngle = -0.2 + Math.sin(globalTime * 10) * 0.18;
        rightArmAngle = 0.2 - Math.sin(globalTime * 10) * 0.18;
        armReach = 12;
      } else {
        leftArmAngle = -1.5;
        rightArmAngle = 1.5;
      }
    }

    function drawArm(side, angle) {
      c.save();
      c.translate(side * 26, -42 - armReach * 0.25);
      c.rotate(angle);
      c.fillStyle = limbColor;
      c.strokeStyle = limbDark;
      c.lineWidth = 2;
      c.beginPath();
      c.ellipse(0, -18 - armReach * 0.5, 9, 20 + armReach * 0.25, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      c.fillStyle = limbColor;
      c.beginPath();
      c.arc(0, -35 - armReach * 0.65, 9.5, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      c.fillStyle = fur.snout;
      c.beginPath();
      c.ellipse(0, -36 - armReach * 0.65, 4.8, 4.2, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
    drawArm(-1, leftArmAngle);
    drawArm(1, rightArmAngle);

    // Head
    c.save();
    c.translate(0, -76);
    const headTilt =
      !isPreview && state === 'playing'
        ? Math.max(-0.08, Math.min(0.08, (lookX - posX) / 380))
        : Math.sin(globalTime * 2) * 0.03;
    c.rotate(headTilt);

    // Ears
    [-1, 1].forEach((side) => {
      c.save();
      c.translate(side * 25, -22);
      c.rotate(side * earWig);
      c.fillStyle = earColor;
      c.strokeStyle = limbDark;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, 0, 12.5, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = fur.innerEar;
      c.beginPath();
      c.arc(0, 0, 6.5, 0, Math.PI * 2);
      c.fill();
      c.restore();
    });

    c.fillStyle = fur.main;
    c.strokeStyle = fur.dark;
    c.lineWidth = 2.2;
    c.beginPath();
    c.ellipse(0, 0, 32, 27, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    if (fur.panda) {
      c.fillStyle = fur.patch;
      c.beginPath();
      c.ellipse(-11.5, -2, 8.2, 6.8, -0.25, 0, Math.PI * 2);
      c.ellipse(11.5, -2, 8.2, 6.8, 0.25, 0, Math.PI * 2);
      c.fill();
    }

    if (app.custom.hat === 'headband') {
      c.save();
      c.beginPath();
      c.ellipse(0, 0, 31.5, 26.5, 0, 0, Math.PI * 2);
      c.clip();
      c.fillStyle = outfitCol.accent;
      c.fillRect(-35, -18, 70, 8.5);
      c.fillStyle = '#ffffff';
      c.fillRect(-35, -14.8, 70, 2.2);
      c.restore();
    }

    // Snout
    c.fillStyle = fur.snout;
    c.beginPath();
    c.ellipse(0, 9, 13.5, 10, 0, 0, Math.PI * 2);
    c.fill();

    // Cheeks
    if (app.custom.cheeks === 'blush') {
      c.fillStyle = '#fb7185';
      c.globalAlpha = 0.44;
      c.beginPath();
      c.ellipse(-18, 6, 5.5, 3.6, 0, 0, Math.PI * 2);
      c.ellipse(18, 6, 5.5, 3.6, 0, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
    } else if (app.custom.cheeks === 'stars') {
      c.fillStyle = '#fbbf24';
      drawSparkle(c, -18.5, 6, 5.2);
      drawSparkle(c, 18.5, 6, 5.2);
    } else if (app.custom.cheeks === 'hearts') {
      c.fillStyle = '#f43f5e';
      drawHeart(c, -18.5, 6.2, 4.2);
      drawHeart(c, 18.5, 6.2, 4.2);
    } else if (app.custom.cheeks === 'freckles') {
      c.fillStyle = fur.panda ? '#64748b' : '#78350f';
      [-21, -18, -15, 15, 18, 21].forEach((fx, i) => {
        c.beginPath();
        c.arc(fx, 6 + (i % 3 === 1 ? -1.8 : 1.2), 1.35, 0, Math.PI * 2);
        c.fill();
      });
    }

    // Nose
    c.fillStyle = '#3b1d0a';
    c.beginPath();
    c.ellipse(0, 4.5, 5.2, 3.8, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)';
    c.beginPath();
    c.ellipse(-1.6, 3.2, 1.8, 1.1, -0.3, 0, Math.PI * 2);
    c.fill();

    // Eyes
    if (bobi.mood === 'perfect') {
      c.strokeStyle = fur.panda ? '#ffffff' : '#2d1607';
      c.lineWidth = 2.6;
      c.lineCap = 'round';
      [-11.5, 11.5].forEach((ex) => {
        c.beginPath();
        c.arc(ex, -1.5, 4.5, Math.PI * 1.12, Math.PI * 1.88);
        c.stroke();
      });
    } else if (bobi.mood === 'oops' && !isPreview) {
      c.fillStyle = '#0f172a';
      c.beginPath();
      c.arc(-11.5, -2.5, 3.6, 0, Math.PI * 2);
      c.arc(11.5, -2.5, 3.6, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(-10.5, -3.7, 1.4, 0, Math.PI * 2);
      c.arc(12.5, -3.7, 1.4, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = fur.dark;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-16, -7.5);
      c.lineTo(-8, -9.5);
      c.moveTo(16, -7.5);
      c.lineTo(8, -9.5);
      c.stroke();
    } else {
      const lookDx = Math.max(-2.2, Math.min(2.2, (lookX - posX) / (70 * scale)));
      const lookDy = Math.max(-2.4, Math.min(1.6, (lookY - (footY - 76 * scale)) / (95 * scale)));
      const eyeR = bobi.mood === 'excited' ? 4.4 : 3.8;
      [-11.5, 11.5].forEach((ex) => {
        c.fillStyle = '#0f172a';
        c.beginPath();
        c.arc(ex + lookDx * 0.5, -2.5 + lookDy * 0.6, eyeR, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc(ex + lookDx * 0.5 - 1.2, -3.9 + lookDy * 0.6, 1.45, 0, Math.PI * 2);
        c.fill();
      });
    }

    // Mouth
    c.strokeStyle = '#3b1d0a';
    c.lineWidth = 2;
    c.lineCap = 'round';
    if (bobi.mood === 'perfect') {
      c.fillStyle = '#fb7185';
      c.beginPath();
      c.arc(0, 9.5, 5.2, 0, Math.PI);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (bobi.mood === 'excited' && !isPreview) {
      c.fillStyle = '#fb7185';
      c.beginPath();
      c.ellipse(0, 12.2, 3.6, 3.2, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    } else if (bobi.mood === 'oops' && !isPreview) {
      c.beginPath();
      c.arc(0, 15.2, 4.5, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
    } else {
      c.beginPath();
      c.moveTo(0, 8.2);
      c.lineTo(0, 11.2);
      c.moveTo(-5, 11.2);
      c.quadraticCurveTo(-2.5, 14.5, 0, 11.2);
      c.quadraticCurveTo(2.5, 14.5, 5, 11.2);
      c.stroke();
    }

    // Glasses
    if (app.custom.glasses === 'shades') {
      c.fillStyle = '#0f172a';
      c.strokeStyle = '#334155';
      c.lineWidth = 2;
      drawRoundedRect(c, -22, -9, 18, 12, 5);
      c.fill();
      c.stroke();
      drawRoundedRect(c, 4, -9, 18, 12, 5);
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(-4, -5);
      c.lineTo(4, -5);
      c.stroke();
    } else if (app.custom.glasses === 'stars') {
      [-11.5, 11.5].forEach((gx) => {
        c.fillStyle = 'rgba(251,191,36,0.35)';
        c.strokeStyle = '#f59e0b';
        c.lineWidth = 2;
        drawStar5(c, gx, -2.5, 10, 4.8);
        c.fill();
        c.stroke();
      });
      c.beginPath();
      c.moveTo(-4, -3);
      c.lineTo(4, -3);
      c.stroke();
    } else if (app.custom.glasses === 'round') {
      c.strokeStyle = '#78350f';
      c.fillStyle = 'rgba(186,230,253,0.24)';
      c.lineWidth = 2;
      [-11.5, 11.5].forEach((gx) => {
        c.beginPath();
        c.arc(gx, -2.5, 8.2, 0, Math.PI * 2);
        c.fill();
        c.stroke();
      });
      c.beginPath();
      c.moveTo(-3.3, -2.5);
      c.lineTo(3.3, -2.5);
      c.stroke();
    }

    // Hats
    if (app.custom.hat === 'crown') {
      c.fillStyle = '#fbbf24';
      c.strokeStyle = '#b45309';
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-15, -24);
      c.lineTo(-17, -40);
      c.lineTo(-6, -32);
      c.lineTo(0, -45);
      c.lineTo(6, -32);
      c.lineTo(17, -40);
      c.lineTo(15, -24);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#ef4444';
      c.beginPath();
      c.arc(0, -30, 2.5, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#38bdf8';
      c.beginPath();
      c.arc(-9, -29, 2, 0, Math.PI * 2);
      c.arc(9, -29, 2, 0, Math.PI * 2);
      c.fill();
    } else if (app.custom.hat === 'cap') {
      c.fillStyle = outfitCol.main;
      c.strokeStyle = outfitCol.dark;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, -16, 26, Math.PI, 0);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = outfitCol.dark;
      c.beginPath();
      c.ellipse(13, -15, 22, 6, -0.06, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(0, -42, 3.2, 0, Math.PI * 2);
      c.fill();
    } else if (app.custom.hat === 'bow') {
      c.save();
      c.translate(20, -24);
      c.rotate(0.28);
      c.fillStyle = '#f472b6';
      c.strokeStyle = '#be185d';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(-14, -9);
      c.lineTo(-14, 9);
      c.closePath();
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(14, -9);
      c.lineTo(14, 9);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#fbcfe8';
      c.beginPath();
      c.arc(0, 0, 4.5, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    } else if (app.custom.hat === 'flower') {
      [-16, -8, 0, 8, 16].forEach((fx, i) => {
        const fy = -24 + Math.abs(fx) * 0.22;
        c.fillStyle = '#22c55e';
        c.beginPath();
        c.ellipse(fx + 3, fy + 2, 5, 2.5, 0.3, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = i % 2 === 0 ? '#f472b6' : '#fef08a';
        for (let p = 0; p < 5; p++) {
          const a = (Math.PI * 2 * p) / 5;
          c.beginPath();
          c.arc(fx + Math.cos(a) * 3.5, fy + Math.sin(a) * 3.5, 2.6, 0, Math.PI * 2);
          c.fill();
        }
        c.fillStyle = '#fb923c';
        c.beginPath();
        c.arc(fx, fy, 2.2, 0, Math.PI * 2);
        c.fill();
      });
    }

    c.restore();
    c.restore();
  }

  function drawTrail(c, points, rBase) {
    for (let i = 0; i < points.length; i++) {
      const t = points[i];
      const frac = (i + 1) / (points.length + 1);
      c.save();
      if (app.custom.ballTrail === 'rainbow') {
        c.fillStyle = `hsla(${(i * 42 + globalTime * 180) % 360}, 92%, 65%, ${frac * 0.44})`;
        c.beginPath();
        c.arc(t.x, t.y, rBase * (0.4 + frac * 0.42), 0, Math.PI * 2);
        c.fill();
      } else if (app.custom.ballTrail === 'stardust') {
        c.fillStyle = `rgba(253, 224, 71, ${frac * 0.78})`;
        drawSparkle(c, t.x, t.y, 4 + frac * 6);
      } else if (app.custom.ballTrail === 'hearts') {
        c.fillStyle = `rgba(244, 114, 182, ${frac * 0.7})`;
        drawHeart(c, t.x, t.y, 3 + frac * 4.8);
      } else {
        c.fillStyle = `rgba(255, 255, 255, ${frac * 0.28})`;
        c.beginPath();
        c.arc(t.x, t.y, rBase * (0.45 + frac * 0.4), 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    }
  }

  function drawBall(c, x, y, r, angle, squash) {
    c.save();
    c.translate(x, y);
    c.scale(1 + squash * 0.24, 1 - squash * 0.2);
    c.rotate(angle);

    if (app.custom.ballStyle === 'galaxy') {
      c.strokeStyle = 'rgba(253,224,71,0.55)';
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(0, 0, r * 1.38, r * 0.34, -0.35, Math.PI, Math.PI * 2);
      c.stroke();
    }

    c.beginPath();
    c.arc(0, 0, r, 0, Math.PI * 2);
    if (app.custom.ballStyle === 'gold') {
      const g = c.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      g.addColorStop(0, '#fef9c3');
      g.addColorStop(0.55, '#fbbf24');
      g.addColorStop(1, '#b45309');
      c.fillStyle = g;
    } else if (app.custom.ballStyle === 'watermelon') {
      c.fillStyle = '#4ade80';
    } else if (app.custom.ballStyle === 'galaxy') {
      const g = c.createRadialGradient(-r * 0.25, -r * 0.25, 2, 0, 0, r);
      g.addColorStop(0, '#6366f1');
      g.addColorStop(0.6, '#312e81');
      g.addColorStop(1, '#0f172a');
      c.fillStyle = g;
    } else if (app.custom.ballStyle === 'paw') {
      c.fillStyle = '#fff1f2';
    } else {
      c.fillStyle = '#fffdf9';
    }
    c.fill();

    c.save();
    c.clip();

    if (app.custom.ballStyle === 'beach') {
      c.fillStyle = '#fbbf24';
      c.beginPath();
      c.moveTo(-r, -r * 0.25);
      c.quadraticCurveTo(0, -r * 0.9, r, -r * 0.1);
      c.lineTo(r, -r);
      c.lineTo(-r, -r);
      c.closePath();
      c.fill();
      c.fillStyle = '#38bdf8';
      c.beginPath();
      c.moveTo(-r, r * 0.28);
      c.quadraticCurveTo(-r * 0.15, r * 0.1, r * 0.3, r);
      c.lineTo(-r, r);
      c.closePath();
      c.fill();
      c.fillStyle = '#fb7185';
      c.beginPath();
      c.moveTo(r * 0.1, r * 0.1);
      c.quadraticCurveTo(r * 0.55, -r * 0.1, r, r * 0.45);
      c.lineTo(r, r);
      c.lineTo(r * 0.25, r);
      c.closePath();
      c.fill();
      c.strokeStyle = 'rgba(120,53,15,0.3)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-r, -r * 0.2);
      c.quadraticCurveTo(0, -r * 0.65, r, -r * 0.08);
      c.stroke();
    } else if (app.custom.ballStyle === 'rainbow') {
      const cols = ['#fb7185', '#fb923c', '#fde047', '#4ade80', '#38bdf8', '#c084fc'];
      for (let i = 0; i < 6; i++) {
        c.fillStyle = cols[i];
        c.beginPath();
        c.moveTo(0, 0);
        c.arc(0, 0, r + 1, (Math.PI * 2 * i) / 6, (Math.PI * 2 * (i + 1)) / 6);
        c.closePath();
        c.fill();
      }
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(0, 0, r * 0.24, 0, Math.PI * 2);
      c.fill();
    } else if (app.custom.ballStyle === 'watermelon') {
      c.strokeStyle = '#15803d';
      c.lineWidth = 4;
      [-r * 0.52, 0, r * 0.52].forEach((ox) => {
        c.beginPath();
        c.moveTo(ox, -r);
        c.bezierCurveTo(ox - 5, -r * 0.3, ox + 5, r * 0.3, ox, r);
        c.stroke();
      });
    } else if (app.custom.ballStyle === 'galaxy') {
      c.strokeStyle = 'rgba(192,132,252,0.5)';
      c.lineWidth = 6;
      c.beginPath();
      c.arc(-4, 6, r * 0.72, -1.2, 1.3);
      c.stroke();
      c.fillStyle = '#fef08a';
      drawSparkle(c, -r * 0.35, -r * 0.2, 3.8);
      drawSparkle(c, r * 0.32, r * 0.28, 3.2);
      drawSparkle(c, r * 0.15, -r * 0.45, 2.5);
    } else if (app.custom.ballStyle === 'gold') {
      c.fillStyle = '#ffffff';
      drawStar5(c, 0, 0, r * 0.45, r * 0.2);
      c.fill();
    } else if (app.custom.ballStyle === 'paw') {
      c.fillStyle = '#f472b6';
      c.beginPath();
      c.ellipse(0, 3, r * 0.3, r * 0.24, 0, 0, Math.PI * 2);
      c.fill();
      [[-6, -5], [-2, -8], [2, -8], [6, -5]].forEach(([px, py]) => {
        c.beginPath();
        c.arc(px * (r / 20), py * (r / 20), r * 0.13, 0, Math.PI * 2);
        c.fill();
      });
    }

    c.fillStyle = 'rgba(255,255,255,0.48)';
    c.beginPath();
    c.ellipse(-r * 0.32, -r * 0.34, r * 0.27, r * 0.15, -0.5, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.strokeStyle = app.custom.ballStyle === 'galaxy' ? 'rgba(165,180,252,0.55)' : 'rgba(120,53,15,0.38)';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(0, 0, r, 0, Math.PI * 2);
    c.stroke();

    if (app.custom.ballStyle === 'galaxy') {
      c.strokeStyle = 'rgba(253,224,71,0.85)';
      c.lineWidth = 2.6;
      c.beginPath();
      c.ellipse(0, 0, r * 1.38, r * 0.34, -0.35, 0, Math.PI);
      c.stroke();
    }
    c.restore();
  }

  function drawParticleList(c, arr) {
    arr.forEach((p) => {
      const alpha = 1 - p.life / p.maxLife;
      c.save();
      c.globalAlpha = Math.max(0, alpha);
      c.translate(p.x, p.y);
      c.rotate(p.rot);
      if (p.shape === 'bubble') {
        c.strokeStyle = '#ffffff';
        c.fillStyle = p.color;
        c.lineWidth = 1.2;
        c.globalAlpha = Math.max(0, alpha * 0.6);
        c.beginPath();
        c.arc(0, 0, p.size, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc(-p.size * 0.3, -p.size * 0.3, p.size * 0.22, 0, Math.PI * 2);
        c.fill();
      } else if (p.shape === 'rect') {
        c.fillStyle = p.color;
        c.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      } else if (p.shape === 'heart') {
        c.fillStyle = p.color;
        drawHeart(c, 0, 0, p.size * 0.65);
      } else {
        c.fillStyle = p.color;
        drawSparkle(c, 0, 0, p.size);
      }
      c.restore();
    });
  }

  function drawSpeechBubble(c, pal) {
    if (!speech.text || state === 'gameover') return;
    const t = speech.pop;
    const popScale = t < 1 ? 0.85 + 0.22 * Math.sin(t * Math.PI) + 0.15 * t : 1;

    c.save();
    const isShort = h < 340;
    const fontSize = isShort ? 12 : w < 420 ? 13 : 14;
    c.font = `700 ${fontSize}px ui-rounded, system-ui, -apple-system, sans-serif`;
    const padX = isShort ? 10 : 14;
    const padY = isShort ? 6 : 9;
    const lineH = fontSize + 5;

    const isWide = w >= 520 || isShort;
    let maxW = isWide ? Math.min(250, w - (cx + 88 * sceneScale)) : Math.min(340, w - 24);
    maxW = Math.max(120, maxW);
    const words = speech.text.split(' ');
    const lines = [];
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (c.measureText(test).width > maxW - padX * 2 && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    const longest = lines.reduce((m, l) => Math.max(m, c.measureText(l).width), 0);
    const bw = Math.min(maxW, Math.max(104, longest + padX * 2));
    const bh = lines.length * lineH + padY * 2;
    const bx = isWide ? Math.min(w - bw - 10, cx + 68 * sceneScale) : (w - bw) / 2;
    const by = isWide ? Math.max(10, Math.min(h - bh - 12, pawY - 40 * sceneScale - bh / 2)) : 10;

    c.translate(isWide ? bx : cx, by + bh / 2);
    c.scale(popScale, popScale);
    c.translate(-(isWide ? bx : cx), -(by + bh / 2));

    c.fillStyle = pal.bubbleShadow;
    drawRoundedRect(c, bx, by + 3, bw, bh, 16);
    c.fill();
    c.fillStyle = pal.bubbleBg;
    c.strokeStyle = pal.bubbleBorder;
    c.lineWidth = 2.2;
    drawRoundedRect(c, bx, by, bw, bh, 16);
    c.fill();
    c.stroke();

    c.fillStyle = pal.bubbleBg;
    c.strokeStyle = pal.bubbleBorder;
    if (isWide) {
      const ty = by + bh * 0.62;
      c.beginPath();
      c.moveTo(bx + 1, ty - 7);
      c.lineTo(bx - 13, ty + 4);
      c.lineTo(bx + 1, ty + 8);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(bx, ty - 7);
      c.lineTo(bx - 13, ty + 4);
      c.lineTo(bx, ty + 8);
      c.stroke();
    } else {
      c.beginPath();
      c.moveTo(cx - 7, by + bh - 1);
      c.lineTo(cx, by + bh + 9);
      c.lineTo(cx + 7, by + bh - 1);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(cx - 7, by + bh);
      c.lineTo(cx, by + bh + 9);
      c.lineTo(cx + 7, by + bh);
      c.stroke();
    }

    c.fillStyle = pal.bubbleText;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    lines.forEach((ln, idx) => {
      c.fillText(ln, bx + bw / 2, by + padY + lineH * idx + lineH / 2);
    });
    c.restore();
  }

  function updateParticles(arr, dt) {
    for (let i = arr.length - 1; i >= 0; i--) {
      const p = arr[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        arr.splice(i, 1);
        continue;
      }
      const grav = p.shape === 'bubble' ? -35 : p.shape === 'rect' ? 270 : 175;
      p.vy += grav * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.rotV * dt;
    }
  }

  function update(dt) {
    globalTime += dt;

    clouds.forEach((cl) => {
      cl.x += (cl.v / Math.max(w, 320)) * dt;
      if (cl.x > 1.18) cl.x = -0.18;
    });

    ambientFlakes.forEach((f) => {
      f.y += (f.v / h) * dt;
      f.x += (f.drift / w) * dt;
      if (f.y > 1.05) { f.y = -0.04; f.x = (f.x + 0.37) % 1; }
      if (f.x > 1.05) f.x = -0.04;
      if (f.x < -0.05) f.x = 1.04;
    });

    if (speech.pop < 1) speech.pop = Math.min(1, speech.pop + dt * 6.5);

    bobi.hitTimer = Math.max(0, bobi.hitTimer - dt);
    bobi.whiffTimer = Math.max(0, bobi.whiffTimer - dt);
    bobi.earWiggle = Math.max(0, bobi.earWiggle - dt * 1.4);
    bobi.squash = Math.max(0, bobi.squash - dt * 1.9);
    if (bobi.moodTimer > 0 && (state === 'playing' || studioOpen)) {
      bobi.moodTimer -= dt;
      if (bobi.moodTimer <= 0) bobi.mood = 'happy';
    }
    bobi.bounceY = bobi.hitTimer > 0 ? -Math.sin((bobi.hitTimer / 0.3) * Math.PI) * 14 : 0;

    updateParticles(particles, dt);
    updateParticles(previewParticles, dt);

    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      p.life += dt;
      if (p.life >= p.maxLife) { popups.splice(i, 1); continue; }
      p.y += p.vy * dt;
      p.vy *= 0.96;
    }

    if (studioOpen) {
      previewTrailTimer = Math.max(0, previewTrailTimer - dt);
      ball.angle += dt * 1.4;
      return;
    }

    if (tabPaused) {
      return;
    }

    if (state === 'playing') {
      const sp = getSpeedCfg();
      const goodWin = Math.max(46, sp.goodDist * sceneScale);
      const inSweetZone = ball.vy > 0 && Math.abs(ball.y - pawY) <= goodWin;
      if (inSweetZone && bobi.mood !== 'perfect') bobi.mood = 'excited';
      else if (!inSweetZone && bobi.mood === 'excited') bobi.mood = 'happy';

      const g = currentGravity() * Math.max(0.75, Math.min(1.05, sceneScale + 0.1));
      ball.vy += g * dt;
      ball.y += ball.vy * dt;
      ball.angle += ball.spin * dt;
      ball.squash = Math.max(0, ball.squash - dt * 2.2);

      const heightFactor = Math.max(0, Math.min(1, (pawY - ball.y) / (160 * sceneScale)));
      ball.x = cx + Math.sin(globalTime * 2.6 + ball.swayPhase) * ball.swayAmp * heightFactor;

      ball.trail.push({ x: ball.x, y: ball.y });
      if (ball.trail.length > 9) ball.trail.shift();

      if (ball.y + ballRadius >= groundY && ball.vy > 0) {
        triggerGameOver();
      }
    } else if (state === 'ready') {
      ball.x = cx + Math.sin(globalTime * 2.1) * 1.5;
      ball.y = idleBallY() + Math.sin(globalTime * 3.4) * 3.5 * sceneScale;
      ball.angle += dt * 0.7;
      ball.trail.length = 0;
    } else if (state === 'gameover') {
      ball.vy += 580 * dt;
      ball.y += ball.vy * dt;
      ball.squash = Math.max(0, ball.squash - dt * 2.2);
      if (ball.y + ballRadius >= groundY) {
        ball.y = groundY - ballRadius;
        if (Math.abs(ball.vy) > 45) {
          ball.vy = -ball.vy * 0.42;
          ball.squash = 0.22;
        } else {
          ball.vy = 0;
        }
      }
      ball.trail.length = 0;
    }
  }

  function drawMain() {
    const pal = getPalette();
    drawBackground(ctx, pal, w, h, groundY, false);

    // Timing Ring
    if (state !== 'gameover') {
      const sp = getSpeedCfg();
      const perfWin = Math.max(18, sp.perfectDist * sceneScale);
      const goodWin = Math.max(46, sp.goodDist * sceneScale);
      if (state === 'ready') {
        const pulse = 0.5 + 0.5 * Math.sin(globalTime * 4.2);
        ctx.save();
        ctx.strokeStyle = pal.ringIdle;
        ctx.globalAlpha = 0.4 + pulse * 0.35;
        ctx.lineWidth = 2.6;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.arc(cx, idleBallY(), ballRadius + 8 * sceneScale + pulse * 5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (ball.vy > 0) {
        const dy = ball.y - pawY;
        const dist = Math.abs(dy);
        const inPerfect = dist <= perfWin;
        const inGood = dist <= goodWin;
        ctx.save();
        const baseR = ballRadius + 6 * sceneScale;
        ctx.fillStyle = inPerfect
          ? 'rgba(16, 185, 129, 0.24)'
          : inGood
          ? 'rgba(245, 158, 11, 0.16)'
          : 'rgba(56, 189, 248, 0.08)';
        ctx.beginPath();
        ctx.arc(cx, pawY, baseR + (inPerfect ? 4 : 0), 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = inPerfect ? pal.ringPerfect : inGood ? pal.ringGood : pal.ringIdle;
        ctx.lineWidth = inPerfect ? 3.8 : 2.2;
        ctx.beginPath();
        ctx.arc(cx, pawY, baseR, 0, Math.PI * 2);
        ctx.stroke();

        if (dy < 30 && dy > -200 * sceneScale) {
          const t = Math.max(0, Math.min(1, -dy / (180 * sceneScale)));
          ctx.lineWidth = inPerfect ? 3.2 : 2.4;
          ctx.globalAlpha = inPerfect ? 0.96 : 0.25 + (1 - t) * 0.65;
          ctx.beginPath();
          ctx.arc(cx, pawY, baseR + t * 50 * sceneScale, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    drawBobi(ctx, pal, cx, groundY + 3, sceneScale, ball.x, ball.y, false);

    // Ball ground shadow
    const height = Math.max(0, groundY - (ball.y + ballRadius));
    const sScale = Math.max(0.32, 1 - height / 320);
    ctx.save();
    ctx.fillStyle = pal.shadowColor;
    ctx.globalAlpha = 0.26 + sScale * 0.34;
    ctx.beginPath();
    ctx.ellipse(ball.x, groundY + 5, ballRadius * sScale, 6 * sScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawTrail(ctx, ball.trail, ballRadius);
    drawBall(ctx, ball.x, ball.y, ballRadius, ball.angle, ball.squash);
    drawParticleList(ctx, particles);

    // Popups
    popups.forEach((p) => {
      const t = p.life / p.maxLife;
      const alpha = t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3;
      const scale = t < 0.15 ? 0.7 + (t / 0.15) * 0.35 : 1;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.translate(p.x, p.y);
      ctx.scale(scale, scale);
      ctx.font = '800 17px ui-rounded, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(255,255,255,0.94)';
      ctx.strokeText(p.text, 0, 0);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, 0, 0);
      ctx.restore();
    });

    drawSpeechBubble(ctx, pal);

    // Live speed multiplier badge while playing
    if (state === 'playing') {
      const mult = currentSpeedMultiplier();
      if (mult >= 1.12) {
        const badgeText = `⚡ Hız ${mult.toFixed(1)}x`;
        const badgeColor = mult >= 1.48 ? '#ef4444' : mult >= 1.28 ? '#f59e0b' : '#0ea5e9';
        ctx.save();
        ctx.font = '800 12px ui-rounded, system-ui, sans-serif';
        const tw = ctx.measureText(badgeText).width;
        const bw = tw + 18;
        const bh = 26;
        const bx = 10;
        const by = 10;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        drawRoundedRect(ctx, bx, by, bw, bh, 13);
        ctx.fill();
        ctx.strokeStyle = badgeColor;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = badgeColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, bx + bw / 2, by + bh / 2);
        ctx.restore();
      }
    }

    if (state === 'ready') {
      const pulse = 0.5 + 0.5 * Math.sin(globalTime * 4);
      const isTight = w < 380 || h < 280;
      const text = isTight ? 'Başlamak için dokun! 🏐' : 'Başlamak için ekrana dokun / Boşluk 🏐';
      ctx.save();
      ctx.font = `700 ${isTight ? 12 : 14}px ui-rounded, system-ui, sans-serif`;
      const tw = ctx.measureText(text).width;
      const rw = Math.min(w - 16, tw + 24);
      const rh = isTight ? 26 : 32;
      const rx = cx - rw / 2;
      const ry = h - rh - 6;
      ctx.globalAlpha = 0.88 + pulse * 0.12;
      ctx.fillStyle = pal.hintBg;
      drawRoundedRect(ctx, rx, ry, rw, rh, rh / 2);
      ctx.fill();
      ctx.fillStyle = pal.hintText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, cx, ry + rh / 2);
      ctx.restore();
    }
  }

  function drawPreview() {
    if (!studioOpen) return;
    const pal = getPalette();
    const pgY = Math.round(ph - Math.max(12, 26 * pScale));
    const bobiX = pw * 0.36;
    const bx = pw * 0.74;
    const by = pgY - Math.round(62 * pScale) + Math.sin(globalTime * 3.4) * (6 * pScale);
    const br = Math.max(10, Math.round(20 * pScale));
    drawBackground(pCtx, pal, pw, ph, pgY, true);
    drawBobi(pCtx, pal, bobiX, pgY + 2, pScale, bx, by, true);

    if (previewTrailTimer > 0 || app.custom.ballTrail !== 'classic') {
      const arcPts = [];
      for (let i = 0; i < 6; i++) {
        const t = (6 - i) * 0.14;
        arcPts.push({
          x: bx - t * (24 * pScale),
          y: by + Math.sin(globalTime * 3.4 - t * 3.2) * (9 * pScale)
        });
      }
      drawTrail(pCtx, arcPts, br);
    }
    drawBall(pCtx, bx, by, br, ball.angle, 0);
    drawParticleList(pCtx, previewParticles);
  }

  let lastTime = performance.now();
  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    update(dt);
    drawMain();
    drawPreview();
    requestAnimationFrame(frame);
  }

  // Init
  syncDailyVisit();
  sanitizeCustomSelections();
  soundBtn.setAttribute('aria-pressed', String(soundEnabled));
  soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
  updateMainLayout();
  updateHud();
  renderSideViews();
  say(returningWelcome ? pickLine('welcomeBack', { streak: app.stats.dailyStreak }) : pickLine('ready'));

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      updateMainLayout();
      if (studioOpen) updatePreviewLayout();
    });
    ro.observe(stageContainer);
  }
  window.addEventListener('resize', () => {
    if (!isSheetMode() && sideColumn.classList.contains('sheet-open')) {
      sideColumn.classList.remove('sheet-open');
    }
    updateMainLayout();
    if (studioOpen) updatePreviewLayout();
  });

  drawMain();
  requestAnimationFrame(frame);
})();
