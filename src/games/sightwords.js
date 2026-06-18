// SIGHT WORD ZAPPER
// Words float across screen as "enemy pods". Player taps the target word.
// Short bursts: 10 words per round, clear countdown, instant feedback.

class SightWordZapper {
  constructor(eng) {
    this.eng = eng;
    this.pods = [];
    this.target = null;
    this.score = { correct: 0, wrong: 0, total: 10 };
    this.wordQueue = [];
    this.active = false;
    this.timer = null;
    this.podInterval = null;
    this.podIdCounter = 0;
    this.round = 0;
  }

  getWords() {
    const setIdx = Math.min(this.eng.state.sightWordSet - 1, GAME_DATA.sightWords.length - 1);
    const currentSet = GAME_DATA.sightWords[setIdx];
    // Also pull from previous set for review
    const prevSet = setIdx > 0 ? GAME_DATA.sightWords[setIdx - 1] : null;
    let pool = [...currentSet.words];
    if (prevSet) pool = [...pool, ...prevSet.words.slice(-4)];
    // Prioritise words he's struggled with
    return this.eng.tracker.prioritise(pool.map(w => ({ word: w }))).map(w => w.word);
  }

  buildRound() {
    const all = this.getWords();
    // Pick 10 target words for this round (with repetition for difficult ones)
    this.wordQueue = [];
    for (let i = 0; i < 10; i++) {
      this.wordQueue.push(all[i % all.length]);
    }
    this.wordQueue = shuffle(this.wordQueue);
    this.round++;
    this.score = { correct: 0, wrong: 0, total: 10, xpEarned: 0, coinsEarned: 0 };
    this.queueIndex = 0;
  }

  start() {
    this.buildRound();
    this.active = true;
    this.renderArena();
    this.nextTarget();
  }

  renderArena() {
    const screen = document.getElementById('screen-zapper');
    screen.innerHTML = `
      <div class="game-hud">
        <button class="btn-icon" id="zap-back">← Lab</button>
        <div class="hud-info">
          <span id="zap-score">0 / 10</span>
          <span id="zap-streak" class="streak-badge hidden">🔥 x<span id="zap-streak-n">0</span></span>
        </div>
        <div class="hud-info">
          <span>⭐ <span id="zap-xp">0</span></span>
        </div>
      </div>

      <div class="zapper-target-box">
        <p class="target-label">ZAP THIS WORD:</p>
        <div class="target-word pixel-border" id="zap-target">—</div>
        <button class="btn-small hear-btn" id="zap-hear">🔊 Hear it</button>
      </div>

      <div class="zapper-arena" id="zap-arena"></div>

      <div class="zapper-lives">
        <span id="zap-life-1">❤️</span>
        <span id="zap-life-2">❤️</span>
        <span id="zap-life-3">❤️</span>
      </div>
    `;

    document.getElementById('zap-back').onclick = () => {
      this.stop();
      this.eng.showScreen('screen-hub');
      renderHub();
    };
    document.getElementById('zap-hear').onclick = () => {
      if (this.target) this.eng.speak(this.target, 0.75);
    };
  }

  nextTarget() {
    if (this.queueIndex >= this.wordQueue.length) {
      this.roundComplete();
      return;
    }
    this.target = this.wordQueue[this.queueIndex++];
    const targetEl = document.getElementById('zap-target');
    if (targetEl) {
      targetEl.textContent = this.target;
      targetEl.classList.add('target-bounce');
      setTimeout(() => targetEl.classList.remove('target-bounce'), 400);
    }
    // Speak the word
    this.eng.speak(this.target, 0.8);
    // Update score display
    const scoreEl = document.getElementById('zap-score');
    if (scoreEl) scoreEl.textContent = `${this.score.correct} / ${this.score.total}`;
    // Spawn pods for this target
    this.spawnPods();
  }

