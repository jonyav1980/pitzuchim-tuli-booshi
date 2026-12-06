const mainQuestions = [
  { letter: "א", about: "תולי", question: "לאילו שתי מדינות טסה תולי לחצי שנה כדי למכור ציורי שמן?", answer: "אירלנד ואנגליה" },
  { letter: "א", about: "בושי", question: "איזה פרי ירוק בושי מעולם לא אכלה?", answer: "אבוקדו" },
  { letter: "ב", about: "תולי", question: "באיזה תחום עבדה תולי לפני שעברה לצילום?", answer: "ביטוח" },
  { letter: "ב", about: "בושי", question: "איזה חטיף בושי אוהבת לאכול עם חלב?", answer: "במבה אדומה" },
  { letter: "ד", about: "בושי", question: "איזה צעצוע מהילדות של בושי עדיין נמצא אצלה בבית?", answer: "דובי" },
  { letter: "ה", about: "בושי", question: "באיזה תחום יש לבושי שני תארים?", answer: "היסטוריה" },
  { letter: "ה", about: "שתיהן", question: "אל מי תולי ובושי הלכו לאיים, אחרי שאחיה הקטן הרביץ לאחיהן הקטן?", answer: "הדר מרום" },
  { letter: "ז", about: "בושי", question: "לכל הילדים של בושי יש שם שני, וגם לה. מהו השם השני של בשמת?", answer: "זהר" },
  { letter: "ח", about: "תולי", question: "כשאדם לא פתח לתולי את הדלת בזמן שמכרה ציורים, מאיפה היא נכנסה?", answer: "חלון" },
  { letter: "ח", about: "שתיהן", question: "מה תולי ובושי חלקו בבית לאורך שנות הילדות והנעורים?", answer: "חדר" },
  { letter: "ח", about: "שתיהן", question: "במוזיאון במילנו, תולי ובושי כבר חיפשו תירוץ לצאת בגלל המחיר. כמה התברר שעולה להיכנס באותו יום?", answer: "חינם" },
  { letter: "י", about: "שתיהן", question: "איך תולי ובושי אוהבות את הבמבה שלהן, עד שהשאירו אותה פתוחה בכוונה כל הלילה?", answer: "יבשה מאוד" },
  { letter: "מ", about: "תולי", question: "בסיום איזה אירוע תולי הציעה נישואין בשנת 2013?", answer: "מרתון תל אביב" },
  { letter: "מ", about: "בושי", question: "במה בושי השתמשה עד גיל חמש, והחזיקה כמה מהם?", answer: "מוצצים" },
  { letter: "נ", about: "בושי", question: "לאיזו עיר בושי טסה לגמרי לבד?", answer: "ניו יורק" },
  { letter: "ס", about: "תולי", question: "איזה דבר תולי מסוגלת להחזיר לבית מבולגן בתוך שניות?", answer: "סדר" },
  { letter: "ס", about: "שתיהן", question: "תולי ובושי הגיעו לאסוף את אבא משדה התעופה, ונעצרו בתור ״האדם המיליון״ שעבר. במה ביקשו מהן להשתתף?", answer: "סקר" },
  { letter: "ע", about: "תולי", question: "מי נולד בבריכת מים בזמן שאמא שלו ישנה, והעירו אותה כדי שתיקח אותו אליה?", answer: "עמרי" },
  { letter: "ע", about: "בושי", question: "באיזה גוף ציבורי בושי עובדת?", answer: "עירייה" },
  { letter: "פ", about: "תולי", question: "בשנת 2019 תולי נשאה תינוק עבור משפחה אחרת. באיזה תפקיד?", answer: "פונדקאית" },
  { letter: "פ", about: "תולי", question: "באיזה תחום תולי סיימה תואר ראשון ב-2025, אחרי כמעט עשור של התמדה?", answer: "פסיכולוגיה" },
  { letter: "צ", about: "תולי", question: "באיזה מקצוע תולי גורמת לאנשים להסתכל לכיוון שלה ולחייך?", answer: "צלמת" },
  { letter: "צ", about: "בושי", question: "איזו שפה בושי למדה באוניברסיטה עד דרגת פטור?", answer: "צרפתית" },
  { letter: "ת", about: "תולי", question: "איך קראו לחבר שתולי ״גנבה״ לבשמת?", answer: "תומר" },
  { letter: "ת", about: "בושי", question: "איך נקראים שני הילדים שבושי ילדה יחד בלידת בזק?", answer: "תאומים" }
].map((question, index) => ({ ...question, id: `main-${index}` }));

