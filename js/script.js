/**
 * Interactive Christian Engagement & Marriage Invitation — Modular Vanilla JS
 * Deep Oxblood Burgundy · Warm Creamy Beige · Antique Metallic Gold
 * Zero external dependencies · GitHub Pages compatible · Accessible
 *
 * HOW TO PERSONALIZE:
 * Update the values inside WEDDING_CONFIG below to adjust any details for the
 * Engagement (Jan 13) or Marriage / Holy Matrimony (Jan 17). All sections, wax
 * seal monogram, editorial date watermark, two-stage live countdown, Google
 * Maps directions, Google Calendar invites, and share links update automatically.
 */

'use strict';

/* ==========================================================================
   1. CENTRALIZED ENGAGEMENT & MARRIAGE CONFIGURATION
   ========================================================================== */

const WEDDING_CONFIG = {
  couple: {
    brideName: 'Athina P.V.',
    brideShort: 'Athina',
    brideParents: 'Puthussery (H), Mookkanoor · Near Koottala Temple',
    brideAddress: 'Puthussery (H), Mookkanoor, Near Koottala Temple',
    brideFamily: 'Puthussery Family',
    brideFamilyNote: 'Puthussery (H), Mookkanoor · Near Koottala Temple',

    groomName: 'Paul Mathew',
    groomShort: 'Paul',
    groomParents: 'Son of Mathew Kurian & Dhanya Mathew',
    groomFamily: 'Mathew Kurian & Dhanya Mathew',
    groomFamilyNote: 'And Family',

    monogram: 'A & P',
    waxLeft: 'A',
    waxRight: 'P'
  },

  events: {
    engagement: {
      title: 'Engagement',
      subtitle: 'Betrothal Ceremony',
      dateDisplay: 'Wednesday, 13 January 2027',
      shortDate: '13 January 2027',
      compactDate: 'Wed, 13 Jan 2027',
      dayLabel: 'Wednesday',
      // Add exact Engagement time when confirmed, e.g. '10:30 AM – 1:30 PM'
      timeDisplay: '',
      venueName: 'St. Mary’s Forane Church',
      venueFull: 'St. Mary’s Forane Church, Mookkanoor',
      venueAddress: 'Mookkanoor',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=St.+Mary%27s+Forane+Church+Mookkanoor',
      // ISO-8601 date-time for live countdown & Google Calendar
      dateISO: '2027-01-13T10:30:00+05:30',
      endISO: '2027-01-13T14:00:00+05:30'
    },

    marriage: {
      title: 'Marriage',
      subtitle: 'Holy Matrimony',
      dateDisplay: 'Sunday, 17 January 2027',
      shortDate: '17 January 2027',
      compactDate: 'Sun, 17 Jan 2027',
      dayLabel: 'Sunday',
      // Add exact Marriage time & church/venue once confirmed
      timeDisplay: '',
      venueFull: '',
      // ISO-8601 date-time for automatic Stage-2 countdown & Google Calendar
      dateISO: '2027-01-17T10:30:00+05:30',
      endISO: '2027-01-17T14:00:00+05:30'
    },

    // Stacked editorial ghost watermark numerals along the right edge (DD / MM / YY)
    watermarkLines: ['13', '01', '27']
  },

  venue: {
    name: 'St. Mary’s Forane Church',
    displayFull: 'St. Mary’s Forane Church, Mookkanoor',
    address: 'Mookkanoor',
    dateBadge: 'Wednesday, 13 January 2027 · Engagement',
    note: 'Join us in prayer and joy at St. Mary’s Forane Church, Mookkanoor for the Engagement ceremony, and continue celebrating with us at our Marriage on Sunday, 17 January 2027.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=St.+Mary%27s+Forane+Church+Mookkanoor'
  },

  messages: {
    invitation:
      'With grateful hearts to Almighty God and the blessings of our families, we joyfully invite you to join us as we celebrate our Engagement on January 13 and unite in Holy Matrimony on January 17. Your gracious presence and heartfelt prayers will make both of these blessed occasions truly unforgettable.',
    closing:
      'Your presence, warm wishes, and sincere prayers mean the world to us. We look forward to welcoming you to our Engagement and Marriage celebrations by the grace of God.'
  },

  audio: {
    defaultVolume: 0.65
  }
};

