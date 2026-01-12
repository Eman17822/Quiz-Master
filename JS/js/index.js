/**
 * ============================================
 * MAIN ENTRY POINT (index.js)
 * ============================================
 * 
 * This file is the starting point of your application.
 * It handles:
 * - Getting DOM elements
 * - Form validation
 * - Starting the quiz
 * - Loading/error states
 * 
 * DOM ELEMENTS TO GET:
 * - quizOptionsForm: #quizOptions
 * - playerNameInput: #playerName
 * - categoryInput: #categoryMenu
 * - difficultyOptions: #difficultyOptions
 * - questionsNumber: #questionsNumber
 * - startQuizBtn: #startQuiz
 * - questionsContainer: .questions-container
 * 
 * FUNCTIONS TO IMPLEMENT:
 * - showLoading() - Display loading spinner
 * - hideLoading() - Remove loading spinner
 * - showError(message) - Display error card
 * - validateForm() - Check if form is valid
 * - showFormError(message) - Show error on form
 * - resetToStart() - Reset to initial state
 * - startQuiz() - Main function to start quiz
 */



// ============================================
// TODO: Get DOM Element References
// ============================================
// Use document.getElementById() and document.querySelector()


// ============================================
// TODO: Create variable to store current quiz
// ============================================
// let currentQuiz = null;


// ============================================
// TODO: Create showLoading() function
// ============================================
// Set questionsContainer.innerHTML to loading HTML
// See index.html for the HTML structure


// ============================================
// TODO: Create hideLoading() function
// ============================================
// Find and remove the loading overlay


// ============================================
// TODO: Create showError(message) function
// ============================================
// Set questionsContainer.innerHTML to error HTML
// Include the message parameter in the display
// Add click listener to retry button that calls resetToStart()


// ============================================
// TODO: Create validateForm() function
// ============================================
// Return object: { isValid: boolean, error: string | null }
// Check:
// 1. questionsNumber has a value
// 2. Value is >= 1 (minimum questions)
// 3. Value is <= 50 (maximum questions)


// ============================================
// TODO: Create showFormError(message) function
// ============================================
// Create error div with class 'form-error'
// Insert before the start button
// Remove after 3 seconds with fade effect


// ============================================
// TODO: Create resetToStart() function
// ============================================
// 1. Clear questionsContainer
// 2. Reset form values
// 3. Show the form (remove 'hidden' class)
// 4. Set currentQuiz = null


// ============================================
// TODO: Create async startQuiz() function
// ============================================
// This is the main function, called when Start button is clicked
//
// Steps:
// 1. Validate the form
// 2. If not valid, show error and return
// 3. Get form values:
//    - playerName (use 'Player' if empty)
//    - category
//    - difficulty
//    - numberOfQuestions
// 4. Create new Quiz instance
// 5. Hide the form (add 'hidden' class)
// 6. Show loading spinner
// 7. Try to fetch questions:
//    - await currentQuiz.getQuestions()
//    - Hide loading
//    - Check if questions exist
//    - Create first Question and display it
// 8. Catch any errors:
//    - Hide loading
//    - Show error message


// ============================================
// TODO: Add Event Listeners
// ============================================
// 1. startQuizBtn click -> call startQuiz()
// 2. questionsNumber keydown -> if Enter, call startQuiz()



class CustomSelect {
  constructor(selectElement) {
    this.select = selectElement;
    this.trigger = this.select.querySelector(".custom-select-trigger");
    this.text = this.select.querySelector(".custom-select-text");
    this.options = this.select.querySelectorAll(".custom-select-option");
    this.hiddenInput = this.select.nextElementSibling;

    this.init();
  }

  init() {
    this.toggleSelect();
    this.chooseOption();
  }

  toggleSelect() {
    this.trigger.addEventListener("click", () => {
      this.select.classList.toggle("open");
    });
  }

