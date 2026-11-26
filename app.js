// Application State
const state = {
  currentVariantKey: null,
  currentMode: 'practice', // 'practice' or 'exam'
  currentIndex: 0,
  userAnswers: {}, // { questionId: 'A' }
  timer: null,
  secondsRemaining: 60 * 60, // 60 minutes for exam
  secondsSpent: 0,
  startTime: null,
  reviewFilter: 'all'
};

// DOM Elements
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initHomeScreen();
  loadSavedStats();
});

// Home Screen Setup
function initHomeScreen() {
  const modePracticeBtn = document.getElementById('mode-practice-btn');
  const modeExamBtn = document.getElementById('mode-exam-btn');

  modePracticeBtn.addEventListener('click', () => setMode('practice'));
  modeExamBtn.addEventListener('click', () => setMode('exam'));

  document.getElementById('card-variant-1').addEventListener('click', () => startQuiz('variant1'));
  document.getElementById('card-variant-2').addEventListener('click', () => startQuiz('variant2'));
}

function setMode(mode) {
  state.currentMode = mode;
  document.getElementById('mode-practice-btn').classList.toggle('active', mode === 'practice');
  document.getElementById('mode-exam-btn').classList.toggle('active', mode === 'exam');
}

function loadSavedStats() {
  const raw = localStorage.getItem('qq_quiz_stats');
  if (!raw) return;
  try {
    const stats = JSON.parse(raw);
    const container = document.getElementById('last-results-container');
    if (container && stats.totalTests > 0) {
      container.style.display = 'block';
      document.getElementById('stat-total-tests').innerText = stats.totalTests;
      document.getElementById('stat-best-score').innerText = stats.bestScore + '%';
      document.getElementById('stat-avg-score').innerText = Math.round(stats.avgScore) + '%';
    }
  } catch (e) {
    console.error(e);
  }
}

function saveQuizResult(scorePercent) {
  let stats = { totalTests: 0, bestScore: 0, avgScore: 0, totalPercentSum: 0 };
  const raw = localStorage.getItem('qq_quiz_stats');
  if (raw) {
    try { stats = JSON.parse(raw); } catch (e) {}
  }
  stats.totalTests += 1;
  stats.bestScore = Math.max(stats.bestScore, scorePercent);
  stats.totalPercentSum = (stats.totalPercentSum || 0) + scorePercent;
  stats.avgScore = stats.totalPercentSum / stats.totalTests;
  localStorage.setItem('qq_quiz_stats', JSON.stringify(stats));
}

// Start Quiz
function startQuiz(variantKey) {
  state.currentVariantKey = variantKey;
  state.currentIndex = 0;
  state.userAnswers = {};
  state.secondsSpent = 0;
  state.secondsRemaining = 60 * 60; // 60 mins
  state.startTime = Date.now();

  const variant = quizData[variantKey];
  document.getElementById('topbar-title').innerText = variant.title;
  document.getElementById('topbar-mode').innerText = state.currentMode === 'practice' ? '💡 Mashq' : '⏱️ Imtixan';

  const timerBox = document.getElementById('topbar-timer');
  if (state.currentMode === 'exam') {
    timerBox.style.display = 'inline-block';
    startTimer();
  } else {
    timerBox.style.display = 'none';
    if (state.timer) clearInterval(state.timer);
  }

  showScreen('quiz');
  renderQuestion();
}