/* ==========================================================================
   2. UTILITIES: ACCESSIBLE TOASTS, CLIPBOARD FALLBACK & REDUCED MOTION
   ========================================================================== */

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ToastManager = (() => {
  let activeTimer = null;

  function show(message, durationMs = 3400) {
    const region = document.getElementById('toastRegion');
    if (!region) return;

    region.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    region.appendChild(el);

    if (activeTimer) window.clearTimeout(activeTimer);
    activeTimer = window.setTimeout(() => {
      if (el.parentNode === region) {
        region.removeChild(el);
      }
    }, durationMs);
  }

  function clear() {
    if (activeTimer) {
      window.clearTimeout(activeTimer);
      activeTimer = null;
    }
    const region = document.getElementById('toastRegion');
    if (region) region.innerHTML = '';
  }

  return { show, clear };
})();

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_err) {
      // Fall through to legacy textarea copy
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (_err) {
    return false;
  }
}

function isConfiguredUrl(url) {
  return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
}

function getCanonicalUrl() {
  return window.location.href.split('#')[0];
}

/* ==========================================================================
   3. POPULATE CONFIGURED CONTENT INTO DOM
   ========================================================================== */

function resolveWatermarkLines() {
  const engagementMs = Date.parse(WEDDING_CONFIG.events.engagement.dateISO || '');
  const iso =
    !Number.isNaN(engagementMs) && Date.now() >= engagementMs && WEDDING_CONFIG.events.marriage.dateISO
      ? WEDDING_CONFIG.events.marriage.dateISO
      : WEDDING_CONFIG.events.engagement.dateISO;

  if (iso) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
    if (match) {
      return [match[3], match[2], match[1].slice(2)];
    }
  }
  return WEDDING_CONFIG.events.watermarkLines;
}

function populateInvitationContent() {
  const [wm1, wm2, wm3] = resolveWatermarkLines();
  const eng = WEDDING_CONFIG.events.engagement;
  const mar = WEDDING_CONFIG.events.marriage;

  const engParts = [eng.dayLabel, eng.timeDisplay, eng.venueFull].filter(Boolean);
  const engDetailParts = [eng.timeDisplay, eng.venueFull].filter(Boolean);

  const marParts = [mar.dayLabel, mar.timeDisplay, mar.venueFull || mar.subtitle].filter(Boolean);
  const marDetailParts = [mar.timeDisplay, mar.venueFull || `${mar.subtitle} · Solemnization of Marriage`].filter(Boolean);

  const fieldMap = {
    monogram: WEDDING_CONFIG.couple.monogram,
    waxLeft: WEDDING_CONFIG.couple.waxLeft,
    waxRight: WEDDING_CONFIG.couple.waxRight,
    brideName: WEDDING_CONFIG.couple.brideName,
    brideShort: WEDDING_CONFIG.couple.brideShort,
    brideParents: WEDDING_CONFIG.couple.brideParents,
    brideAddress: WEDDING_CONFIG.couple.brideAddress,
    brideFamily: WEDDING_CONFIG.couple.brideFamily,
    brideFamilyNote: WEDDING_CONFIG.couple.brideFamilyNote,
    groomName: WEDDING_CONFIG.couple.groomName,
    groomShort: WEDDING_CONFIG.couple.groomShort,
    groomParents: WEDDING_CONFIG.couple.groomParents,
    groomFamily: WEDDING_CONFIG.couple.groomFamily,
    groomFamilyNote: WEDDING_CONFIG.couple.groomFamilyNote,

    engagementTitle: eng.title,
    engagementDateShort: eng.shortDate,
    engagementDateDisplay: eng.dateDisplay,
    engagementCompactDate: eng.compactDate,
    engagementMeta: engParts.join(' · '),
    engagementDetailSub: engDetailParts.join(' · '),

    marriageTitle: mar.title,
    marriageDateShort: mar.shortDate,
    marriageDateDisplay: mar.dateDisplay,
    marriageCompactDate: mar.compactDate,
    marriageMeta: marParts.join(' · '),
    marriageDetailSub: marDetailParts.join(' · '),

    footerDates: `${eng.title} · 13 Jan 2027  |  ${mar.title} · 17 Jan 2027`,

    watermarkLine1: wm1,
    watermarkLine2: wm2,
    watermarkLine3: wm3,

    venueName: WEDDING_CONFIG.venue.name,
    venueDisplayFull: WEDDING_CONFIG.venue.displayFull,
    venueAddress: WEDDING_CONFIG.venue.address,
    venueDateBadge: WEDDING_CONFIG.venue.dateBadge,
    venueNote: WEDDING_CONFIG.venue.note,
    invitationMessage: WEDDING_CONFIG.messages.invitation,
    closingMessage: WEDDING_CONFIG.messages.closing
  };

  document.querySelectorAll('[data-field]').forEach((el) => {
    const key = el.getAttribute('data-field');
    if (key && Object.prototype.hasOwnProperty.call(fieldMap, key)) {
      el.textContent = fieldMap[key];
    }
  });

  // Update page title only when real (non-placeholder) names are configured
  const hasRealNames =
    !WEDDING_CONFIG.couple.brideName.startsWith('[') &&
    !WEDDING_CONFIG.couple.groomName.startsWith('[');
  if (hasRealNames) {
    document.title = `${WEDDING_CONFIG.couple.brideName} & ${WEDDING_CONFIG.couple.groomName} | Engagement & Marriage Invitation`;
  }
}

