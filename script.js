// ---------------- QUESTIONS ----------------

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: 2
  },
  {
    question: "Which language runs in the browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    correctAnswer: 3
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Computer Style Sheets"
    ],
    correctAnswer: 1
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    correctAnswer: 1
  }
];

// ---------------- STATE ----------------

let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);

// ---------------- DOM ----------------

const questionText = document.getElementById("question-text");
const optionsContainer = document.querySelector(".options");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const currentQuestionSpan = document.getElementById("current-question");

// ---------------- RENDER FUNCTION ----------------

function renderQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionText.textContent = currentQuestion.question;
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  optionsContainer.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.classList.add("option");

    label.innerHTML = `
      <input type="radio" name="answer" value="${index}"
      ${userAnswers[currentQuestionIndex] === index ? "checked" : ""}>
      <span>${option}</span>
    `;

    optionsContainer.appendChild(label);
  });

  prevBtn.disabled = currentQuestionIndex === 0;
}

// ---------------- SAVE ANSWER ----------------

optionsContainer.addEventListener("change", (e) => {
  if (e.target.name === "answer") {
    userAnswers[currentQuestionIndex] = Number(e.target.value);
  }
});

// ---------------- NAVIGATION ----------------

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
});

// ---------------- SUBMIT ----------------

submitBtn.addEventListener("click", () => {
  let score = 0;

  questions.forEach((q, index) => {
    if (userAnswers[index] === q.correctAnswer) {
      score++;
    }
  });

  alert(`You scored ${score} out of ${questions.length}`);
});

// ---------------- INITIAL LOAD ----------------

renderQuestion();