function startTimer() {
  if (state.timer) clearInterval(state.timer);
  updateTimerDisplay();
  state.timer = setInterval(() => {
    state.secondsRemaining--;
    state.secondsSpent++;
    updateTimerDisplay();
    if (state.secondsRemaining <= 0) {
      clearInterval(state.timer);
      alert("Waqıt tawısıldı!");
      finishQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(state.secondsRemaining / 60);
  const s = state.secondsRemaining % 60;
  document.getElementById('topbar-timer').innerText = 
    `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// Render Current Question
function renderQuestion() {
  const variant = quizData[state.currentVariantKey];
  const qList = variant.questions;
  const q = qList[state.currentIndex];
  const total = qList.length;

  // Progress Bar
  const currentNum = state.currentIndex + 1;
  document.getElementById('progress-text').innerText = `${currentNum} / ${total}`;
  const percent = (currentNum / total) * 100;
  document.getElementById('progress-fill').style.width = percent + '%';

  // Passage Trigger Button
  const passageBtn = document.getElementById('passage-trigger');
  if (q.passageKey && variant.passages && variant.passages[q.passageKey]) {
    passageBtn.style.display = 'flex';
    document.getElementById('passage-trigger-title').innerText = '📖 ' + variant.passages[q.passageKey].title;
  } else {
    passageBtn.style.display = 'none';
  }

  // Question Card
  document.getElementById('q-num-badge').innerText = `${currentNum}-soraw:`;
  document.getElementById('q-text').innerText = q.question;

  // Options
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';

  const answeredKey = state.userAnswers[q.id];
  const isPractice = state.currentMode === 'practice';
  const hasAnswered = !!answeredKey;

  ['A', 'B', 'C', 'D'].forEach(key => {
    if (!q.options[key]) return;

    const optDiv = document.createElement('div');
    optDiv.className = 'option-item';

    if (hasAnswered) {
      if (isPractice) {
        optDiv.classList.add('disabled');
        if (key === q.correct) {
          optDiv.classList.add('correct');
        } else if (key === answeredKey) {
          optDiv.classList.add('wrong');
        }
      } else {
        // Exam mode
        if (key === answeredKey) {
          optDiv.classList.add('selected');
        }
      }
    }

    optDiv.innerHTML = `
      <div class="option-key">${key}</div>
      <div class="option-text">${q.options[key]}</div>
    `;

    optDiv.addEventListener('click', () => {
      if (isPractice && hasAnswered) return;
      selectOption(q.id, key);
    });

    optionsContainer.appendChild(optDiv);
  });

  // Explanation in Practice Mode
  const expCard = document.getElementById('explanation-card');
  if (isPractice && hasAnswered) {
    expCard.style.display = 'block';
    const isCorrect = answeredKey === q.correct;
    document.getElementById('exp-status-icon').innerText = isCorrect ? '✅ Durıs juwap:' : '❌ Nadurıs. Durıs juwap:';
    document.getElementById('exp-correct-key').innerText = q.correct;
    document.getElementById('exp-content').innerText = q.explanation || "Túsindirme berilmegen.";
  } else {
    expCard.style.display = 'none';
  }

  // Navigation Buttons
  document.getElementById('btn-prev').disabled = state.currentIndex === 0;

  const nextBtn = document.getElementById('btn-next');
  if (state.currentIndex === total - 1) {
    nextBtn.style.display = 'none';
    document.getElementById('btn-finish-quiz').style.display = 'flex';
  } else {
    nextBtn.style.display = 'flex';
    document.getElementById('btn-finish-quiz').style.display = 'none';
  }
}

// Select an option
function selectOption(questionId, selectedKey) {
  state.userAnswers[questionId] = selectedKey;
  renderQuestion();
}

// Navigation Handlers
function nextQuestion() {
  const variant = quizData[state.currentVariantKey];
  if (state.currentIndex < variant.questions.length - 1) {
    state.currentIndex++;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function prevQuestion() {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Passage Modal
function openPassageModal() {
  const variant = quizData[state.currentVariantKey];
  const q = variant.questions[state.currentIndex];
  if (!q.passageKey || !variant.passages[q.passageKey]) return;

  const passage = variant.passages[q.passageKey];
  document.getElementById('passage-modal-title').innerText = passage.title;
  document.getElementById('passage-modal-content').innerText = passage.content;
  document.getElementById('passage-modal').classList.add('open');
}

function closePassageModal() {
  document.getElementById('passage-modal').classList.remove('open');
}

// Grid Modal (Quick Jump)
function openGridModal() {
  const variant = quizData[state.currentVariantKey];
  const gridContainer = document.getElementById('question-grid-container');
  gridContainer.innerHTML = '';

  const isPractice = state.currentMode === 'practice';

  variant.questions.forEach((q, idx) => {
    const cell = document.createElement('div');
    cell.className = 'grid-cell';
    cell.innerText = idx + 1;

    if (idx === state.currentIndex) {
      cell.classList.add('active-cur');
    }

    const ans = state.userAnswers[q.id];
    if (ans) {
      if (isPractice) {
        if (ans === q.correct) {
          cell.classList.add('correct');
        } else {
          cell.classList.add('wrong');
        }
      } else {
        cell.classList.add('answered');
      }
    }

    cell.addEventListener('click', () => {
      state.currentIndex = idx;
      closeGridModal();
      renderQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    gridContainer.appendChild(cell);
  });

  document.getElementById('grid-modal').classList.add('open');
}

function closeGridModal() {
  document.getElementById('grid-modal').classList.remove('open');
}

// Finish Quiz & Show Results
function finishQuiz() {
  if (state.timer) clearInterval(state.timer);

  const variant = quizData[state.currentVariantKey];
  const questions = variant.questions;
  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;

  questions.forEach(q => {
    const userAns = state.userAnswers[q.id];
    if (!userAns) {
      skippedCount++;
    } else if (userAns === q.correct) {
      correctCount++;
    } else {
      wrongCount++;
    }
  });

  const total = questions.length;
  const percent = Math.round((correctCount / total) * 100);

  // Save to statistics
  saveQuizResult(percent);

  // Update UI Elements
  document.getElementById('res-score-num').innerText = `${correctCount}/${total}`;
  document.getElementById('res-score-pct').innerText = `${percent}%`;
  document.getElementById('res-score-circle').style.setProperty('--percent', percent);

  const badge = document.getElementById('res-badge');
  const title = document.getElementById('res-title');
  const desc = document.getElementById('res-desc');

  if (percent >= 85) {
    badge.className = 'result-badge badge-excellent';
    badge.innerText = 'A\'lo nátiyje! 🏆';
    title.innerText = 'Siz joqarı kórsetkishke eristińiz!';
    desc.innerText = 'Mavzular hám qaǵıydalardı júdá jaqsı ózlestiripsiz.';
  } else if (percent >= 70) {
    badge.className = 'result-badge badge-good';
    badge.innerText = 'Jaqsı nátiyje! 👍';
    title.innerText = 'Jaqsı kórsetkish!';
    desc.innerText = 'Biraq ayırım qáteler ústinde taǵı da islew kerek.';
  } else if (percent >= 50) {
    badge.className = 'result-badge badge-average';
    badge.innerText = 'Qanaatlandırarlı 📚';
    title.innerText = 'Ortasha nátiyje';
    desc.innerText = 'Túsindirmelerdi dıqqat penen qayta oqıp shıǵıń.';
  } else {
    badge.className = 'result-badge badge-poor';
    badge.innerText = 'Kóbirek tayarlıq kerek ⚠️';
    title.innerText = 'Qaytadan háreket etip kóriń!';
    desc.innerText = 'Mashq rejiminde faktlerdi úyrenip shıǵıwdı usınıs etemiz.';
  }

  document.getElementById('res-correct-count').innerText = correctCount;
  document.getElementById('res-wrong-count').innerText = wrongCount;
  document.getElementById('res-skipped-count').innerText = skippedCount;

  state.reviewFilter = 'all';
  renderReviewList();

  showScreen('results');
  loadSavedStats();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Review Items in Results Screen
function renderReviewList() {
  const container = document.getElementById('review-list-container');
  container.innerHTML = '';

  const variant = quizData[state.currentVariantKey];
  const filter = state.reviewFilter;

  variant.questions.forEach((q, idx) => {
    const userAns = state.userAnswers[q.id];
    const isCorrect = userAns === q.correct;
    const isSkipped = !userAns;

    if (filter === 'wrong' && (isCorrect || isSkipped)) return;
    if (filter === 'correct' && !isCorrect) return;

    const card = document.createElement('div');
    let cardClass = 'review-card ';
    if (isSkipped) cardClass += 'skipped-card';
    else if (isCorrect) cardClass += 'correct-card';
    else cardClass += 'wrong-card';

    card.className = cardClass;

    const userAnsText = isSkipped 
      ? 'Belgilenbegen' 
      : `${userAns}) ${q.options[userAns] || ''}`;

    const correctAnsText = `${q.correct}) ${q.options[q.correct]}`;

    card.innerHTML = `
      <div class="review-q-num">${idx + 1}-soraw</div>
      <div class="review-q-text">${q.question}</div>
      <div class="review-answers">
        <div class="review-user-ans ${isCorrect ? 'is-correct' : ''}">
          <strong>Siziń juwabıńız:</strong> ${userAnsText} ${isCorrect ? '✔️' : '❌'}
        </div>
        ${!isCorrect ? `<div class="review-correct-ans"><strong>Durıs juwap:</strong> ${correctAnsText}</div>` : ''}
      </div>
      <div class="review-exp">
        <strong>💡 Fakt / Túsindirme:</strong> ${q.explanation || 'Durıs juwap: ' + q.correct}
      </div>
    `;

    container.appendChild(card);
  });
}

function filterReview(filterType) {
  state.reviewFilter = filterType;
  document.getElementById('flt-all').classList.toggle('active', filterType === 'all');
  document.getElementById('flt-wrong').classList.toggle('active', filterType === 'wrong');
  document.getElementById('flt-correct').classList.toggle('active', filterType === 'correct');
  renderReviewList();
}

// Switch Screens
function showScreen(screen) {
  homeScreen.classList.remove('active');
  quizScreen.classList.remove('active');
  resultsScreen.classList.remove('active');

  if (screen === 'home') {
    homeScreen.classList.add('active');
  } else if (screen === 'quiz') {
    quizScreen.classList.add('active');
  } else if (screen === 'results') {
    resultsScreen.classList.add('active');
  }
}

function goToHome() {
  if (state.timer) clearInterval(state.timer);
  showScreen('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function restartCurrentQuiz() {
  startQuiz(state.currentVariantKey);
}