/* ==========================================================================
   4. BACKGROUND MUSIC CONTROLLER (AUTO-PLAY BY DEFAULT + PAUSE/RESUME)
   ========================================================================== */

const AudioController = (() => {
  const audioEl = document.getElementById('bgAudio');
  const playBtn = document.getElementById('musicPlayBtn');
  const playLabel = document.getElementById('musicPlayLabel');

  let isPlaying = false;
  let userPaused = false;
  let pausedByVisibility = false;
  let usingFallbackSynth = false;
  let unlockListenersAttached = false;

  // Lightweight Web Audio gentle ambient fallback if audio file cannot decode
  let audioCtx = null;
  let masterGain = null;
  let synthInterval = null;
  let synthStep = 0;

  const AMBIENT_NOTES = [293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 349.23, 329.63];

  function updateUI() {
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', String(isPlaying));
      playBtn.setAttribute(
        'aria-label',
        isPlaying ? 'Pause background music' : 'Play background music'
      );
    }
    if (playLabel) {
      playLabel.textContent = isPlaying ? 'Pause' : 'Play';
    }
  }

  function startFallbackSynth() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.14;
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const playPluck = () => {
      if (!audioCtx || !masterGain || !isPlaying) return;
      const now = audioCtx.currentTime;
      const freq = AMBIENT_NOTES[synthStep % AMBIENT_NOTES.length];
      synthStep += 1;

      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.32, now + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      osc.connect(noteGain);
      noteGain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 2.5);
    };

    usingFallbackSynth = true;
    isPlaying = true;
    playPluck();
    if (synthInterval) window.clearInterval(synthInterval);
    synthInterval = window.setInterval(playPluck, 1850);
    updateUI();
    return true;
  }

  function stopFallbackSynth() {
    if (synthInterval) {
      window.clearInterval(synthInterval);
      synthInterval = null;
    }
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend();
    }
  }

  function removeUnlockListeners() {
    if (!unlockListenersAttached) return;
    unlockListenersAttached = false;
    window.removeEventListener('pointerdown', handleFirstInteraction, true);
    window.removeEventListener('touchstart', handleFirstInteraction, true);
    window.removeEventListener('click', handleFirstInteraction, true);
    window.removeEventListener('keydown', handleFirstInteraction, true);
  }

  function handleFirstInteraction(event) {
    if (userPaused || isPlaying) {
      removeUnlockListeners();
      return;
    }
    // If the user explicitly clicked the Pause/Play button, let togglePlay handle it
    if (playBtn && event && event.target && playBtn.contains(event.target)) {
      removeUnlockListeners();
      return;
    }
    play({ fromGesture: true });
  }

  function attachUnlockListeners() {
    if (unlockListenersAttached) return;
    unlockListenersAttached = true;
    window.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('click', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });
  }

  async function play(options = {}) {
    const { fromGesture = true, force = false } = options;
    if (isPlaying) return true;
    if (userPaused && !force) return false;

    if (force) {
      userPaused = false;
    }

    if (audioEl && !usingFallbackSynth) {
      audioEl.volume = WEDDING_CONFIG.audio.defaultVolume;
      audioEl.muted = false;
      try {
        const playPromise = audioEl.play();
        if (playPromise !== undefined) {
          await playPromise;
        }
        isPlaying = true;
        removeUnlockListeners();
        updateUI();
        return true;
      } catch (err) {
        // Browser blocked autoplay prior to user interaction — keep real MP3 queued for first tap
        if (err && (err.name === 'NotAllowedError' || err.name === 'AbortError')) {
          attachUnlockListeners();
          updateUI();
          return false;
        }
        // Only fall back to synth if the audio file/codec itself failed after a real gesture
        if (!fromGesture) {
          attachUnlockListeners();
          return false;
        }
      }
    }

    if (fromGesture) {
      const ok = startFallbackSynth();
      if (ok) removeUnlockListeners();
      return ok;
    }

    attachUnlockListeners();
    return false;
  }

  function pause(options = {}) {
    const { byUser = true } = options;
    if (byUser) {
      userPaused = true;
      pausedByVisibility = false;
      removeUnlockListeners();
    }

    if (!isPlaying) {
      updateUI();
      return;
    }

    isPlaying = false;

    if (audioEl && !audioEl.paused) {
      audioEl.pause();
    }
    stopFallbackSynth();
    updateUI();
  }

  function togglePlay() {
    if (isPlaying) {
      pause({ byUser: true });
    } else {
      play({ fromGesture: true, force: true });
    }
  }

  function init() {
    if (audioEl) {
      audioEl.volume = WEDDING_CONFIG.audio.defaultVolume;
      audioEl.addEventListener('play', () => {
        isPlaying = true;
        removeUnlockListeners();
        updateUI();
      });
      audioEl.addEventListener('pause', () => {
        if (!usingFallbackSynth) {
          isPlaying = false;
          updateUI();
        }
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', togglePlay);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && isPlaying) {
        pausedByVisibility = true;
        pause({ byUser: false });
      } else if (!document.hidden && pausedByVisibility && !userPaused) {
        pausedByVisibility = false;
        play({ fromGesture: false });
      }
    });

    window.addEventListener('pagehide', () => {
      if (isPlaying) pause({ byUser: false });
    });

    updateUI();

    // Attempt autoplay immediately on load; if browser restricts before first tap,
    // music automatically starts the instant the guest taps the wax seal or page.
    play({ fromGesture: false });
  }

  return { init, play, pause };
})();

