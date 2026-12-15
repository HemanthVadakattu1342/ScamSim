/* ==========================================================================
   SCAMSIM — Procedural Web Audio SFX, Ambient Music & Speech Synthesis
   ========================================================================== */

window.ScamAudio = (function () {
  let ctx = null;
  let musicEnabled = true;
  let sfxEnabled = true;
  let voiceEnabled = false;
  let musicTimer = null;
  let musicGain = null;
  let stepIndex = 0;

  // Soft lo-fi chord progression (Cmaj7 -> Am7 -> Fmaj7 -> G6)
  const chords = [
    [261.63, 329.63, 392.00, 493.88],
    [220.00, 261.63, 329.63, 392.00],
    [174.61, 220.00, 261.63, 329.63],
    [196.00, 246.94, 293.66, 329.63]
  ];

  function ensureContext() {
    if (!ctx || ctx.state === 'closed') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      musicGain = ctx.createGain();
      musicGain.gain.value = musicEnabled ? 1 : 0;
      musicGain.connect(ctx.destination);
    }
    return ctx;
  }

  function withRunningContext(onReady) {
    const ac = ensureContext();
    if (!ac) return;
    if (ac.state === 'running') {
      onReady(ac);
      return;
    }
    if (ac.state === 'suspended') {
      ac.resume().then(() => {
        if (ac.state === 'running') onReady(ac);
      }, (error) => {
        console.warn('ScamSim audio could not start:', error);
      });
    }
  }

  function playTone(freq, duration, type, volume, startDelay = 0) {
    if (!sfxEnabled) return;
    withRunningContext((ac) => {
      const now = ac.currentTime + startDelay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.12, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    });
  }

  function playNoise(duration, volume, filterType = 'lowpass', frequency = 1200, startDelay = 0) {
    if (!sfxEnabled) return;
    withRunningContext((ac) => {
      const length = Math.max(1, Math.floor(ac.sampleRate * duration));
      const buffer = ac.createBuffer(1, length, ac.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;

      const source = ac.createBufferSource();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();
      const now = ac.currentTime + startDelay;
      source.buffer = buffer;
      filter.type = filterType;
      filter.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      source.start(now);
      source.stop(now + duration);
    });
  }

  function playMusicChord() {
    if (!musicEnabled) return;
    withRunningContext((ac) => {
      if (!musicEnabled) return;
      const chord = chords[stepIndex % chords.length];
      stepIndex++;
      const now = ac.currentTime;
      chord.forEach((freq, idx) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.035, now + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
        osc.connect(gain);
        gain.connect(musicGain);
        osc.start(now);
        osc.stop(now + 2.35);
      });
    });
  }

  function startMusic() {
    if (musicTimer) return;
    const ac = ensureContext();
    if (!ac) return;
    musicGain.gain.cancelScheduledValues(ac.currentTime);
    musicGain.gain.setTargetAtTime(1, ac.currentTime, 0.02);
    playMusicChord();
    musicTimer = setInterval(playMusicChord, 2400);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (ctx && musicGain) {
      musicGain.gain.cancelScheduledValues(ctx.currentTime);
      musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
    }
  }

  return {
    isMusicEnabled: () => musicEnabled,
    isSfxEnabled: () => sfxEnabled,
    isVoiceEnabled: () => voiceEnabled,

    unlock() {
      withRunningContext(() => {
        if (musicEnabled) startMusic();
      });
    },

    toggleMusic() {
      musicEnabled = !musicEnabled;
      if (musicEnabled) startMusic();
      else stopMusic();
      return musicEnabled;
    },

    toggleSfx() {
      sfxEnabled = !sfxEnabled;
      if (sfxEnabled) this.click();
      return sfxEnabled;
    },

    toggleVoice() {
      voiceEnabled = !voiceEnabled;
      if (!voiceEnabled && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      return voiceEnabled;
    },

    click() {
      playTone(540, 0.08, 'triangle', 0.14);
    },

    choice() {
      playTone(440, 0.1, 'triangle', 0.14, 0);
      playTone(660, 0.14, 'sine', 0.14, 0.07);
    },

    choiceSafe() {
      playTone(523.25, 0.12, 'triangle', 0.15, 0);
      playTone(659.25, 0.14, 'sine', 0.14, 0.08);
    },

    choiceRisky() {
      playTone(392, 0.11, 'triangle', 0.12, 0);
      playTone(311.13, 0.18, 'sawtooth', 0.09, 0.08);
    },

    hover() {
      playTone(620, 0.04, 'sine', 0.07);
    },

    modal() {
      playTone(392, 0.1, 'triangle', 0.13, 0);
      playTone(587.33, 0.16, 'sine', 0.13, 0.08);
    },

    transition() {
      playTone(196, 0.12, 'triangle', 0.12, 0);
      playTone(246.94, 0.14, 'triangle', 0.12, 0.1);
      playNoise(0.2, 0.035, 'lowpass', 900, 0.02);
    },

    ambience(scene) {
      if (scene === 'cyber_room') {
        playTone(174.61, 0.28, 'sine', 0.055, 0);
        playTone(349.23, 0.22, 'sine', 0.035, 0.16);
        playTone(523.25, 0.18, 'sine', 0.025, 0.31);
      } else if (scene === 'street' || scene === 'campus') {
        playNoise(0.38, 0.04, 'lowpass', scene === 'street' ? 650 : 1000, 0);
        playTone(scene === 'street' ? 220 : 392, 0.22, 'sine', 0.03, 0.08);
      } else {
        playTone(261.63, 0.24, 'sine', 0.045, 0);
        playTone(392, 0.2, 'sine', 0.03, 0.13);
      }
    },

    page() {
      playTone(329.63, 0.08, 'triangle', 0.14, 0);
      playTone(493.88, 0.12, 'triangle', 0.14, 0.08);
      playNoise(0.12, 0.025, 'highpass', 1600, 0.025);
    },

    dialogue(speakerId) {
      const pitch = speakerId === 'maya' ? 784 : speakerId === 'mentor' ? 587.33 : 659.25;
      playTone(pitch, 0.055, 'sine', 0.07);
      playTone(pitch * 1.25, 0.075, 'triangle', 0.04, 0.045);
    },

    textTick() {
      playTone(1046.5, 0.018, 'sine', 0.018);
    },

    incomingMessage() {
      playTone(740, 0.11, 'sine', 0.15, 0);
      playTone(988, 0.16, 'sine', 0.15, 0.1);
      playNoise(0.12, 0.035, 'bandpass', 1900, 0.01);
      this.vibrate();
    },

    phoneRing() {
      playTone(440, 0.22, 'sine', 0.12, 0);
      playTone(554.37, 0.22, 'sine', 0.12, 0.18);
      playTone(440, 0.22, 'sine', 0.12, 0.55);
      playTone(554.37, 0.22, 'sine', 0.12, 0.73);
      playNoise(0.22, 0.045, 'bandpass', 1300, 0);
      playNoise(0.22, 0.045, 'bandpass', 1300, 0.55);
    },

    deviceOpen() {
      playTone(330, 0.07, 'triangle', 0.1, 0);
      playTone(660, 0.09, 'sine', 0.1, 0.055);
      playNoise(0.16, 0.035, 'highpass', 2200, 0.015);
    },

    typing() {
      playTone(880, 0.022, 'square', 0.04);
      playNoise(0.018, 0.02, 'highpass', 2800);
    },

    tap() {
      playTone(680, 0.045, 'triangle', 0.09);
      playNoise(0.035, 0.045, 'highpass', 2400);
    },

    send() {
      playTone(392, 0.09, 'triangle', 0.12, 0);
      playTone(784, 0.14, 'sine', 0.13, 0.07);
      playNoise(0.12, 0.035, 'bandpass', 1700, 0.02);
    },

    cancel() {
      playTone(440, 0.1, 'triangle', 0.1, 0);
      playTone(329.63, 0.14, 'sine', 0.11, 0.08);
    },

    huntStart() {
      playTone(392, 0.11, 'triangle', 0.11, 0);
      playTone(587.33, 0.11, 'triangle', 0.12, 0.1);
      playTone(783.99, 0.2, 'sine', 0.14, 0.2);
      playNoise(0.18, 0.035, 'highpass', 1800, 0.17);
    },

    reward() {
      playTone(659.25, 0.09, 'triangle', 0.12, 0);
      playTone(880, 0.12, 'triangle', 0.13, 0.08);
      playTone(1174.66, 0.18, 'sine', 0.14, 0.17);
    },

    ending(positive) {
      if (positive) this.success();
      else {
        playTone(392, 0.18, 'triangle', 0.11, 0);
        playTone(329.63, 0.24, 'triangle', 0.11, 0.16);
      }
    },

    notification() {
      playTone(659.25, 0.14, 'sine', 0.09, 0);
      playTone(880.0, 0.16, 'sine', 0.12, 0.1);
      playTone(1174.66, 0.2, 'sine', 0.1, 0.23);
      playNoise(0.13, 0.03, 'bandpass', 2100, 0.02);
    },

    vibrate() {
      if (!sfxEnabled) return;
      withRunningContext((ac) => {
        [0, 0.24].forEach((offset) => {
          const now = ac.currentTime + offset;
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(92, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
          gain.gain.linearRampToValueAtTime(0.001, now + 0.16);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now);
          osc.stop(now + 0.18);
        });
      });
    },

    clueFound() {
      playTone(523.25, 0.1, 'triangle', 0.15, 0);
      playTone(659.25, 0.1, 'triangle', 0.14, 0.07);
      playTone(783.99, 0.14, 'triangle', 0.15, 0.14);
      playTone(1046.5, 0.2, 'sine', 0.13, 0.22);
      playNoise(0.22, 0.035, 'highpass', 2600, 0.16);
    },

    alert() {
      playTone(320, 0.16, 'sawtooth', 0.14, 0);
      playTone(230, 0.28, 'sawtooth', 0.15, 0.15);
      playNoise(0.24, 0.07, 'lowpass', 520, 0.02);
    },

    success() {
      playTone(523.25, 0.14, 'triangle', 0.15, 0);
      playTone(659.25, 0.14, 'triangle', 0.15, 0.11);
      playTone(783.99, 0.26, 'triangle', 0.16, 0.22);
      playTone(1046.5, 0.34, 'sine', 0.15, 0.34);
      playNoise(0.28, 0.035, 'highpass', 2400, 0.28);
    },

    speak(speakerId, text, lang = 'en') {
      if (!voiceEnabled || !('speechSynthesis' in window) || !text) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
        utter.lang = lang === 'te' ? 'te-IN' : 'en-US';
        utter.volume = 0.85;
        if (speakerId === 'alex') {
          utter.pitch = 1.05;
          utter.rate = 1.03;
        } else if (speakerId === 'maya') {
          utter.pitch = 1.24;
          utter.rate = 1.04;
        } else if (speakerId === 'mentor') {
          utter.pitch = 0.92;
          utter.rate = 0.97;
        } else {
          utter.pitch = 1.0;
          utter.rate = 1.02;
        }
        window.speechSynthesis.speak(utter);
      } catch (e) {
        // Safe silent fallback if browser blocks speech
      }
    },

    stopSpeech() {
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {}
      }
    }
  };
})();