const extraQuestions = [
  { letter: "א", about: "בושי", question: "איזו ארוחה בושי אכלה על הבוקר, לפני שהגיעה לבית הספר?", answer: "ארוחה בשרית" },
  { letter: "ה", about: "בושי", question: "איך מכנים, בקריצה משפחתית, את הניסיונות של בושי לשכנע את כולם לשמור כיפור, פסח ולהפריד בין בשר לחלב?", answer: "הדתה" },
  { letter: "י", about: "בושי", question: "מה צבע העיניים של בושי?", answer: "ירוקות" },
  { letter: "מ", about: "תולי", question: "באיזו ״ממלכה״ תולי הייתה?", answer: "ממלכת המדבר" },
  { letter: "ש", about: "תולי", question: "באיזו אוזן תולי שומעת פחות טוב?", answer: "שמאל" },
  { letter: "ש", about: "בושי", question: "מה היה לבושי אקסטרה בגוף, עד שנעקרו ארבעה מהם?", answer: "שיניים" },
  { letter: "ת", about: "שתיהן", question: "באילו שני כינויים מכירים את תהילה ובשמת?", answer: "תולי ובושי" }
].map((question, index) => ({ ...question, id: `extra-${index}`, extra: true }));

const allQuestions = new Map([...mainQuestions, ...extraQuestions].map((question) => [question.id, question]));
const storageKey = "pitzuchim-tuli-booshi-v1";
const boardElement = document.querySelector("#game-board");
const questionOverlay = document.querySelector("#question-overlay");
const introOverlay = document.querySelector("#intro-overlay");
const hostOverlay = document.querySelector("#host-overlay");
const winnerOverlay = document.querySelector("#winner-overlay");
const timerElement = document.querySelector("#timer");
const toastElement = document.querySelector("#toast");

let toastTimeout;
let timerInterval;
let game = loadGame();

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function createNewGame() {
  const questions = shuffle(mainQuestions);
  return {
    tiles: questions.map((question, index) => ({
      q: index % 5,
      r: Math.floor(index / 5),
      questionId: question.id,
      owner: null,
      blocked: false
    })),
    extrasRemaining: shuffle(extraQuestions.map((question) => question.id)),
    currentTurn: Math.random() < 0.5 ? "tuli" : "bushi",
    selectedIndex: null,
    revealed: false,
    remainingSeconds: 20,
    timerRunning: false,
    winner: null,
    history: []
  };
}

function loadGame() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return createNewGame();
    const saved = JSON.parse(stored);
    if (!isValidGame(saved)) {
      showToast("השמירה הקודמת לא תקינה. נפתח משחק חדש.");
      return createNewGame();
    }
    return { ...saved, timerRunning: false };
  } catch (error) {
    console.error("Could not load the saved game:", error);
    showToast("לא הצלחנו לקרוא את השמירה בדפדפן. נפתח משחק חדש.");
    return createNewGame();
  }
}

function isValidGame(saved) {
  return saved
    && Array.isArray(saved.tiles)
    && saved.tiles.length === 25
    && Array.isArray(saved.extrasRemaining)
    && Array.isArray(saved.history)
    && saved.tiles.every((tile) => tile && allQuestions.has(tile.questionId));
}

function saveGame() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(game));
    document.querySelector("#save-status").textContent = "המשחק נשמר בדפדפן הזה";
  } catch (error) {
    console.error("Could not save the game:", error);
    document.querySelector("#save-status").textContent = "לא ניתן לשמור בדפדפן הזה";
    showToast("השמירה נכשלה. אפשר להמשיך לשחק, אבל מצב המשחק לא יישמר.");
  }
}

function snapshot() {
  return JSON.parse(JSON.stringify({
    tiles: game.tiles,
    extrasRemaining: game.extrasRemaining,
    currentTurn: game.currentTurn,
    selectedIndex: game.selectedIndex,
    revealed: game.revealed,
    remainingSeconds: game.remainingSeconds,
    winner: game.winner
  }));
}

function recordHistory() {
  game.history.push(snapshot());
  if (game.history.length > 40) game.history.shift();
}

function showToast(message) {
  if (!toastElement) return;
  toastElement.textContent = message;
  toastElement.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastElement.hidden = true;
  }, 4200);
}