  chooseOption() {
    this.options.forEach(option => {
      option.addEventListener("click", () => {
        const value = option.dataset.value;
        const label = option.textContent.trim();

        this.text.textContent = label;
        this.select.dataset.value = value;
        this.hiddenInput.value = value;

        this.options.forEach(opt => opt.classList.remove("selected"));
        option.classList.add("selected");

        this.select.classList.remove("open");
      });
    });
  }
}


document.querySelectorAll(".custom-select").forEach(select => {
  new CustomSelect(select);
});


class QuizAPI {
  constructor(amount, category, difficulty) {
    this.amount = amount;
    this.category = category;
    this.difficulty = difficulty;
  }

  async getQuestions() {
    try {
      let url = `https://opentdb.com/api.php?amount=${this.amount}`;

      if (this.category) {
        url += `&category=${this.category}`;
      }

      if (this.difficulty) {
        url += `&difficulty=${this.difficulty}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error("API Error:", error);
    }
  }
}


class QuizUI {
  constructor(container) {
    this.container = container;
  }

  showLoading() {
    this.container.innerHTML = `
      <div class="loading-overlay">
        <div class="loading-spinner"></div>
        <p class="loading-text">Loading Questions...</p>
      </div>
    `;
  }

  showQuestion(html) {
    this.container.innerHTML = html;
  }

  
 showResults(score, total) {
  const percent = Math.round((score / total) * 100);

  const leaderboard = [
    { rank: "#1", name: "John", score: "100%" },
    { rank: "#2", name: "Jane", score: "90%" },
    { rank: "#3", name: "Bob", score: "80%" },
  ];

  const leaderboardHTML = leaderboard.map(item => `
    <li class="leaderboard-item ${item.rank === "#1" ? "gold" : item.rank === "#2" ? "silver" : "bronze"}">
      <span class="leaderboard-rank">${item.rank}</span>
      <span class="leaderboard-name">${item.name}</span>
      <span class="leaderboard-score">${item.score}</span>
    </li>
  `).join("");

  this.container.innerHTML = `
    <div class="game-card card-play results-card">

      <h2 class="results-title">Quiz Complete!</h2>
      <p class="results-score-display">${score}/${total}</p>
      <p class="results-percentage">${percent}% Accuracy</p>

      <div class="new-record-badge">
        <i class="fa-solid fa-star"></i> New High Score!
      </div>

      <div class="leaderboard">
        <h4 class="leaderboard-title">
          <i class="fa-solid fa-trophy"></i> Leaderboard
        </h4>
        <ul class="leaderboard-list">
          ${leaderboardHTML}
        </ul>
      </div>










      <div class="action-buttons">
        <button  class="btn-restart">
          <i class="fa-solid fa-rotate-right"></i> Play Again
        </button>















      </div>
    </div>
  `;

  const restartBtn = this.container.querySelector(".btn-restart");
  restartBtn.addEventListener("click", () => {
    showScreen("setupScreen"); 
  });
}

}


class QuizGame {
  constructor(questions, ui) {
    this.questions = questions;
    this.ui = ui;
    this.currentIndex = 0;
    this.score = 0;
    this.timeLeft = 15;
    this.timer = null;

    this.correctSound = new Audio("sounds/correct.mp3");
    this.wrongSound = new Audio("sounds/wrong.mp3");

    this.renderQuestion();
    this.handleKeyboard();
  }

  renderQuestion() {
    clearInterval(this.timer);
    this.timeLeft = 15;

    const q = this.questions[this.currentIndex];
    const answers = this.shuffleAnswers([
      ...q.incorrect_answers,
      q.correct_answer,
    ]);

    const answersHTML = answers
      .map(
        (ans, index) => `
        <button class="answer-btn" data-answer="${ans}">
          <span class="answer-key">${index + 1}</span>
          <span class="answer-text">${ans}</span>
        </button>
      `
      )
      .join("");

    this.ui.showQuestion(`
      <div class="game-card question-card">
<div class="xp-bar-container">
        <div class="xp-bar-header">
          <span class="xp-label"><i class="fa-solid fa-bolt"></i> Progress</span>
          <span class="xp-value">Question 1/10</span>
        </div>
        <div class="xp-bar">
          <div class="xp-bar-fill" style="width: 10%"></div>
        </div>
      </div>
        <div class="stats-row">
        <div class="stat-badge category">
          <i class="fa-solid fa-bookmark"></i>
          <span>General Knowledge</span>
        </div>
        <div class="stat-badge difficulty easy">
          <i class="fa-solid fa-face-smile"></i>
          <span>easy</span>
        </div>
          <div class="stat-badge timer">
            <i class="fa-solid fa-stopwatch"></i>
            <span class="timer-value">${this.timeLeft}</span>s
          </div>
          <div class="stat-badge counter">
            ${this.currentIndex + 1}/${this.questions.length}
          </div>
        </div>

        <h2 class="question-text">${q.question}</h2>

        <div class="answers-grid">
          ${answersHTML}
        </div>

        <p class="keyboard-hint">
          <i class="fa-regular fa-keyboard"></i> Press 1-4 to select
        </p>

        <div class="score-panel">
          <div class="score-item">
            <div class="score-item-label">Score</div>
            <div class="score-item-value">${this.score}</div>
          </div>
        </div>

      </div>
    `);

    this.startTimer();
    this.handleAnswerClick();
  }

  startTimer() {
    this.timer = setInterval(() => {
      this.timeLeft--;
      document.querySelector(".timer-value").textContent = this.timeLeft;

      if (this.timeLeft <= 3) {
        document.querySelector(".timer").classList.add("warning");
      }

      if (this.timeLeft === 0) {
        clearInterval(this.timer);
        this.nextQuestion();
      }
    }, 1000);
  }

  handleAnswerClick() {
    document.querySelectorAll(".answer-btn").forEach(btn => {
      btn.addEventListener("click", () => this.checkAnswer(btn));
    });
  }

  handleKeyboard() {
    document.addEventListener("keydown", e => {
      const key = parseInt(e.key);
      if (key >= 1 && key <= 4) {
        const btn = document.querySelectorAll(".answer-btn")[key - 1];
        if (btn) btn.click();
      }
    });
  }

  checkAnswer(button) {
    clearInterval(this.timer);

    const selected = button.dataset.answer;
    const correct = this.questions[this.currentIndex].correct_answer;

    document.querySelectorAll(".answer-btn").forEach(btn => {
      btn.classList.add("disabled");
      if (btn.dataset.answer === correct) {
        btn.classList.add("correct-reveal");
      }
    });

    if (selected === correct) {
      button.classList.add("correct");
      this.score++;
      this.correctSound.play();
    } else {
      button.classList.add("wrong");
      this.wrongSound.play();
    }

    setTimeout(() => this.nextQuestion(), 1500);
  }

  nextQuestion() {
    this.currentIndex++;
    if (this.currentIndex < this.questions.length) {
      this.renderQuestion();
    } else {
      this.ui.showResults(this.score, this.questions.length);
    }
  }

  shuffleAnswers(arr) {
    return arr.sort(() => Math.random() - 0.5);
  }
}


const startQuiz = document.getElementById("startQuiz");
const container = document.getElementById("questionsContainer");
const ui = new QuizUI(container);

startQuiz.addEventListener("click", async () => {
  const category = document.getElementById("categoryMenu").value;
  const difficulty = document.getElementById("difficultyOptions").value;
  const amount = document.getElementById("questionsNumber").value;


  ui.showLoading();

  const api = new QuizAPI(amount, category || null, difficulty);
  const questions = await api.getQuestions();

  new QuizGame(questions, ui);
  document.getElementById('quizOptions').classList.toggle('hidden')
});
 

document.addEventListener('click', (e) => {
  if (e.target.closest('.btn-restart')) {
    document.querySelector('.card-play').classList.add('hidden');
    document.getElementById('quizOptions').classList.remove('hidden');
  }
});

