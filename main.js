import { getData } from "./quizData.js";
import { updateData } from "./utils.js";

// =============================
// Check & Limit API Usage (Max 50 times)
// =============================
let apiCallCount = 0; // kitni baar API call hua uska counter

function checkQuota() {
  if (apiCallCount >= 50) {
    // maan lo free limit 50 requests ka hai

    alert("❌ API free limit khatam ho gayi!");
    return false; // function rok do
  }
  apiCallCount++; // ek aur request ho gayi
  return true;
}

// // =============================
// // State Variables
// // =============================
let correct = 0;
let wrong = 0;
let skipped = 0;
let userAnswer = [];

//////////////////////---------DOM---------///////////////////////////////////
// 🎯 Main Sections
const spinnerSection = document.querySelector(".loading-spinner");
const startSection = document.querySelector(".quiz-start-section");
const quizSection = document.querySelector(".quiz-section");
const resultSection = document.querySelector(".quiz-result"); // 👈 sahi hai

// 🎯 Quiz Start Elements
const quizTopicInput = document.querySelector("#quiz-topic-input");
const quizDifficultySelect = document.querySelector("#quiz-difficult-select");
const quizQuestionCountInput = document.querySelector("#quiz-question-count");
const quizStartButton = document.querySelector("#quiz-start-button");

// 🎯 Quiz Play Elements
const quizProgressLeft = document.querySelector("#quiz-progress-left");
const quizProgressRight = document.querySelector("#quiz-progress-right");
const quizQuestionText = document.querySelector(".quiz-question");
const quizOptions = document.querySelectorAll(".quiz-option");

const quizPrevButton = document.querySelector("#quiz-prev-button");
const quizNextButton = document.querySelector("#quiz-next-button");

// 🎯 Quiz Result Elements
const quizScoreValue = document.querySelector("#quiz-score-value");
const quizAccuracyValue = document.querySelector("#quiz-accuracy-value");
const quizCorrectValue = document.querySelector("#quiz-correct-value");
const quizWrongValue = document.querySelector("#quiz-wrong-value");
const quizSkippedValue = document.querySelector("#quiz-skipped-value");

const quizResetButton = document.querySelector("#quiz-reset-btn");
const quizTryAgainButton = document.querySelector("#quiz-tryagain-btn");

// // =============================
// // global Variables
// // =============================
let quizData = [];
let currentIndex = 0;
let currentQuiz = null;

async function initQuiz() {
  if (!checkQuota()) return; //Agar quota cross ho gaya toh yahi function stop kar do. // agar limit cross ho gayi toh yahi se exit

  spinnerSection.style.display = "block";
  quizData = await getData(
    quizTopicInput,
    quizDifficultySelect,
    quizQuestionCountInput
  );
  spinnerSection.style.display = "none";

  // Agar quizData nahi aayi (invalid input), toh return kardo
  if (!quizData || quizData.length === 0) {
    return;
  }

  // ✅ Only if quizData is valid, then switch sections
  startSection.hidden = true;
  quizSection.hidden = false;

  currentQuiz = quizData[currentIndex];
  updateData(
    currentIndex,
    quizData,
    quizQuestionText,
    quizOptions,
    quizProgressLeft,
    quizProgressRight,
    correct
  );
}

// =============================
// button events
// =============================

[
  quizStartButton,
  quizNextButton,
  quizPrevButton,
  quizResetButton,
  quizTryAgainButton,
].forEach((btn, index) => {
  btn.addEventListener("click", (event) => {
    if (event.target.id === "quiz-start-button") {
      initQuiz();
    } else if (event.target.id === "quiz-next-button") {
      currentIndex++; // ✅ pehle badhao
      if (currentIndex < quizData.length) {
        currentQuiz = quizData[currentIndex]; // ✅ update currentQuiz
        resetColor();
        updateData(
          currentIndex,
          quizData,
          quizQuestionText,
          quizOptions,
          quizProgressLeft,
          quizProgressRight,
          correct
        );
        showSavedAnswer();
        if (currentIndex === quizData.length - 1) {
          quizNextButton.textContent = "Result";
          quizNextButton.style.color = "#dc143c";
        }
      } else {
        // quiz khatam
        quizSection.hidden = true;
        resultSection.hidden = false;
        output();
        quizNextButton.textContent = "Next";
        quizNextButton.style.color = "black";
      }
    } else if (event.target.id === "quiz-prev-button") {
      currentIndex--;
      if (currentIndex >= 0) {
        currentQuiz = quizData[currentIndex]; // ✅ update currentQuiz
        resetColor();
        updateData(
          currentIndex,
          quizData,
          quizQuestionText,
          quizOptions,
          quizProgressLeft,
          quizProgressRight,
          correct
        );
        showSavedAnswer();
      } else if (currentIndex < 0) {
        currentIndex = 0;
      }
    } else if (event.target.id === "quiz-tryagain-btn") {
      currentIndex = 0;
      userAnswer = [];
      resetColor();
      resetOutput();
      updateData(
        currentIndex,
        quizData,
        quizQuestionText,
        quizOptions,
        quizProgressLeft,
        quizProgressRight,
        correct
      );
      quizSection.hidden = false;
      resultSection.hidden = true; //hide
    } else if (event.target.id === "quiz-reset-btn") {
      currentIndex = 0;
      userAnswer = [];
      resetColor();
      resetOutput();
      quizTopicInput.value = "";
      quizQuestionCountInput.value = 5;
      resultSection.hidden = true; //hide
      startSection.hidden = false;
    }
  });
});
// =============================
// options click
// =============================
quizOptions.forEach((opt, index) => {
  opt.addEventListener("click", () => {
    if (userAnswer[currentIndex] !== undefined) return;
    userAnswer[currentIndex] = index;

    if (index === currentQuiz.correctAnswer) {
      correct++;
      opt.classList.add("correctOption");
      updateData(
        currentIndex,
        quizData,
        quizQuestionText,
        quizOptions,
        quizProgressLeft,
        quizProgressRight,
        correct
      );
    } else {
      wrong++;
      opt.classList.add("wrongOption");
      quizOptions[currentQuiz.correctAnswer].classList.add("correctOption");
    }
  });
});

function resetColor() {
  quizOptions.forEach((opt) => {
    opt.classList.remove("correctOption", "wrongOption");
  });
}

function showSavedAnswer() {
  const savedAnswer = userAnswer[currentIndex];

  if (savedAnswer !== undefined) {
    if (savedAnswer === quizData[currentIndex].correctAnswer) {
      // agar correct answer diya tha
      quizOptions[savedAnswer].classList.add("correctOption");
    } else {
      // agar galat answer diya tha
      quizOptions[savedAnswer].classList.add("wrongOption");
      quizOptions[quizData[currentIndex].correctAnswer].classList.add(
        "correctOption"
      );
    }
  }
}

// =============================
// User ka final quiz result show karna
// =============================
function output() {
  quizScoreValue.textContent = correct;
  quizCorrectValue.textContent = correct;
  quizWrongValue.textContent = wrong;
  quizSkippedValue.textContent = quizData.length - (correct + wrong);

  quizAccuracyValue.textContent = `${Math.round(
    (correct / quizData.length) * 100
  )}%`;
}

// =============================
// Quiz result aur user data reset karna (naya quiz start ke liye)
// =============================
function resetOutput() {
  correct = 0;
  wrong = 0;
  userAnswer = [];
  quizScoreValue.textContent = "";
  quizCorrectValue.textContent = "";
  quizWrongValue.textContent = "";
  quizSkippedValue.textContent = "";
  quizAccuracyValue.textContent = "";
}