function render() {
  renderBoard();
  renderStatus();
  renderQuestion();
  document.querySelector("#undo-button").disabled = game.history.length === 0;
  document.querySelector("#tuli-score").textContent = game.tiles.filter((tile) => tile.owner === "tuli").length;
  document.querySelector("#bushi-score").textContent = game.tiles.filter((tile) => tile.owner === "bushi").length;
  document.querySelector("#remaining-count").textContent = `${game.tiles.filter((tile) => !tile.owner && !tile.blocked).length} משושים פנויים`;
  document.querySelector("#tuli-progress").textContent = hasPath("tuli") ? "התחברו בין הצדדים!" : `${game.tiles.filter((tile) => tile.owner === "tuli").length} משושים`;
  document.querySelector("#bushi-progress").textContent = hasPath("bushi") ? "התחברו בין הצדדים!" : `${game.tiles.filter((tile) => tile.owner === "bushi").length} משושים`;
  document.querySelector("#tuli-card").classList.toggle("active-turn", game.currentTurn === "tuli" && !game.winner);
  document.querySelector("#bushi-card").classList.toggle("active-turn", game.currentTurn === "bushi" && !game.winner);
  saveGame();
  updateTimerDisplay();

  if (game.winner) {
    document.querySelector("#winner-title").textContent = game.winner === "tuli" ? "תולי ניצחו!" : "בושי ניצחו!";
    winnerOverlay.hidden = false;
  } else {
    winnerOverlay.hidden = true;
  }
}

function renderStatus() {
  const turnText = document.querySelector("#turn-text");
  const indicator = document.querySelector("#turn-indicator");
  indicator.classList.toggle("turn-tuli", game.currentTurn === "tuli");
  indicator.classList.toggle("turn-bushi", game.currentTurn === "bushi");
  turnText.textContent = game.winner
    ? "המשחק הסתיים — כל הכבוד!"
    : `התור של ${game.currentTurn === "tuli" ? "תולי" : "בושי"}`;
}

function renderBoard() {
  const tilePath = "M 0 -29 L 17 -19 L 17 -5 L 33 5 L 33 21 L 19 29 L -19 29 L -33 21 L -33 5 L -17 -5 L -17 -19 Z";
  const tiles = game.tiles.map((tile, index) => {
    const question = allQuestions.get(tile.questionId);
    const centerX = 69 + tile.q * 63;
    const centerY = 43 + tile.r * 52 + ((tile.q + 1) % 2) * 26;
    const classes = ["tile"];
    if (tile.owner) classes.push(`tile-owner-${tile.owner}`);
    if (tile.blocked) classes.push("tile-blocked");
    if (game.selectedIndex === index) classes.push("tile-selected");
    const letter = tile.blocked ? "×" : question.letter;
    const label = tile.blocked
      ? "משושה חסום"
      : `${question.letter}, שאלה ${index + 1}${tile.owner ? `, תפוס על ידי ${tile.owner === "tuli" ? "תולי" : "בושי"}` : ""}`;
    return `<g class="${classes.join(" ")}" data-index="${index}" role="button" tabindex="${tile.owner || tile.blocked || game.winner ? "-1" : "0"}" aria-label="${escapeHtml(label)}" aria-disabled="${Boolean(tile.owner || tile.blocked || game.winner)}" transform="translate(${centerX} ${centerY})">
      <path class="tile-shape" d="${tilePath}"></path>
      <text class="tile-letter" x="0" y="1">${escapeHtml(letter)}</text>
    </g>`;
  }).join("");

  boardElement.innerHTML = `
    <path class="board-purple-frame" d="M52 50 L52 64 L36 74 L36 90 L50 98 L52 102 L52 116 L36 126 L36 142 L50 150 L52 154 L52 168 L36 178 L36 194 L50 202 L52 206 L52 220 L36 230 L36 246 L50 254 L52 258 L52 272 L36 282 L36 298 L50 306 M338 50 L338 64 L354 74 L354 90 L340 98 L338 102 L338 116 L354 126 L354 142 L340 150 L338 154 L338 168 L354 178 L354 194 L340 202 L338 206 L338 220 L354 230 L354 246 L340 254 L338 258 L338 272 L354 282 L354 298 L340 306"></path>
    <path class="board-white-edge board-white-edge-top" d="M52 50 L69 40 L86 50 L115 24 L132 14 L149 24 L178 50 L195 40 L212 50 L241 24 L258 14 L275 24 L304 50 L321 40 L338 50"></path>
    <path class="board-white-edge board-white-edge-bottom" d="M50 306 L88 306 L113 280 L132 280 L151 280 L176 306 L195 306 L214 306 L239 280 L258 280 L277 280 L302 306 L321 306 L340 306"></path>
    ${tiles}`;
}