/* ==========================================================================
   5. STAGE 1 -> STAGE 2 -> STAGE 3: POCKETFOLD & VELLUM UNFOLDING SEQUENCE
   ========================================================================== */

const EnvelopeExperience = (() => {
  const stage = document.getElementById('envelopeStage');
  const folio = document.getElementById('envelopeInteractive');
  const openBtn = document.getElementById('openEnvelopeBtn');
  const mainInvitation = document.getElementById('mainInvitation');
  const mainContent = document.getElementById('mainContent');

  let state = 'closed'; // 'closed' | 'opening' | 'opened'
  let timers = [];

  function schedule(fn, delayMs) {
    const id = window.setTimeout(fn, delayMs);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function finishOpening() {
    state = 'opened';
    if (stage) {
      stage.classList.add('is-hidden');
    }
    document.body.classList.remove('is-locked');
    if (mainInvitation) {
      mainInvitation.setAttribute('aria-hidden', 'false');
      mainInvitation.classList.add('is-visible');
    }
    if (mainContent) {
      mainContent.focus({ preventScroll: true });
    }
  }

  function open() {
    if (state !== 'closed' || !stage || !folio) return;
    state = 'opening';
    clearTimers();

    // Background music is ON by default as soon as the guest opens the invitation
    AudioController.play({ fromGesture: true, force: true });

    // Reduced-motion path: clean, calm immediate reveal
    if (prefersReducedMotion()) {
      stage.classList.add('is-transitioning');
      schedule(finishOpening, 160);
      return;
    }

    // Phase 1 (0ms): Centered burgundy & antique-gold wax seal gently lifts & glides away
    folio.classList.add('is-unsealing');

    // Phase 2a (260ms): Top flap folds upward (rotateX 180deg) & Bottom flap folds downward (rotateX -180deg)
    schedule(() => {
      folio.classList.add('is-unfolding-vertical');
    }, 260);

    // Phase 2b (420ms): Left flap folds left (rotateY -180deg) & Right flap folds right (rotateY 180deg)
    schedule(() => {
      folio.classList.add('is-unfolding-horizontal');
    }, 420);

    // Phase 3 (820ms): Warm creamy beige inner invitation card rises & expands into center view
    schedule(() => {
      folio.classList.add('is-card-reveal');
    }, 820);

    // Phase 4 (1920ms): Smoothly expand and crossfade into the full Stage 3 SPA
    schedule(() => {
      folio.classList.add('is-revealing');
      stage.classList.add('is-transitioning');
      document.body.classList.remove('is-locked');
      if (mainInvitation) {
        mainInvitation.setAttribute('aria-hidden', 'false');
        mainInvitation.classList.add('is-visible');
      }
    }, 1920);

    // Finalize DOM state (2680ms)
    schedule(finishOpening, 2680);
  }

  function replay() {
    if (!stage || !folio) return;
    clearTimers();
    state = 'closed';

    MobileNav.close();
    ToastManager.clear();

    window.scrollTo({ top: 0, behavior: 'auto' });

    folio.classList.remove(
      'is-unsealing',
      'is-unfolding-vertical',
      'is-unfolding-horizontal',
      'is-card-reveal',
      'is-revealing'
    );
    stage.classList.remove('is-transitioning', 'is-hidden');

    if (mainInvitation) {
      mainInvitation.classList.remove('is-visible');
      mainInvitation.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.add('is-locked');

    if (openBtn) {
      openBtn.focus({ preventScroll: true });
    }
  }

  function init() {
    if (openBtn) {
      openBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        open();
      });
    }

    if (folio) {
      folio.addEventListener('click', open);
      folio.addEventListener('keydown', (event) => {
        if (event.target === folio && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          open();
        }
      });
    }

    ['replayBtnHeader', 'replayBtnMobile', 'replayBtnFooter', 'heroSealReplayBtn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', replay);
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('opened') === '1') {
      finishOpening();
    }
  }

  return { init, open, replay };
})();

