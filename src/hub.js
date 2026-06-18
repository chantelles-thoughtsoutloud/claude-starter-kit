// Hub screen rendering and navigation

function getEchoMessage() {
  const state = engine.state;
  const acc = state.totalAttempts > 0 ? Math.round((state.totalCorrect / state.totalAttempts) * 100) : null;
  const msgs = [
    `Welcome back, Commander! Ready for your next mission?`,
    `Echo says: <strong>The more you practise, the stronger you get!</strong>`,
    `You've earned <strong>${state.coins} coins</strong> so far — great work!`,
    `Level ${state.level} Operative — keep pushing!`,
    `Remember: every expert was once a beginner. You've got this! 🐘`,
  ];
  if (acc !== null) {
    if (acc >= 90) msgs.unshift(`You're on fire — <strong>${acc}% accuracy</strong>! Echo is impressed!`);
    else if (acc >= 70) msgs.unshift(`<strong>${acc}% accuracy</strong> — solid work, keep it up!`);
    else msgs.unshift(`Echo says: <strong>Mistakes help you learn</strong> — keep going!`);
  }
  return msgs[Math.floor(Math.random() * msgs.length)];
}

function renderHub() {
  const state = engine.state;
  const xpPct = engine.getXPPercent();
  const lvl = state.level;

  const sightSetName = GAME_DATA.sightWords[Math.min(state.sightWordSet - 1, GAME_DATA.sightWords.length - 1)].label;
  const phonicsName = GAME_DATA.phonics[Math.min(state.phonicsLevel - 1, GAME_DATA.phonics.length - 1)].name;

  const hub = document.getElementById('screen-hub');
  hub.innerHTML = `
    <div class="hub-header">
      <div class="hub-title">ECHO'S WORKSHOP</div>
      <div class="hub-subtitle">LITERACY TRAINING HQ</div>
      <div class="hub-xp-bar-wrap">
        <span class="hub-xp-label">LVL ${lvl}</span>
        <div class="hub-xp-track">
          <div class="hub-xp-fill" id="hud-xp-bar" style="width:${xpPct}%"></div>
        </div>
        <span class="hub-level-badge">⭐ ${state.xp} XP</span>
      </div>
    </div>

    <div class="hub-stats">
      <span>🪙 <span>${state.coins}</span> coins</span>
      <span>🎮 <span>${state.gamesPlayed}</span> missions</span>
      <span>📅 <span>${state.streakDays}</span> day streak</span>
    </div>

    <div class="hub-echo-wrap">
      <div class="hub-echo-avatar">🐘</div>
      <div class="hub-echo-speech">${getEchoMessage()}</div>
    </div>

    <div class="hub-games-title">CHOOSE YOUR MISSION</div>

    <div class="hub-games-grid">
      <button class="game-card card-zapper" onclick="startZapper()">
        <div class="game-card-icon">⚡</div>
        <div class="game-card-title">WORD ZAPPER</div>
        <div class="game-card-desc">Spot and zap sight words before they escape!</div>
        <span class="game-card-badge badge-level">${sightSetName}</span>
      </button>

      <button class="game-card card-builder" onclick="startBuilder()">
        <div class="game-card-icon">🔧</div>
        <div class="game-card-title">WORD BUILDER</div>
        <div class="game-card-desc">Hear the word, assemble it letter by letter!</div>
        <span class="game-card-badge badge-level">${phonicsName}</span>
      </button>

      <button class="game-card card-phonics" onclick="startPhonics()">
        <div class="game-card-icon">🔬</div>
        <div class="game-card-title">PHONICS LAB</div>
        <div class="game-card-desc">Crack the code — find the missing letter!</div>
        <span class="game-card-badge badge-level">Level ${state.phonicsLevel}</span>
      </button>

      <button class="game-card card-sentence" onclick="startSentence()">
        <div class="game-card-icon">📡</div>
        <div class="game-card-title">SENTENCE HQ</div>
        <div class="game-card-desc">Unscramble the words to build a sentence!</div>
        <span class="game-card-badge badge-level">Stage ${state.sentenceLevel}</span>
      </button>
    </div>

    <div class="hub-footer">
      <button onclick="showProgress()">📊 View Progress</button>
      &nbsp;•&nbsp;
      <button onclick="confirmReset()">🔄 Reset</button>
    </div>
  `;

  engine.showScreen('screen-hub');
}