function renderQuestion() {
  const selectedTile = game.selectedIndex === null ? null : game.tiles[game.selectedIndex];
  const question = selectedTile ? allQuestions.get(selectedTile.questionId) : null;
  questionOverlay.hidden = !question;
  if (!question) return;

  document.querySelector("#question-letter").textContent = question.letter;
  document.querySelector("#question-about").textContent = `שאלה ${question.about}`;
  document.querySelector("#question-title").textContent = question.question;
  document.querySelector("#answer-text").textContent = question.answer;
  document.querySelector("#answer-box").hidden = !game.revealed;
  document.querySelector("#question-actions").hidden = game.revealed;
  document.querySelector("#result-actions").hidden = !game.revealed;
  document.querySelector("#timer-start-button").disabled = game.timerRunning;
  document.querySelector("#timer-start-button").textContent = game.timerRunning ? "השעון פועל" : "הפעלת שעון 20 שניות";
  document.querySelector("#add-time-button").textContent = `+10 שניות לקבוצה השנייה (${game.currentTurn === "tuli" ? "בושי" : "תולי"})`;
}

function updateTimerDisplay() {
  const value = document.querySelector("#timer-value");
  if (!value) return;
  value.textContent = game.remainingSeconds;
  timerElement.classList.toggle("timer-low", game.remainingSeconds <= 5 && game.remainingSeconds > 0);
}

function selectTile(index) {
  const tile = game.tiles[index];
  if (!tile || tile.owner || tile.blocked || game.winner) return;
  stopTimer();
  game.selectedIndex = index;
  game.revealed = false;
  game.remainingSeconds = 20;
  render();
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = undefined;
  game.timerRunning = false;
}

function startTimer() {
  if (game.selectedIndex === null || game.revealed || game.timerRunning) return;
  if (game.remainingSeconds <= 0) game.remainingSeconds = 20;
  game.timerRunning = true;
  render();
  timerInterval = setInterval(() => {
    game.remainingSeconds = Math.max(0, game.remainingSeconds - 1);
    if (game.remainingSeconds === 0) stopTimer();
    render();
  }, 1000);
}

function addTenSeconds() {
  if (game.selectedIndex === null || game.revealed) return;
  game.remainingSeconds += 10;
  if (game.remainingSeconds > 99) game.remainingSeconds = 99;
  if (!game.timerRunning) startTimer();
  render();
}

function revealAnswer() {
  if (game.selectedIndex === null) return;
  stopTimer();
  game.revealed = true;
  render();
}

function resolveQuestion(team) {
  if (game.selectedIndex === null || !game.revealed) return;
  recordHistory();
  game.tiles[game.selectedIndex].owner = team;
  game.tiles[game.selectedIndex].blocked = false;
  finishTurn();
  game.winner = hasPath("tuli") ? "tuli" : hasPath("bushi") ? "bushi" : null;
  render();
}

function replaceWithExtraQuestion() {
  if (game.selectedIndex === null || !game.revealed) return;
  recordHistory();
  const tile = game.tiles[game.selectedIndex];
  const nextQuestionId = game.extrasRemaining.shift();
  if (nextQuestionId) {
    tile.questionId = nextQuestionId;
    tile.owner = null;
    tile.blocked = false;
    showToast("השאלה והאות הוחלפו. אפשר לשאול את שתי הקבוצות.");
  } else {
    tile.blocked = true;
    showToast("נגמרו שאלות ההחלפה — המשושה נחסם.");
  }
  finishTurn();
  render();
}

function skipQuestion() {
  if (game.selectedIndex === null) return;
  recordHistory();
  finishTurn();
  render();
}

function finishTurn() {
  stopTimer();
  game.selectedIndex = null;
  game.revealed = false;
  game.remainingSeconds = 20;
  game.currentTurn = game.currentTurn === "tuli" ? "bushi" : "tuli";
}