/* ==========================================================================
   6. TWO-STAGE LIVE COUNTDOWN (ENGAGEMENT JAN 13 -> MARRIAGE JAN 17)
   ========================================================================== */

const WeddingCountdown = (() => {
  const eyebrowEl = document.getElementById('countdownEyebrow');
  const activeStageBadge = document.getElementById('countdownStageBadge');
  const timerGrid = document.getElementById('countdownTimer');
  const previewNote = document.getElementById('countdownPreviewNote');
  const weddingDayBanner = document.getElementById('weddingDayBanner');
  const bannerTitle = document.getElementById('weddingDayTitle');
  const bannerText = document.getElementById('weddingDayText');

  const daysEl = document.getElementById('countdownDays');
  const hoursEl = document.getElementById('countdownHours');
  const minutesEl = document.getElementById('countdownMinutes');
  const secondsEl = document.getElementById('countdownSeconds');

  let intervalId = null;

  function resolveCountdownStage() {
    const params = new URLSearchParams(window.location.search);
    const previewMode = params.get('preview');
    const eng = WEDDING_CONFIG.events.engagement;
    const mar = WEDDING_CONFIG.events.marriage;

    if (previewMode === 'wedding-day') {
      return { stage: 'wedding-day', targetMs: Date.now() - 1000, isPreview: false };
    }
    if (previewMode === 'marriage-countdown') {
      const marMs = Date.parse(mar.dateISO);
      return {
        stage: 'marriage',
        targetMs: !Number.isNaN(marMs) && marMs > Date.now() ? marMs : Date.now() + 4 * 86400 * 1000,
        isPreview: false
      };
    }

    const engMs = Date.parse(eng.dateISO || '');
    const marMs = Date.parse(mar.dateISO || '');
    const now = Date.now();

    if (!Number.isNaN(engMs) && now < engMs) {
      return { stage: 'engagement', targetMs: engMs, isPreview: false };
    }
    if (!Number.isNaN(marMs) && now < marMs) {
      return { stage: 'marriage', targetMs: marMs, isPreview: false };
    }
    if (!Number.isNaN(marMs) || !Number.isNaN(engMs)) {
      return { stage: 'wedding-day', targetMs: now - 1000, isPreview: false };
    }

    const thirtyDaysMs = (30 * 24 * 60 * 60 + 5 * 60 * 60 + 18 * 60) * 1000;
    return { stage: 'engagement', targetMs: now + thirtyDaysMs, isPreview: true };
  }

  function applyStageCopy(stage) {
    const eng = WEDDING_CONFIG.events.engagement;
    const mar = WEDDING_CONFIG.events.marriage;

    if (stage === 'engagement') {
      if (eyebrowEl) eyebrowEl.textContent = 'Counting Down to the Engagement';
      if (activeStageBadge) {
        activeStageBadge.textContent = `Next Celebration · ${eng.title} on ${eng.dateDisplay} at ${eng.venueFull}`;
        activeStageBadge.hidden = false;
      }
    } else if (stage === 'marriage') {
      if (eyebrowEl) eyebrowEl.textContent = 'Counting Down to Holy Matrimony';
      if (activeStageBadge) {
        activeStageBadge.textContent = `Next Celebration · ${mar.title} (${mar.subtitle}) on ${mar.dateDisplay}`;
        activeStageBadge.hidden = false;
      }
    }
  }

  function showWeddingDayState() {
    if (eyebrowEl) eyebrowEl.textContent = 'The Blessed Day Has Arrived';
    if (activeStageBadge) activeStageBadge.hidden = true;
    if (timerGrid) timerGrid.hidden = true;
    if (previewNote) previewNote.hidden = true;
    if (bannerTitle) bannerTitle.textContent = 'By God’s Grace — Today Is Our Wedding Day';
    if (bannerText) {
      bannerText.textContent =
        '“This is the day that the Lord has made; let us rejoice and be glad in it.” — Psalm 118:24. We cannot wait to welcome you and celebrate together.';
    }
    if (weddingDayBanner) weddingDayBanner.hidden = false;
    if (intervalId) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  }

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function init() {
    let current = resolveCountdownStage();

    if (previewNote) {
      previewNote.hidden = !current.isPreview;
    }

    if (current.stage === 'wedding-day') {
      showWeddingDayState();
      return;
    }

    applyStageCopy(current.stage);

    function renderTick() {
      let remainingMs = current.targetMs - Date.now();
      if (remainingMs <= 0) {
        // Automatically advance from Engagement countdown to Marriage countdown
        current = resolveCountdownStage();
        if (current.stage === 'wedding-day') {
          showWeddingDayState();
          return;
        }
        applyStageCopy(current.stage);
        remainingMs = current.targetMs - Date.now();
      }

      const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minutesEl) minutesEl.textContent = pad(minutes);
      if (secondsEl) secondsEl.textContent = pad(seconds);
    }

    renderTick();
    intervalId = window.setInterval(renderTick, 1000);
  }

  return { init };
})();

