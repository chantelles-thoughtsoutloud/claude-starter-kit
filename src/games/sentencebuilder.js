// SENTENCE BUILDER
// Tap scrambled word tiles in the correct order to build a sentence.
// Targets sentence structure, word order, and sight word recognition in context.

class SentenceBuilder {
  constructor(eng) {
    this.eng = eng;
    this.current = null;
    this.built = [];
    this.score = { correct: 0, wrong: 0, total: 8, xpEarned: 0 };
    this.queue = [];
    this.queueIndex = 0;
    this.attempts = 0;
  }

  getSentences() {
    const lvl = this.eng.state.sentenceLevel;
    const filtered = GAME_DATA.sentences.filter(s => s.level <= lvl);
    return shuffle(filtered).slice(0, 8);
  }

  buildRound() {
    this.queue = this.getSentences();
    this.score = { correct: 0, wrong: 0, total: this.queue.length, xpEarned: 0 };
    this.queueIndex = 0;
  }

  start() {
    this.buildRound();
    this.renderArena();
    this.nextSentence();
  }

  renderArena() {
    const screen = document.getElementById('screen-sentence');
    screen.innerHTML = `
      <div class="game-hud">
        <button class="btn-icon" id="sent-back">← Lab</button>
        <div class="hud-info"><span id="sent-progress">1 / ${this.score.total}</span></div>
        <div class="hud-info">⭐ <span id="sent-xp">0</span></div>
      </div>

      <div class="sentence-instructions">
        <p>TAP THE WORDS IN THE RIGHT ORDER</p>
      </div>

      <div class="sentence-built-area">
        <div class="sentence-built" id="sent-built">
          <span class="built-placeholder">Tap words below to build your sentence...</span>
        </div>
        <button class="btn-small undo-btn" id="sent-undo">↩ Undo</button>
      </div>

      <div class="sentence-tiles-area" id="sent-tiles"></div>

      <div class="sentence-actions">
        <button class="btn-secondary" id="sent-clear">🗑️ Clear</button>
        <button class="btn-primary" id="sent-check" disabled>✅ Check!</button>
      </div>

      <div class="sentence-feedback hidden" id="sent-feedback"></div>

      <div class="sentence-hear">
        <button class="btn-small hear-btn" id="sent-hear-tip">💡 Hear the sentence read aloud</button>
      </div>
    `;

    document.getElementById('sent-back').onclick = () => {
      this.eng.showScreen('screen-hub');
      renderHub();
    };
    document.getElementById('sent-clear').onclick = () => this.clearBuilt();
    document.getElementById('sent-undo').onclick = () => this.undoLast();
    document.getElementById('sent-check').onclick = () => this.checkAnswer();
    document.getElementById('sent-hear-tip').onclick = () => {
      if (this.current) this.eng.speak(this.current.answer, 0.8);
    };
  }

  nextSentence() {
    if (this.queueIndex >= this.queue.length) {
      this.roundComplete();
      return;
    }
    this.current = this.queue[this.queueIndex++];
    this.built = [];
    this.attempts = 0;

    const prog = document.getElementById('sent-progress');
    if (prog) prog.textContent = `${this.queueIndex} / ${this.score.total}`;

    const fb = document.getElementById('sent-feedback');
    if (fb) { fb.textContent = ''; fb.classList.add('hidden'); }

    this.renderBuilt();
    this.renderTiles();
    this.updateCheckBtn();
  }

  renderBuilt() {
    const builtEl = document.getElementById('sent-built');
    if (!builtEl) return;
    if (this.built.length === 0) {
      builtEl.innerHTML = '<span class="built-placeholder">Tap words below to build your sentence...</span>';
    } else {
      builtEl.innerHTML = this.built.map((w, i) =>
        `<span class="built-word pixel-border" data-idx="${i}">${w}</span>`
      ).join(' ');
    }
  }

  renderTiles() {
    const tilesEl = document.getElementById('sent-tiles');
    if (!tilesEl || !this.current) return;
    tilesEl.innerHTML = '';
    const shuffled = shuffle([...this.current.words]);
    shuffled.forEach((word, i) => {
      const tile = document.createElement('button');
      tile.className = 'word-tile pixel-border';
      tile.textContent = word;
      tile.dataset.word = word;
      tile.dataset.tileIdx = i;
      tile.onclick = () => this.addWord(tile, word);
      tilesEl.appendChild(tile);
    });
  }