  spawnPods() {
    const arena = document.getElementById('zap-arena');
    if (!arena) return;
    // Clear previous pods
    arena.innerHTML = '';
    this.pods = [];

    // Choose distractors from same set + adjacent sets
    const setIdx = Math.min(this.eng.state.sightWordSet - 1, GAME_DATA.sightWords.length - 1);
    let allWords = [...GAME_DATA.sightWords[setIdx].words];
    if (setIdx > 0) allWords.push(...GAME_DATA.sightWords[setIdx - 1].words);
    const distractors = allWords.filter(w => w !== this.target);
    const shuffledD = shuffle(distractors);

    // 1 correct + 3-4 distractors
    const podWords = shuffle([this.target, ...shuffledD.slice(0, 4)]);

    podWords.forEach((word, i) => {
      const pod = document.createElement('div');
      pod.className = 'zap-pod pixel-border';
      pod.dataset.word = word;
      pod.textContent = word;

      // Random start position
      const startY = 15 + Math.random() * 65; // % from top
      const startX = 5 + (i * 18) + Math.random() * 5;
      pod.style.top = startY + '%';
      pod.style.left = startX + '%';

      // Floating animation via CSS custom properties
      pod.style.setProperty('--float-y', (Math.random() * 30 - 15) + 'px');
      pod.style.animationDelay = (i * 0.2) + 's';
      pod.classList.add('pod-float');

      pod.addEventListener('click', () => this.zapPod(pod, word));
      pod.addEventListener('touchend', (e) => { e.preventDefault(); this.zapPod(pod, word); });

      arena.appendChild(pod);
      this.pods.push(pod);
    });
  }

  zapPod(pod, word) {
    if (!this.active || pod.dataset.zapped) return;
    pod.dataset.zapped = '1';
    this.eng.playSound('click');

    if (word === this.target) {
      this.eng.playSound('correct');
      this.eng.speak(word, 0.8);
      pod.classList.add('pod-correct');
      this.eng.tracker.record(word, true);
      this.score.correct++;
      const xp = 15;
      this.score.xpEarned = (this.score.xpEarned || 0) + xp;
      this.eng.addXP(xp);
      this.eng.showXPPop(pod, xp);
      // Flash score
      const scoreEl = document.getElementById('zap-score');
      if (scoreEl) {
        scoreEl.textContent = `${this.score.correct} / ${this.score.total}`;
        scoreEl.classList.add('flash-correct');
        setTimeout(() => scoreEl.classList.remove('flash-correct'), 400);
      }
      setTimeout(() => this.nextTarget(), 700);
    } else {
      this.eng.playSound('wrong');
      pod.classList.add('pod-wrong');
      this.eng.tracker.record(word, false);
      this.score.wrong++;
      // Flash the correct target
      const targetEl = document.getElementById('zap-target');
      if (targetEl) this.eng.flashFeedback(targetEl, false);
      // Re-speak to reinforce
      setTimeout(() => this.eng.speak(this.target, 0.75), 500);
      // Remove wrong indicator
      setTimeout(() => {
        pod.classList.remove('pod-wrong');
        pod.dataset.zapped = '';
      }, 800);
      // Lose a life
      const lives = ['zap-life-3','zap-life-2','zap-life-1'];
      const lifeEl = document.getElementById(lives[this.score.wrong - 1]);
      if (lifeEl) lifeEl.textContent = '🖤';
    }
  }

  roundComplete() {
    this.active = false;
    this.score.xpEarned = this.score.xpEarned || 0;
    this.score.coinsEarned = Math.floor(this.score.xpEarned / 5);
    const acc = Math.round((this.score.correct / this.score.total) * 100);
    // Level up sight word set if doing well
    if (acc >= 80 && this.eng.state.sightWordSet < GAME_DATA.sightWords.length) {
      this.eng.state.sightWordSet++;
      this.eng.saveState();
    }
    this.eng.showRoundComplete(this.score, (action) => {
      if (action === 'next' || action === 'retry') this.start();
    });
  }

  stop() {
    this.active = false;
    clearInterval(this.podInterval);
    clearTimeout(this.timer);
  }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

window.SightWordZapper = SightWordZapper;
window.shuffle = shuffle;