/* ==========================================================================
   7. VENUE DIRECTIONS, COPY ADDRESS, CALENDAR & WEB SHARE WITH FALLBACK
   ========================================================================== */

const VenueAndShare = (() => {
  function formatCalendarDateUTC(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return null;
    return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  }

  function initMapsLink() {
    const mapsBtn = document.getElementById('mapsDirectionBtn');
    if (!mapsBtn) return;

    const url = WEDDING_CONFIG.venue.mapsUrl;
    if (isConfiguredUrl(url)) {
      mapsBtn.href = url.trim();
    } else {
      mapsBtn.href = '#venue';
      mapsBtn.removeAttribute('target');
      mapsBtn.addEventListener('click', (event) => {
        event.preventDefault();
        ToastManager.show('Add your Google Maps link in js/script.js (WEDDING_CONFIG.venue.mapsUrl) to enable directions.');
      });
    }
  }

  function initCopyAddress() {
    const copyBtn = document.getElementById('copyAddressBtn');
    const copyLabel = document.getElementById('copyAddressLabel');
    if (!copyBtn) return;

    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
      const fullAddress = `${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.address}`;
      const ok = await copyTextToClipboard(fullAddress);

      if (ok) {
        if (copyLabel) copyLabel.textContent = 'Address Copied';
        ToastManager.show('Venue address copied to clipboard.');
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          if (copyLabel) copyLabel.textContent = 'Copy Venue Address';
        }, 2500);
      } else {
        ToastManager.show('Could not copy automatically. Please copy the address manually.');
      }
    });
  }

  function openGoogleCalendarEvent(eventConfig, label) {
    const startISO = eventConfig.dateISO;
    if (!startISO) {
      ToastManager.show('Set the event dateISO in js/script.js to enable Add to Google Calendar.');
      return;
    }

    const startUtc = formatCalendarDateUTC(startISO);
    const endUtc = eventConfig.endISO
      ? formatCalendarDateUTC(eventConfig.endISO)
      : formatCalendarDateUTC(new Date(Date.parse(startISO) + 3 * 3600 * 1000).toISOString());

    if (!startUtc || !endUtc) {
      ToastManager.show('Please check the event dateISO format in js/script.js.');
      return;
    }

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${label} of ${WEDDING_CONFIG.couple.brideName} & ${WEDDING_CONFIG.couple.groomName}`,
      dates: `${startUtc}/${endUtc}`,
      details: WEDDING_CONFIG.messages.invitation,
      location: eventConfig.venueFull || WEDDING_CONFIG.venue.displayFull
    });

    window.open(
      `https://calendar.google.com/calendar/render?${params.toString()}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  function initAddToCalendar() {
    const engCalBtn = document.getElementById('addEngagementCalBtn');
    const marCalBtn = document.getElementById('addMarriageCalBtn');

    if (engCalBtn) {
      engCalBtn.addEventListener('click', () => {
        openGoogleCalendarEvent(WEDDING_CONFIG.events.engagement, 'Engagement');
      });
    }

    if (marCalBtn) {
      marCalBtn.addEventListener('click', () => {
        openGoogleCalendarEvent(WEDDING_CONFIG.events.marriage, 'Marriage (Holy Matrimony)');
      });
    }
  }

  function initSharing() {
    const shareBtn = document.getElementById('shareInvitationBtn');
    const copyUrlBtn = document.getElementById('copyUrlBtn');
    const copyUrlLabel = document.getElementById('copyUrlLabel');
    const fallbackPanel = document.getElementById('shareFallbackPanel');
    const whatsappLink = document.getElementById('shareWhatsappLink');
    const emailLink = document.getElementById('shareEmailLink');

    const canonicalUrl = getCanonicalUrl();
    const eng = WEDDING_CONFIG.events.engagement;
    const mar = WEDDING_CONFIG.events.marriage;
    const shareTitle = `Engagement & Marriage Invitation — ${WEDDING_CONFIG.couple.brideName} & ${WEDDING_CONFIG.couple.groomName}`;
    const shareText = `With the blessings of Almighty God, you are warmly invited to the Engagement (${eng.dateDisplay} at ${eng.venueFull}) and Marriage (${mar.dateDisplay}) of ${WEDDING_CONFIG.couple.brideName} & ${WEDDING_CONFIG.couple.groomName}.`;

    if (whatsappLink) {
      whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${canonicalUrl}`)}`;
    }
    if (emailLink) {
      emailLink.href = `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`${shareText}\n\nOpen the invitation: ${canonicalUrl}`)}`;
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        if (navigator.share) {
          try {
            await navigator.share({
              title: shareTitle,
              text: shareText,
              url: canonicalUrl
            });
            ToastManager.show('Thank you for sharing our invitation.');
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }

        const copied = await copyTextToClipboard(canonicalUrl);
        if (fallbackPanel) {
          fallbackPanel.hidden = false;
        }
        ToastManager.show(
          copied
            ? 'Invitation link copied! You can also share directly below.'
            : 'Use the share options below to share this invitation.'
        );
      });
    }

    if (copyUrlBtn) {
      let resetTimer = null;
      copyUrlBtn.addEventListener('click', async () => {
        const ok = await copyTextToClipboard(canonicalUrl);
        if (ok) {
          if (copyUrlLabel) copyUrlLabel.textContent = 'Link Copied';
          ToastManager.show('Invitation URL copied to clipboard.');
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            if (copyUrlLabel) copyUrlLabel.textContent = 'Copy Invitation Link';
          }, 2500);
        } else {
          ToastManager.show('Could not copy URL automatically. Please copy from the address bar.');
        }
      });
    }
  }

  function init() {
    initMapsLink();
    initCopyAddress();
    initAddToCalendar();
    initSharing();
  }

  return { init };
})();