  addWord(tileEl, word) {
    if (tileEl.disabled) return;
    this.built.push(word);
    tileEl.classList.add('tile-used');
    tileEl.disabled = true;
    this.eng.playSound('click');
    this.renderBuilt();
    this.updateCheckBtn();
  }

  undoLast() {
    if (this.built.length === 0) return;
    const removed = this.built.pop();
    // Re-enable the tile with this word that was most recently used
    const tiles = document.querySelectorAll('.word-tile');
    for (let i = tiles.length - 1; i >= 0; i--) {
      if (tiles[i].dataset.word === removed && tiles[i].disabled) {
        tiles[i].disabled = false;
        tiles[i].classList.remove('tile-used');
        break;
      }
    }
    this.renderBuilt();
    this.updateCheckBtn();
  }

  clearBuilt() {
    this.built = [];
    document.querySelectorAll('.word-tile').forEach(t => {
      t.disabled = false;
      t.classList.remove('tile-used');
    });
    this.renderBuilt();
    this.updateCheckBtn();
    const fb = document.getElementById('sent-feedback');
    if (fb) fb.classList.add('hidden');
  }

  updateCheckBtn() {
    const btn = document.getElementById('sent-check');
    if (btn) btn.disabled = this.built.length === 0;
  }

  checkAnswer() {
    if (!this.current) return;
    const attempt = this.built.join(' ');
    const correct = this.current.answer;
    const fbEl = document.getElementById('sent-feedback');
    const builtEl = document.getElementById('sent-built');

    // Flexible check: ignore capitalisation and trailing punctuation
    const normalise = s => s.toLowerCase().replace(/[.!?]$/, '').trim();

    if (normalise(attempt) === normalise(correct)) {
      this.eng.playSound('correct');
      this.eng.speak(correct, 0.85);
      this.score.correct++;
      const xp = 25;
      this.score.xpEarned += xp;
      this.eng.addXP(xp);
      this.eng.tracker.record('sentence_' + this.queueIndex, true);
      if (builtEl) this.eng.flashFeedback(builtEl, true);
      if (fbEl) {
        fbEl.innerHTML = `✅ <strong>Perfect sentence!</strong>`;
        fbEl.className = 'sentence-feedback feedback-correct';
      }
      this.eng.showXPPop(builtEl, xp);
      setTimeout(() => this.nextSentence(), 1400);
    } else {
      this.attempts++;
      this.eng.playSound('wrong');
      if (builtEl) this.eng.flashFeedback(builtEl, false);

      if (this.attempts >= 2) {
        // Show the answer after 2 wrong attempts
        this.eng.tracker.record('sentence_' + this.queueIndex, false);
        this.score.wrong++;
        if (fbEl) {
          fbEl.innerHTML = `The correct order is:<br><strong>"${correct}"</strong>`;
          fbEl.className = 'sentence-feedback feedback-wrong';
        }
        this.eng.speak(correct, 0.8);
        setTimeout(() => {
          this.clearBuilt();
          if (fbEl) fbEl.classList.add('hidden');
          this.nextSentence();
        }, 2500);
      } else {
        if (fbEl) {
          fbEl.innerHTML = `❌ Not quite — try again! (${2 - this.attempts} hint left)`;
          fbEl.className = 'sentence-feedback feedback-wrong';
        }
        this.eng.speak("Try again", 0.85);
        setTimeout(() => this.clearBuilt(), 1200);
      }
    }
  }

  roundComplete() {
    this.score.coinsEarned = Math.floor(this.score.xpEarned / 5);
    const acc = Math.round((this.score.correct / this.score.total) * 100);
    if (acc >= 70 && this.eng.state.sentenceLevel < 3) {
      this.eng.state.sentenceLevel++;
      this.eng.saveState();
    }
    this.eng.showRoundComplete(this.score, (action) => {
      if (action === 'next' || action === 'retry') this.start();
    });
  }
}

window.SentenceBuilder = SentenceBuilder;
