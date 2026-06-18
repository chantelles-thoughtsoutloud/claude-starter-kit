// Word lists sequenced by Orton-Gillingham structured literacy principles.
// Phonics levels go from simplest (CVC) to complex vowel teams.
// Sight words follow Dolch high-frequency order.

const GAME_DATA = {

  phonics: [
    {
      level: 1,
      name: "Short Vowels",
      description: "Simple 3-letter words",
      pattern: "CVC",
      words: [
        { word: "cat",  hint: "🐱 a furry pet",         blanks: [2] },
        { word: "dog",  hint: "🐕 best friend",          blanks: [1] },
        { word: "hat",  hint: "🎩 you wear it",          blanks: [0] },
        { word: "sit",  hint: "💺 take a seat",          blanks: [2] },
        { word: "run",  hint: "🏃 move fast",            blanks: [1] },
        { word: "hop",  hint: "🐸 jump on one leg",      blanks: [2] },
        { word: "bed",  hint: "🛏️ sleep here",           blanks: [1] },
        { word: "cup",  hint: "☕ holds a drink",        blanks: [0] },
        { word: "bug",  hint: "🐛 tiny creature",        blanks: [2] },
        { word: "lip",  hint: "💋 part of your mouth",   blanks: [1] },
        { word: "fin",  hint: "🐟 a fish's wing",        blanks: [0] },
        { word: "mud",  hint: "💧 wet dirt",             blanks: [1] },
        { word: "log",  hint: "🪵 a big stick",          blanks: [2] },
        { word: "jet",  hint: "✈️ a fast plane",         blanks: [1] },
        { word: "web",  hint: "🕷️ spider's home",       blanks: [0] },
      ]
    },
    {
      level: 2,
      name: "Blends",
      description: "Two consonants together",
      pattern: "BLENDS",
      words: [
        { word: "flat",  hint: "📄 not bumpy",          blanks: [1] },
        { word: "slip",  hint: "🧊 slide on ice",       blanks: [0] },
        { word: "drop",  hint: "💧 a tiny bit of water",blanks: [2] },
        { word: "bump",  hint: "⛰️ a lump on the road", blanks: [3] },
        { word: "rest",  hint: "😴 take a break",       blanks: [2] },
        { word: "camp",  hint: "⛺ sleep outdoors",      blanks: [3] },
        { word: "frog",  hint: "🐸 green jumper",       blanks: [1] },
        { word: "glad",  hint: "😊 feeling happy",      blanks: [0] },
        { word: "drip",  hint: "🚿 water falling slow", blanks: [2] },
        { word: "clap",  hint: "👏 hit hands together", blanks: [1] },
        { word: "spin",  hint: "🌀 go round and round", blanks: [2] },
        { word: "grip",  hint: "✊ hold on tight",      blanks: [0] },
        { word: "step",  hint: "👟 one foot forward",   blanks: [2] },
        { word: "crab",  hint: "🦀 sideways walker",    blanks: [3] },
        { word: "sled",  hint: "🛷 slides on snow",     blanks: [1] },
      ]
    },
    {
      level: 3,
      name: "Digraphs",
      description: "Two letters, one sound",
      pattern: "DIGRAPHS",
      words: [
        { word: "ship",  hint: "🚢 sails on the sea",    blanks: [0] },
        { word: "chip",  hint: "🍟 crispy snack",        blanks: [2] },
        { word: "thin",  hint: "📏 not thick",           blanks: [0] },
        { word: "when",  hint: "🕐 at what time?",       blanks: [0] },
        { word: "that",  hint: "👆 pointing at it",      blanks: [2] },
        { word: "shop",  hint: "🏪 buy things here",     blanks: [1] },
        { word: "fish",  hint: "🐟 swims in water",      blanks: [3] },
        { word: "math",  hint: "🔢 numbers class",       blanks: [3] },
        { word: "chat",  hint: "💬 talking to someone",  blanks: [1] },
        { word: "with",  hint: "🤝 together",            blanks: [2] },
        { word: "rush",  hint: "⚡ move very fast",      blanks: [2] },
        { word: "much",  hint: "💰 a large amount",      blanks: [2] },
        { word: "this",  hint: "☝️ right here",          blanks: [1] },
        { word: "then",  hint: "⏩ after that",          blanks: [2] },
        { word: "which", hint: "❓ choose one",          blanks: [0] },
      ]
    },
    {
      level: 4,
      name: "Silent E",
      description: "The 'magic e' makes vowels say their name",
      pattern: "VCe",
      words: [
        { word: "cake",  hint: "🎂 birthday treat",      blanks: [1] },
        { word: "bike",  hint: "🚲 two wheels",          blanks: [2] },
        { word: "home",  hint: "🏠 where you live",      blanks: [1] },
        { word: "cute",  hint: "🐣 adorable",            blanks: [1] },
        { word: "made",  hint: "🔨 created",             blanks: [2] },
        { word: "ride",  hint: "🎢 get on and go",       blanks: [2] },
        { word: "nose",  hint: "👃 you smell with it",   blanks: [2] },
        { word: "cube",  hint: "📦 a 3D square",         blanks: [1] },
        { word: "kite",  hint: "🪁 flies in the sky",   blanks: [2] },
        { word: "bone",  hint: "🦴 dogs love this",      blanks: [2] },
        { word: "fame",  hint: "⭐ being well known",    blanks: [1] },
        { word: "hive",  hint: "🐝 where bees live",     blanks: [2] },
        { word: "robe",  hint: "🥋 long loose coat",     blanks: [1] },
        { word: "pine",  hint: "🌲 a type of tree",      blanks: [2] },
        { word: "late",  hint: "⏰ not on time",         blanks: [1] },
      ]
    },
    {
      level: 5,
      name: "Vowel Teams",
      description: "Two vowels working together",
      pattern: "VOWEL TEAMS",
      words: [
        { word: "rain",  hint: "🌧️ falls from clouds",  blanks: [1] },
        { word: "feet",  hint: "🦶 at the end of legs",  blanks: [1] },
        { word: "boat",  hint: "⛵ floats on water",     blanks: [2] },
        { word: "snow",  hint: "❄️ cold white flakes",  blanks: [2] },
        { word: "day",   hint: "☀️ not night",           blanks: [1] },
        { word: "see",   hint: "👀 use your eyes",       blanks: [1] },
        { word: "road",  hint: "🛣️ you drive on it",    blanks: [2] },
        { word: "low",   hint: "📉 not high",            blanks: [1] },
        { word: "play",  hint: "🎮 have fun",            blanks: [2] },
        { word: "tree",  hint: "🌳 tall plant",          blanks: [1] },
        { word: "coat",  hint: "🧥 keep warm",           blanks: [2] },
        { word: "show",  hint: "📺 a TV program",        blanks: [2] },
        { word: "paid",  hint: "💰 gave money",          blanks: [1] },
        { word: "seed",  hint: "🌱 plant it to grow",    blanks: [1] },
        { word: "row",   hint: "🚣 paddles a boat",      blanks: [1] },
      ]
    }
  ],

  sightWords: [
    { set: 1, label: "Recruit",    words: ["the","and","a","to","said","in","he","I","of","it"] },
    { set: 2, label: "Trooper",    words: ["is","you","that","was","for","on","are","with","his","they"] },
    { set: 3, label: "Sergeant",   words: ["at","be","this","have","from","or","had","by","we","not"] },
    { set: 4, label: "Lieutenant", words: ["but","were","she","do","an","all","when","there","can","your"] },
    { set: 5, label: "Captain",    words: ["what","so","if","up","about","who","get","which","go","me"] },
    { set: 6, label: "Commander",  words: ["him","one","see","two","her","like","some","out","come","then"] },
    { set: 7, label: "General",    words: ["little","over","into","just","because","know","year","good","any","my"] },
  ],

  // Sentences for sentence builder game — simple, age-appropriate
  sentences: [
    { level: 1, words: ["The", "cat", "sat", "on", "the", "mat"], answer: "The cat sat on the mat" },
    { level: 1, words: ["I", "can", "run", "fast"], answer: "I can run fast" },
    { level: 1, words: ["He", "hit", "the", "ball"], answer: "He hit the ball" },
    { level: 1, words: ["The", "dog", "is", "big"], answer: "The dog is big" },
    { level: 1, words: ["She", "can", "see", "me"], answer: "She can see me" },
    { level: 2, words: ["The", "frog", "jumped", "into", "the", "pond"], answer: "The frog jumped into the pond" },
    { level: 2, words: ["We", "played", "in", "the", "park", "today"], answer: "We played in the park today" },
    { level: 2, words: ["A", "big", "ship", "sailed", "out", "to", "sea"], answer: "A big ship sailed out to sea" },
    { level: 2, words: ["My", "bike", "has", "two", "flat", "tires"], answer: "My bike has two flat tires" },
    { level: 3, words: ["The", "robot", "found", "a", "secret", "map"], answer: "The robot found a secret map" },
    { level: 3, words: ["Echo", "built", "an", "amazing", "invention"], answer: "Echo built an amazing invention" },
    { level: 3, words: ["We", "need", "to", "decode", "the", "message", "fast"], answer: "We need to decode the message fast" },
  ],

  // Letter distractors per phonics level for fill-in-the-blank
  distractors: {
    vowels: ["a","e","i","o","u"],
    consonants: ["b","c","d","f","g","h","j","k","l","m","n","p","r","s","t","v","w","x","y","z"],
    blends: ["bl","cl","fl","gl","pl","sl","br","cr","dr","fr","gr","pr","tr","sk","sp","st","sw"],
    digraphs: ["sh","ch","th","wh","ph","ng","ck"],
  }
};

// Spaced repetition: track word difficulty per student
class WordTracker {
  constructor() {
    this.data = JSON.parse(localStorage.getItem('echo_word_tracker') || '{}');
  }

  record(word, correct) {
    if (!this.data[word]) this.data[word] = { correct: 0, wrong: 0, lastSeen: 0 };
    if (correct) this.data[word].correct++;
    else this.data[word].wrong++;
    this.data[word].lastSeen = Date.now();
    this.save();
  }

  getDifficulty(word) {
    const d = this.data[word];
    if (!d) return 1;
    const total = d.correct + d.wrong;
    if (total === 0) return 1;
    return d.wrong / total; // higher = harder for this student
  }

  // Returns words sorted: ones he got wrong most recently first
  prioritise(wordList) {
    return [...wordList].sort((a, b) => {
      const da = this.getDifficulty(a.word || a);
      const db = this.getDifficulty(b.word || b);
      return db - da;
    });
  }

  save() {
    localStorage.setItem('echo_word_tracker', JSON.stringify(this.data));
  }
}

window.GAME_DATA = GAME_DATA;
window.WordTracker = WordTracker;