function showProgress() {
  const state = engine.state;
  const tracker = engine.tracker;

  // Calculate word accuracy stats
  let totalW = 0, totalC = 0;
  Object.values(tracker.data).forEach(d => {
    totalW += d.wrong;
    totalC += d.correct;
  });
  const overall = (totalC + totalW) > 0 ? Math.round(totalC / (totalC + totalW) * 100) : 0;

  const sightSetName = GAME_DATA.sightWords[Math.min(state.sightWordSet - 1, GAME_DATA.sightWords.length - 1)].label;
  const phonicsName = GAME_DATA.phonics[Math.min(state.phonicsLevel - 1, GAME_DATA.phonics.length - 1)].name;

  const sightPct = Math.round(((state.sightWordSet - 1) / GAME_DATA.sightWords.length) * 100);
  const phonicsPct = Math.round(((state.phonicsLevel - 1) / GAME_DATA.phonics.length) * 100);

  const screen = document.getElementById('screen-progress');
  screen.innerHTML = `
    <div class="game-hud">
      <button class="btn-icon" onclick="engine.showScreen('screen-hub'); renderHub()">← Lab</button>
      <span style="color:var(--accent2); font-weight:bold;">MISSION REPORT</span>
      <span></span>
    </div>
    <div style="padding: 20px 16px;">
      <div class="progress-title">🐘 Echo's Report Card</div>

      <div class="progress-section">
        <h3>OVERALL</h3>
        <div class="progress-item">
          <span class="progress-label">Accuracy</span>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${overall}%"></div></div>
          <span class="progress-pct">${overall}%</span>
        </div>
        <div class="progress-item">
          <span class="progress-label">Total XP</span>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${Math.min(100,(state.level-1)*20+engine.getXPPercent()/5)}%; background: linear-gradient(90deg, var(--gold), var(--red))"></div></div>
          <span class="progress-pct">Lvl ${state.level}</span>
        </div>
      </div>

      <div class="progress-section">
        <h3>SIGHT WORDS</h3>
        <div class="progress-item">
          <span class="progress-label">${sightSetName} set</span>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${sightPct}%; background:var(--red)"></div></div>
          <span class="progress-pct">Set ${state.sightWordSet}</span>
        </div>
      </div>

      <div class="progress-section">
        <h3>PHONICS</h3>
        <div class="progress-item">
          <span class="progress-label">${phonicsName}</span>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${phonicsPct}%; background:var(--purple)"></div></div>
          <span class="progress-pct">Level ${state.phonicsLevel}</span>
        </div>
      </div>

      <div class="progress-section">
        <h3>TRICKY WORDS (needs most practice)</h3>
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">
          ${Object.entries(tracker.data)
            .filter(([w,d]) => d.wrong > 0 && !w.startsWith('sentence_'))
            .sort(([,a],[,b]) => (b.wrong/(b.wrong+b.correct)) - (a.wrong/(a.wrong+a.correct)))
            .slice(0, 12)
            .map(([w,d]) => `<span style="background:var(--bg3);border:2px solid var(--red);padding:4px 10px;border-radius:3px;font-size:0.85rem;color:var(--text)">${w}</span>`)
            .join('') || '<span style="color:var(--text2); font-style:italic; font-size:0.85rem">No tricky words yet — keep playing!</span>'}
        </div>
      </div>

      <button class="btn-primary" style="width:100%; margin-top:8px" onclick="engine.showScreen('screen-hub'); renderHub()">
        BACK TO LAB ▶
      </button>
    </div>
  `;
  engine.showScreen('screen-progress');
}

function confirmReset() {
  if (confirm('Reset ALL progress? This cannot be undone.')) {
    localStorage.removeItem('echo_state');
    localStorage.removeItem('echo_word_tracker');
    location.reload();
  }
}

// Game launchers
function startZapper() {
  engine.state.gamesPlayed++;
  engine.saveState();
  engine.showScreen('screen-zapper');
  const game = new SightWordZapper(engine);
  game.start();
}

function startBuilder() {
  engine.state.gamesPlayed++;
  engine.saveState();
  engine.showScreen('screen-builder');
  const game = new WordBuilder(engine);
  game.start();
}

function startPhonics() {
  engine.state.gamesPlayed++;
  engine.saveState();
  engine.showScreen('screen-phonics');
  const game = new PhonicsDecoder(engine);
  game.start();
}

function startSentence() {
  engine.state.gamesPlayed++;
  engine.saveState();
  engine.showScreen('screen-sentence');
  const game = new SentenceBuilder(engine);
  game.start();
}

window.renderHub = renderHub;
window.showProgress = showProgress;
window.confirmReset = confirmReset;
window.startZapper = startZapper;
window.startBuilder = startBuilder;
window.startPhonics = startPhonics;
window.startSentence = startSentence;