function undoMove() {
  if (!game.history.length) return;
  stopTimer();
  const previous = game.history.pop();
  game = { ...game, ...previous, timerRunning: false };
  winnerOverlay.hidden = true;
  render();
}

function closeQuestion() {
  stopTimer();
  game.selectedIndex = null;
  game.revealed = false;
  game.remainingSeconds = 20;
  render();
}

function hasPath(team) {
  const owned = new Set(
    game.tiles
      .filter((tile) => tile.owner === team)
      .map((tile) => `${tile.q},${tile.r}`)
  );
  const starts = team === "tuli"
    ? game.tiles.filter((tile) => tile.q === 0 && tile.owner === team)
    : game.tiles.filter((tile) => tile.r === 0 && tile.owner === team);
  const queue = [...starts];
  const visited = new Set();
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]];

  while (queue.length) {
    const tile = queue.shift();
    const key = `${tile.q},${tile.r}`;
    if (visited.has(key)) continue;
    visited.add(key);
    if (team === "tuli" ? tile.q === 4 : tile.r === 4) return true;
    for (const [qStep, rStep] of directions) {
      const neighborKey = `${tile.q + qStep},${tile.r + rStep}`;
      if (!owned.has(neighborKey) || visited.has(neighborKey)) continue;
      const neighbor = game.tiles.find((candidate) => `${candidate.q},${candidate.r}` === neighborKey);
      if (neighbor) queue.push(neighbor);
    }
  }
  return false;
}

function openHostPanel() {
  const items = [...mainQuestions, ...extraQuestions].map((question) => `
    <article class="answer-item">
      <div class="answer-item-header">
        <span>אות ${escapeHtml(question.letter)} · ${escapeHtml(question.about)}</span>
        ${question.extra ? '<span class="extra-badge">שאלת החלפה</span>' : ""}
      </div>
      <p>${escapeHtml(question.question)}</p>
      <strong>${escapeHtml(question.answer)}</strong>
    </article>`).join("");
  document.querySelector("#answer-list").innerHTML = items;
  hostOverlay.hidden = false;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function startNewGame() {
  const confirmed = window.confirm("להתחיל משחק חדש? המשחק הנוכחי יימחק.");
  if (!confirmed) return;
  stopTimer();
  game = createNewGame();
  questionOverlay.hidden = true;
  hostOverlay.hidden = true;
  winnerOverlay.hidden = true;
  render();
}

boardElement.addEventListener("click", (event) => {
  const tileElement = event.target.closest(".tile");
  if (tileElement) selectTile(Number(tileElement.dataset.index));
});

boardElement.addEventListener("keydown", (event) => {
  const tileElement = event.target.closest(".tile");
  if (!tileElement || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  selectTile(Number(tileElement.dataset.index));
});

document.querySelector("#enter-game-button").addEventListener("click", async () => {
  introOverlay.hidden = true;
  if (!document.fullscreenElement) {
    try {
      await document.documentElement.requestFullscreen();
    } catch (error) {
      console.warn("Fullscreen is unavailable:", error);
    }
  }
});
document.querySelector("#fullscreen-button").addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (error) {
    console.error("Could not change fullscreen mode:", error);
    showToast("לא ניתן להפעיל מסך מלא בדפדפן הזה.");
  }
});
document.querySelector("#host-button").addEventListener("click", openHostPanel);
document.querySelector("#close-host-button").addEventListener("click", () => { hostOverlay.hidden = true; });
document.querySelector("#close-question-button").addEventListener("click", closeQuestion);
document.querySelector("#reveal-button").addEventListener("click", revealAnswer);
document.querySelector("#skip-button").addEventListener("click", skipQuestion);
document.querySelector("#tuli-correct-button").addEventListener("click", () => resolveQuestion("tuli"));
document.querySelector("#bushi-correct-button").addEventListener("click", () => resolveQuestion("bushi"));
document.querySelector("#unknown-button").addEventListener("click", replaceWithExtraQuestion);
document.querySelector("#timer-start-button").addEventListener("click", startTimer);
document.querySelector("#add-time-button").addEventListener("click", addTenSeconds);
document.querySelector("#undo-button").addEventListener("click", undoMove);
document.querySelector("#new-game-button").addEventListener("click", startNewGame);
document.querySelector("#winner-new-game-button").addEventListener("click", startNewGame);
document.querySelector("#winner-undo-button").addEventListener("click", undoMove);

introOverlay.hidden = false;
render();
