// Gentle Kid-Friendly Web Audio Synthesizer (Zero External Assets Required)
(function () {
  const STORAGE_KEY = 'pastel_typer_sound_enabled';
  let ctx = null;
  let enabled = localStorage.getItem(STORAGE_KEY) !== 'false';

  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

  function getContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, volume, startTimeOffset) {
    const audio = getContext();
    if (!audio) return;
    const now = audio.currentTime + (startTimeOffset || 0);
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playKeyStep(stepIndex) {
    const freq = PENTATONIC[stepIndex % PENTATONIC.length];
    playTone(freq, 0.12, 'triangle', 0.13, 0);
  }

  function playWordComplete() {
    playTone(659.25, 0.14, 'sine', 0.14, 0);
    playTone(783.99, 0.14, 'sine', 0.14, 0.06);
    playTone(1046.5, 0.26, 'triangle', 0.16, 0.12);
  }

  function playWrongKey() {
    playTone(230, 0.11, 'sine', 0.09, 0);
  }

  function playLanguageHint() {
    playTone(440, 0.09, 'sine', 0.08, 0);
    playTone(523.25, 0.11, 'sine', 0.08, 0.07);
  }

  function playMissBubble() {
    const audio = getContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.22);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  function playUnitClear() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, idx) => {
      playTone(n, idx === notes.length - 1 ? 0.45 : 0.16, 'triangle', 0.16, idx * 0.085);
    });
  }

  function playClick() {
    playTone(680, 0.07, 'sine', 0.08, 0);
  }

  function setEnabled(val) {
    enabled = !!val;
    localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
    if (enabled) playClick();
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  window.SoundFX = {
    playKeyStep,
    playWordComplete,
    playWrongKey,
    playLanguageHint,
    playMissBubble,
    playUnitClear,
    playClick,
    setEnabled,
    isEnabled
  };
})();
