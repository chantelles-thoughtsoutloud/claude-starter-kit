// PHONICS DECODER
// Word shown with one or two blanks. Player picks the correct letter/blend/digraph.
// Reinforces letter-sound correspondence. Three options to avoid overwhelm.

class PhonicsDecoder {
  constructor(eng) {
    this.eng = eng;
    this.currentWord = null;
    this.currentBlank = null;
    this.score = { correct: 0, wrong: 0, total: 10, xpEarned: 0 };
    this.wordQueue = [];
    this.queueIndex = 0;
    this.answered = false;
  }

  getWords() {
    const lvl = Math.min(this.eng.state.phonicsLevel - 1, GAME_DATA.phonics.length - 1);
    const levelData = GAME_DATA.phonics[lvl];
    let words = [...levelData.words];
    if (lvl > 0) words = [...words, ...GAME_DATA.phonics[lvl - 1].words.slice(-4)];
    return this.eng.tracker.prioritise(words);
  }

  buildRound() {
    const all = this.getWords();
    this.wordQueue = [];
    for (let i = 0; i < 10; i++) this.wordQueue.push(all[i % all.length]);
    this.wordQueue = shuffle(this.wordQueue);
    this.score = { correct: 0, wrong: 0, total: 10, xpEarned: 0 };
    this.queueIndex = 0;
  }

  start() {
    this.buildRound();
    this.renderArena();
    this.nextWord();
  }

  renderArena() {
    const screen = document.getElementById('screen-phonics');
    screen.innerHTML = `
      <div class="game-hud">
        <button class="btn-icon" id="ph-back">← Lab</button>
        <div class="hud-info">
          <span id="ph-progress">1 / 10</span>
        </div>
        <div class="hud-info">⭐ <span id="ph-xp">0</span></div>
      </div>

      <div class="phonics-mission-label">
        <span id="ph-level-name">DECODE THE WORD</span>
      </div>

      <div class="phonics-word-area">
        <div class="phonics-hint" id="ph-hint">🐘</div>
        <div class="phonics-hint-text" id="ph-hint-text"></div>
        <div class="phonics-word" id="ph-word-display"></div>
        <button class="btn-small hear-btn" id="ph-hear">🔊 Hear it</button>
      </div>

      <div class="phonics-options" id="ph-options"></div>

      <div class="phonics-feedback hidden" id="ph-feedback"></div>

      <div class="phonics-progress-bar">
        <div class="phonics-progress-fill" id="ph-bar" style="width:0%"></div>
      </div>
    `;

    document.getElementById('ph-back').onclick = () => {
      this.eng.showScreen('screen-hub');
      renderHub();
    };
    document.getElementById('ph-hear').onclick = () => {
      if (this.currentWord) this.eng.speakWord(this.currentWord.word);
    };
  }

  nextWord() {
    if (this.queueIndex >= this.wordQueue.length) {
      this.roundComplete();
      return;
    }
    this.answered = false;
    this.currentWord = this.wordQueue[this.queueIndex++];

    // Update progress
    const prog = document.getElementById('ph-progress');
    if (prog) prog.textContent = `${this.queueIndex} / ${this.score.total}`;
    const bar = document.getElementById('ph-bar');
    if (bar) bar.style.width = ((this.queueIndex - 1) / this.score.total * 100) + '%';

    // Level name
    const lvl = Math.min(this.eng.state.phonicsLevel - 1, GAME_DATA.phonics.length - 1);
    const levelNameEl = document.getElementById('ph-level-name');
    if (levelNameEl) levelNameEl.textContent = `LEVEL ${this.eng.state.phonicsLevel}: ${GAME_DATA.phonics[lvl].name.toUpperCase()}`;

    // Hint
    const hintEl = document.getElementById('ph-hint');
    const hintTextEl = document.getElementById('ph-hint-text');
    if (hintEl) hintEl.textContent = this.currentWord.hint.split(' ')[0];
    if (hintTextEl) hintTextEl.textContent = this.currentWord.hint.replace(/^[\S]+\s/, '');

    // Hide feedback
    const fb = document.getElementById('ph-feedback');
    if (fb) { fb.textContent = ''; fb.classList.add('hidden'); }

    // Pick which position to blank (from the word's defined blank positions)
    const blankPositions = this.currentWord.blanks || [0];
    this.currentBlank = blankPositions[Math.floor(Math.random() * blankPositions.length)];

    // Render the word with blank
    this.renderWordDisplay();
    this.renderOptions();

    // Speak the word
    setTimeout(() => this.eng.speakWord(this.currentWord.word), 300);
  }

