// Shared game engine: XP, audio, progress, screen management

class EchoEngine {
  constructor() {
    this.state = this.loadState();
    this.tracker = new WordTracker();
    this.synth = window.speechSynthesis;
    this.voice = null;
    this.currentScreen = null;
    this.loadVoice();
  }

  loadState() {
    const defaults = {
      xp: 0,
      level: 1,
      coins: 0,
      streakDays: 0,
      lastPlayed: null,
      gamesPlayed: 0,
      sightWordSet: 1,
      phonicsLevel: 1,
      sentenceLevel: 1,
      achievements: [],
      totalCorrect: 0,
      totalAttempts: 0,
    };
    const saved = JSON.parse(localStorage.getItem('echo_state') || 'null');
    return saved ? { ...defaults, ...saved } : defaults;
  }

  saveState() {
    localStorage.setItem('echo_state', JSON.stringify(this.state));
  }

  addXP(amount) {
    this.state.xp += amount;
    this.state.coins += Math.floor(amount / 5);
    const xpForNextLevel = this.state.level * 200;
    if (this.state.xp >= xpForNextLevel) {
      this.state.level++;
      this.state.xp -= xpForNextLevel;
      this.saveState();
      return { levelUp: true, newLevel: this.state.level };
    }
    this.saveState();
    return { levelUp: false };
  }

  getXPPercent() {
    const needed = this.state.level * 200;
    return Math.min(100, Math.floor((this.state.xp / needed) * 100));
  }

  loadVoice() {
    const setVoice = () => {
      const voices = this.synth.getVoices();
      // Prefer a clear English voice
      this.voice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) ||
                   voices.find(v => v.lang.startsWith('en-AU')) ||
                   voices.find(v => v.lang.startsWith('en-US')) ||
                   voices.find(v => v.lang.startsWith('en')) ||
                   voices[0] || null;
    };
    setVoice();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = setVoice;
    }
  }

  speak(text, rate = 0.85, pitch = 1.0) {
    if (!this.synth) return;
    this.synth.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = rate;
    utt.pitch = pitch;
    utt.volume = 1;
    if (this.voice) utt.voice = this.voice;
    this.synth.speak(utt);
  }

  speakWord(word) {
    this.speak(word, 0.8);
  }

  speakLetterByLetter(word) {
    // Spell out each letter with a pause
    const letters = word.split('');
    letters.forEach((letter, i) => {
      setTimeout(() => this.speak(letter, 0.7), i * 400);
    });
  }

  playSound(type) {
    // Use AudioContext for game sounds (no files needed)
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const sounds = {
      correct: () => {
        [523, 659, 784].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = freq;
          osc.type = 'sine';
          gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.3);
          osc.start(ctx.currentTime + i * 0.12);
          osc.stop(ctx.currentTime + i * 0.12 + 0.3);
        });
      },
      wrong: () => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 180;
        osc.type = 'sawtooth';
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.4);
      },
      levelup: () => {
        [392, 494, 587, 784].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = freq;
          osc.type = 'triangle';
          gain.gain.setValueAtTime(0.4, ctx.currentTime + i * 0.15);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.4);
          osc.start(ctx.currentTime + i * 0.15);
          osc.stop(ctx.currentTime + i * 0.15 + 0.5);
        });
      },
      click: () => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 800;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
      },
      complete: () => {
        [523, 659, 784, 1047].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = freq;
          osc.type = 'sine';
          gain.gain.setValueAtTime(0.35, ctx.currentTime + i * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.5);
          osc.start(ctx.currentTime + i * 0.18);
          osc.stop(ctx.currentTime + i * 0.18 + 0.6);
        });
      }
    };
    try { (sounds[type] || sounds.click)(); } catch(e) {}
  }

  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(id);
    if (screen) {
      screen.classList.add('active');
      this.currentScreen = id;
    }
  }

  updateHUD() {
    const xpEl = document.getElementById('hud-xp');
    const xpBarEl = document.getElementById('hud-xp-bar');
    const coinsEl = document.getElementById('hud-coins');
    const levelEl = document.getElementById('hud-level');
    if (xpEl) xpEl.textContent = this.state.xp;
    if (xpBarEl) xpBarEl.style.width = this.getXPPercent() + '%';
    if (coinsEl) coinsEl.textContent = this.state.coins;
    if (levelEl) levelEl.textContent = this.state.level;
  }

  // Flash feedback on an element
  flashFeedback(el, correct) {
    el.classList.remove('flash-correct', 'flash-wrong');
    void el.offsetWidth; // trigger reflow
    el.classList.add(correct ? 'flash-correct' : 'flash-wrong');
    setTimeout(() => el.classList.remove('flash-correct', 'flash-wrong'), 600);
  }

  // Show a floating +XP popup at element position
  showXPPop(el, amount) {
    const pop = document.createElement('div');
    pop.className = 'xp-pop';
    pop.textContent = `+${amount} XP`;
    const rect = el.getBoundingClientRect();
    pop.style.left = (rect.left + rect.width / 2) + 'px';
    pop.style.top = rect.top + 'px';
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 1000);
  }

  // Round complete overlay
  showRoundComplete(stats, onNext) {
    const acc = Math.round((stats.correct / stats.total) * 100);
    let msg = acc === 100 ? "PERFECT! Echo is proud! 🐘" :
              acc >= 80  ? "Great work, Trooper! 🎖️" :
              acc >= 60  ? "Good effort! Keep going! 💪" :
                           "Keep practising — you're getting there! 🔧";

    const overlay = document.createElement('div');
    overlay.className = 'overlay-complete';
    overlay.innerHTML = `
      <div class="overlay-box pixel-border">
        <div class="overlay-echo">🐘</div>
        <h2>${msg}</h2>
        <div class="overlay-stats">
          <span>✅ ${stats.correct} / ${stats.total} correct</span>
          <span>⭐ +${stats.xpEarned} XP</span>
          <span>🪙 +${stats.coinsEarned} coins</span>
        </div>
        ${acc < 100 ? `<p class="retry-note">Echo will show you the tricky ones again!</p>` : ''}
        <button class="btn-primary btn-large" id="overlay-next">
          ${acc >= 60 ? 'NEXT MISSION ▶' : 'TRY AGAIN 🔄'}
        </button>
        <button class="btn-secondary" id="overlay-hub">Back to Lab</button>
      </div>
    `;
    document.body.appendChild(overlay);
    document.getElementById('overlay-next').onclick = () => { overlay.remove(); onNext(acc >= 60 ? 'next' : 'retry'); };
    document.getElementById('overlay-hub').onclick = () => { overlay.remove(); this.showScreen('screen-hub'); this.renderHub(); };
  }
}

window.engine = new EchoEngine();
