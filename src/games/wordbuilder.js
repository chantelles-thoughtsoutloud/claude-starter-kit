// WORD BUILDER (THE ASSEMBLER)
// Hear a word, see its picture hint, drag/tap letter tiles to spell it.
// Multisensory: audio + visual + tactile (touch/click). Orton-Gillingham inspired.

class WordBuilder {
  constructor(eng) {
    this.eng = eng;
    this.currentWord = null;
    this.assembled = [];
    this.score = { correct: 0, wrong: 0, total: 10, xpEarned: 0 };
    this.wordQueue = [];
    this.queueIndex = 0;
    this.round = 0;
  }

  getWords() {
    const lvl = Math.min(this.eng.state.phonicsLevel - 1, GAME_DATA.phonics.length - 1);
    const levelData = GAME_DATA.phonics[lvl];
    // Mix current level with previous for review
    let words = [...levelData.words];
    if (lvl > 0) {
      const prevLevel = GAME_DATA.phonics[lvl - 1];
      words = [...words, ...prevLevel.words.slice(-3)];
    }
    return this.eng.tracker.prioritise(words);
  }

  buildRound() {
    const all = this.getWords();
    this.wordQueue = [];
    for (let i = 0; i < 10; i++) {
      this.wordQueue.push(all[i % all.length]);
    }
    this.wordQueue = shuffle(this.wordQueue);
    this.round++;
    this.score = { correct: 0, wrong: 0, total: 10, xpEarned: 0 };
    this.queueIndex = 0;
    this.assembled = [];
  }

  start() {
    this.buildRound();
    this.renderArena();
    this.nextWord();
  }

  renderArena() {
    const screen = document.getElementById('screen-builder');
    screen.innerHTML = `
      <div class="game-hud">
        <button class="btn-icon" id="build-back">← Lab</button>
        <div class="hud-info">
          <span id="build-progress">Word 1 / 10</span>
        </div>
        <div class="hud-info">⭐ <span id="build-xp">0</span></div>
      </div>

      <div class="builder-hint-area">
        <div class="builder-hint" id="build-hint">🐘</div>
        <div class="builder-hint-text" id="build-hint-text">Listen to the word...</div>
        <button class="btn-small hear-btn" id="build-hear">🔊 Hear it again</button>
        <button class="btn-small hear-btn" id="build-spell-it">🔤 Spell it out</button>
      </div>

      <div class="builder-slots-area">
        <p class="slots-label">BUILD THE WORD:</p>
        <div class="builder-slots" id="build-slots"></div>
      </div>

      <div class="builder-tiles-area">
        <div class="builder-tiles" id="build-tiles"></div>
      </div>

      <div class="builder-actions">
        <button class="btn-secondary" id="build-clear">🗑️ Clear</button>
        <button class="btn-primary" id="build-check" disabled>✅ Check!</button>
      </div>

      <div class="builder-feedback hidden" id="build-feedback"></div>
    `;

    document.getElementById('build-back').onclick = () => {
      this.eng.showScreen('screen-hub');
      renderHub();
    };
    document.getElementById('build-hear').onclick = () => {
      if (this.currentWord) this.eng.speakWord(this.currentWord.word);
    };
    document.getElementById('build-spell-it').onclick = () => {
      if (this.currentWord) this.eng.speakLetterByLetter(this.currentWord.word);
    };
    document.getElementById('build-clear').onclick = () => this.clearAssembled();
    document.getElementById('build-check').onclick = () => this.checkAnswer();
  }

  nextWord() {
    if (this.queueIndex >= this.wordQueue.length) {
      this.roundComplete();
      return;
    }
    this.currentWord = this.wordQueue[this.queueIndex++];
    this.assembled = [];

    // Update progress
    const prog = document.getElementById('build-progress');
    if (prog) prog.textContent = `Word ${this.queueIndex} / ${this.score.total}`;

    // Update hint
    const hintEl = document.getElementById('build-hint');
    const hintTextEl = document.getElementById('build-hint-text');
    if (hintEl) hintEl.textContent = this.currentWord.hint.split(' ')[0]; // emoji
    if (hintTextEl) hintTextEl.textContent = this.currentWord.hint.replace(/^[\S]+\s/, '');

    // Hide previous feedback
    const feedbackEl = document.getElementById('build-feedback');
    if (feedbackEl) { feedbackEl.textContent = ''; feedbackEl.classList.add('hidden'); }

    // Render slots (one per letter)
    this.renderSlots();
    this.renderTiles();
    this.updateCheckButton();

    // Speak the word
    setTimeout(() => this.eng.speakWord(this.currentWord.word), 300);
  }