  renderWordDisplay() {
    const wordEl = document.getElementById('ph-word-display');
    if (!wordEl || !this.currentWord) return;
    const word = this.currentWord.word;
    const blankIdx = this.currentBlank;

    // Check if blanking a digraph (first 2 chars together: sh, ch, th, wh)
    const isDigraph = blankIdx === 0 && ['sh','ch','th','wh','ph'].some(d => word.startsWith(d));
    const blankLen = isDigraph ? 2 : 1;
    const blankChar = isDigraph ? word.slice(0, 2) : word[blankIdx];

    let html = '';
    let skip = false;
    for (let i = 0; i < word.length; i++) {
      if (skip) { skip = false; continue; }
      if (i === blankIdx) {
        html += `<span class="ph-blank" id="ph-blank-slot">${'_'.repeat(blankLen)}</span>`;
        if (isDigraph) skip = true;
      } else {
        html += `<span class="ph-letter">${word[i].toUpperCase()}</span>`;
      }
    }
    wordEl.innerHTML = html;

    // Store the answer
    this._answer = blankChar;
    this._isDigraph = isDigraph;
  }

  generateOptions() {
    const answer = this._answer;
    const lvl = Math.min(this.eng.state.phonicsLevel - 1, GAME_DATA.phonics.length - 1);
    const levelData = GAME_DATA.phonics[lvl];

    let optionPool = [];
    if (this._isDigraph || levelData.pattern === 'DIGRAPHS') {
      optionPool = [...GAME_DATA.distractors.digraphs];
    } else if (levelData.pattern === 'BLENDS') {
      optionPool = [...GAME_DATA.distractors.blends];
    } else {
      // Single letter — use vowels if answer is vowel, consonants otherwise
      const isVowel = 'aeiou'.includes(answer.toLowerCase());
      optionPool = isVowel ? [...GAME_DATA.distractors.vowels] : [...GAME_DATA.distractors.consonants];
    }

    // Remove the answer from pool, pick 2 distractors
    const distractors = shuffle(optionPool.filter(o => o !== answer)).slice(0, 2);
    return shuffle([answer, ...distractors]);
  }

  renderOptions() {
    const optEl = document.getElementById('ph-options');
    if (!optEl) return;
    optEl.innerHTML = '';
    const options = this.generateOptions();
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'ph-option pixel-border';
      btn.textContent = opt.toUpperCase();
      btn.onclick = () => this.selectOption(btn, opt);
      optEl.appendChild(btn);
    });
  }

  selectOption(btn, choice) {
    if (this.answered) return;
    this.answered = true;
    this.eng.playSound('click');

    const isCorrect = choice.toLowerCase() === this._answer.toLowerCase();
    const fbEl = document.getElementById('ph-feedback');
    const blankEl = document.getElementById('ph-blank-slot');

    // Disable all options
    document.querySelectorAll('.ph-option').forEach(b => b.disabled = true);

    if (isCorrect) {
      this.eng.playSound('correct');
      this.eng.speakWord(this.currentWord.word);
      this.eng.tracker.record(this.currentWord.word, true);
      this.score.correct++;
      const xp = 15;
      this.score.xpEarned += xp;
      this.eng.addXP(xp);
      btn.classList.add('ph-option-correct');
      if (blankEl) blankEl.textContent = choice.toUpperCase();
      if (fbEl) {
        fbEl.textContent = `✅ ${this.currentWord.word.toUpperCase()} — decoded!`;
        fbEl.className = 'phonics-feedback feedback-correct';
      }
      this.eng.showXPPop(btn, xp);
      setTimeout(() => this.nextWord(), 1100);
    } else {
      this.eng.playSound('wrong');
      this.eng.tracker.record(this.currentWord.word, false);
      this.score.wrong++;
      btn.classList.add('ph-option-wrong');
      // Show correct answer highlighted
      document.querySelectorAll('.ph-option').forEach(b => {
        if (b.textContent.toLowerCase() === this._answer.toLowerCase()) {
          b.classList.add('ph-option-correct');
        }
      });
      if (fbEl) {
        fbEl.textContent = `The missing part is "${this._answer.toUpperCase()}" — try to remember it!`;
        fbEl.className = 'phonics-feedback feedback-wrong';
      }
      setTimeout(() => this.eng.speakLetterByLetter(this.currentWord.word), 600);
      setTimeout(() => this.nextWord(), 2000);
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

window.PhonicsDecoder = PhonicsDecoder;
