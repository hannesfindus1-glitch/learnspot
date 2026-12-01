// One output context for the opening motif and natural timer transitions.
const audio196 = (() => {
  let context;
  let openingPlayed = false;

  function activate() {
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      if (!context || context.state === 'closed') context = new Context();
      if (context.state !== 'running') context.resume().then(opening).catch(() => {});
    } catch { /* Audio availability never affects the timer. */ }
  }

  function note(frequency, delay, attack, decay, volume, type = 'sine') {
    const start = context.currentTime + 0.02 + delay;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(volume, start + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + attack + decay);
    oscillator.connect(envelope).connect(context.destination);
    oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
    oscillator.start(start);
    oscillator.stop(start + attack + decay + 0.02);
  }

  function opening() {
    if (openingPlayed || context?.state !== 'running' || document.hidden) return;
    if (S.settings?.startSound177 === false) return;
    try { if (localStorage.getItem('learnspot-opening-sound') === 'off') return; } catch {}
    openingPlayed = true;
    note(130.81, 0, 0.45, 0.98, 0.035);
    [261.63, 329.63, 392, 523.25].forEach((frequency, index) => {
      note(frequency, 0.24 + index * 0.24, 0.14, 0.62, 0.024 + index * 0.009);
    });
    note(659.25, 1.15, 0.08, 0.85, 0.038);
  }

  function gesture() { activate(); opening(); }
  for (const event of ['pointerdown', 'pointerup', 'keydown']) {
    document.addEventListener(event, gesture, { capture: true, passive: true });
  }
  // Autoplay-capable devices can play immediately. Other browsers unlock on interaction.
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (Context) { context = new Context(); opening(); }
  } catch {}
  return {
    activate,
    finish(finalPhase) {
      if (context?.state !== 'running' || S.settings?.focusSound196 === false) return;
      const tones = finalPhase ? [659.25, 783.99, 1046.5] : [659.25, 880];
      tones.forEach((hz, i) => note(hz, i * 0.19, 0.025, 0.68, 0.10));
    }
  };
})();