/* ==========================================================================
   8. MOBILE NAVIGATION, SCROLL REVEALS, FLOATING PETALS & BACK-TO-TOP
   ========================================================================== */

const MobileNav = (() => {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileNavDrawer');

  function close() {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
    drawer.hidden = true;
  }

  function toggle() {
    if (!menuBtn || !drawer) return;
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    const next = !isExpanded;
    menuBtn.setAttribute('aria-expanded', String(next));
    menuBtn.setAttribute('aria-label', next ? 'Close navigation menu' : 'Open navigation menu');
    drawer.hidden = !next;
  }

  function init() {
    if (!menuBtn || !drawer) return;
    menuBtn.addEventListener('click', toggle);

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 920) close();
    });
  }

  return { init, close };
})();

function initScrollRevealsAndNavigation() {
  const revealEls = document.querySelectorAll('.reveal-on-scroll');

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    const updateVisibility = () => {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 320);
    };

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }
}

function initFloatingPetals() {
  const container = document.getElementById('floatingPetals');
  if (!container || prefersReducedMotion()) return;

  const symbols = ['✦', '❀', '✧'];
  const count = 9;

  for (let i = 0; i < count; i += 1) {
    const mote = document.createElement('span');
    mote.className = 'petal';
    mote.textContent = symbols[i % symbols.length];
    mote.style.left = `${(i * 11 + 4) % 94}%`;
    mote.style.fontSize = `${10 + (i % 3) * 3}px`;
    mote.style.animationDuration = `${12 + (i % 5) * 2.4}s`;
    mote.style.animationDelay = `${-i * 2.1}s`;
    container.appendChild(mote);
  }
}

/* ==========================================================================
   9. APPLICATION BOOTSTRAP
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  populateInvitationContent();
  AudioController.init();
  EnvelopeExperience.init();
  WeddingCountdown.init();
  VenueAndShare.init();
  MobileNav.init();
  initScrollRevealsAndNavigation();
  initFloatingPetals();
});