  renderSlots() {
    const slotsEl = document.getElementById('build-slots');
    if (!slotsEl) return;
    slotsEl.innerHTML = '';
    const word = this.currentWord.word;
    for (let i = 0; i < word.length; i++) {
      const slot = document.createElement('div');
      slot.className = 'letter-slot';
      slot.dataset.idx = i;
      slot.textContent = this.assembled[i] || '';
      slotsEl.appendChild(slot);
    }
  }

  renderTiles() {
    const tilesEl = document.getElementById('build-tiles');
    if (!tilesEl) return;
    tilesEl.innerHTML = '';

    const word = this.currentWord.word;
    const letters = word.split('');
    // Add 2-3 distractor letters
    const distractorPool = 'bcdfghjklmnpqrstvwxyz'.split('');
    const distractors = shuffle(distractorPool).slice(0, 3);
    const allLetters = shuffle([...letters, ...distractors]);

    allLetters.forEach((letter, i) => {
      const tile = document.createElement('button');
      tile.className = 'letter-tile pixel-border';
      tile.textContent = letter.toUpperCase();
      tile.dataset.letter = letter;
      tile.dataset.tileId = i;
      tile.onclick = () => this.placeLetter(tile, letter);
      tilesEl.appendChild(tile);
    });
  }

  placeLetter(tileEl, letter) {
    if (!this.currentWord) return;
    const wordLen = this.currentWord.word.length;
    if (this.assembled.length >= wordLen) return;

    this.assembled.push(letter);
    tileEl.classList.add('tile-used');
    tileEl.disabled = true;
    this.eng.playSound('click');

    this.renderSlots();
    this.updateCheckButton();

    // Auto-check when all slots filled
    if (this.assembled.length === wordLen) {
      setTimeout(() => this.checkAnswer(), 200);
    }
  }

  clearAssembled() {
    this.assembled = [];
    this.renderSlots();
    this.updateCheckButton();
    // Re-enable all tiles
    document.querySelectorAll('.letter-tile').forEach(t => {
      t.classList.remove('tile-used');
      t.disabled = false;
    });
  }

  updateCheckButton() {
    const btn = document.getElementById('build-check');
    if (btn) btn.disabled = this.assembled.length < (this.currentWord?.word.length || 1);
  }

  checkAnswer() {
    if (!this.currentWord) return;
    const attempt = this.assembled.join('').toLowerCase();
    const correct = this.currentWord.word.toLowerCase();
    const feedbackEl = document.getElementById('build-feedback');
    const slotsEl = document.getElementById('build-slots');

    if (attempt === correct) {
      this.eng.playSound('correct');
      this.eng.speakWord(this.currentWord.word);
      this.eng.tracker.record(this.currentWord.word, true);
      this.score.correct++;
      const xp = 20;
      this.score.xpEarned += xp;
      this.eng.addXP(xp);
      if (slotsEl) this.eng.flashFeedback(slotsEl, true);
      if (feedbackEl) {
        feedbackEl.textContent = `✅ "${correct.toUpperCase()}" — nice build!`;
        feedbackEl.className = 'builder-feedback feedback-correct';
      }
      this.eng.showXPPop(slotsEl, xp);
      setTimeout(() => this.nextWord(), 1200);
    } else {
      this.eng.playSound('wrong');
      this.eng.tracker.record(this.currentWord.word, false);
      this.score.wrong++;
      if (slotsEl) this.eng.flashFeedback(slotsEl, false);
      // Show which letters were right
      const feedback = attempt.split('').map((ch, i) =>
        ch === correct[i] ? `<span class="letter-right">${ch.toUpperCase()}</span>` :
                             `<span class="letter-wrong">${ch.toUpperCase()}</span>`
      ).join('');
      if (feedbackEl) {
        feedbackEl.innerHTML = `❌ You wrote: ${feedback} — try again!`;
        feedbackEl.className = 'builder-feedback feedback-wrong';
      }
      // Say the word again slowly
      setTimeout(() => this.eng.speakLetterByLetter(correct), 600);
      // Clear so they can retry
      setTimeout(() => {
        this.clearAssembled();
        if (feedbackEl) feedbackEl.classList.add('hidden');
      }, 2500);
    }
  }

  roundComplete() {
    const acc = Math.round((this.score.correct / this.score.total) * 100);
    this.score.coinsEarned = Math.floor(this.score.xpEarned / 5);
    if (acc >= 80 && this.eng.state.phonicsLevel < GAME_DATA.phonics.length) {
      this.eng.state.phonicsLevel++;
      this.eng.saveState();
    }
    this.eng.showRoundComplete(this.score, (action) => {
      if (action === 'next' || action === 'retry') this.start();
    });
  }
}

window.WordBuilder = WordBuilder;
