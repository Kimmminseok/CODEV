const questions = [
  {
    id: 1,
    language: "html",
    level: "easy",
    question: "HTML에서 가장 큰 제목을 나타내는 태그는 무엇인가요?",
    choices: ["h1", "p", "img", "div"],
    answer: "h1",
    explanation: "h1 태그는 HTML에서 가장 큰 제목을 나타낼 때 사용합니다.",
    keyword: "h1, 제목 태그, heading"
  },
  {
    id: 2,
    language: "html",
    level: "easy",
    question: "HTML에서 이미지를 삽입할 때 사용하는 태그는 무엇인가요?",
    choices: ["a", "img", "ul", "br"],
    answer: "img",
    explanation: "img 태그는 HTML 문서에 이미지를 삽입할 때 사용합니다.",
    keyword: "img, 이미지, src"
  },
  {
    id: 3,
    language: "css",
    level: "easy",
    question: "CSS에서 글자 색상을 바꾸는 속성은 무엇인가요?",
    choices: ["color", "margin", "display", "border"],
    answer: "color",
    explanation: "color 속성은 글자의 색상을 변경할 때 사용합니다.",
    keyword: "color, 글자 색상"
  },
  {
    id: 4,
    language: "css",
    level: "easy",
    question: "CSS에서 요소의 바깥 여백을 설정하는 속성은 무엇인가요?",
    choices: ["padding", "margin", "width", "font-size"],
    answer: "margin",
    explanation: "margin 속성은 요소의 바깥쪽 여백을 설정할 때 사용합니다.",
    keyword: "margin, 바깥 여백"
  },
  {
    id: 5,
    language: "javascript",
    level: "easy",
    question: "JavaScript에서 변수를 선언할 때 사용하는 키워드가 아닌 것은?",
    choices: ["let", "const", "var", "define"],
    answer: "define",
    explanation: "let, const, var는 변수 선언에 사용되지만 define은 JavaScript 변수 선언 키워드가 아닙니다.",
    keyword: "let, const, var"
  },
  {
    id: 6,
    language: "javascript",
    level: "easy",
    question: "JavaScript에서 조건문을 작성할 때 사용하는 키워드는 무엇인가요?",
    choices: ["if", "img", "href", "style"],
    answer: "if",
    explanation: "if문은 조건이 참일 때 특정 코드를 실행하는 조건문입니다.",
    keyword: "if, 조건문"
  }
];

createLayout(
  {
    html: "quiz.html",
    js: "quiz.js"
  },
  `
    <div class="quiz-area">
      <div class="quiz-top">
        <p id="quizCount">문제 1</p>
        <button id="saveQuestionBtn" class="star-btn">☆</button>
      </div>

      <h2 id="questionText" class="question-text"></h2>

      <div id="choiceBox" class="choice-box"></div>

      <button id="submitAnswerBtn" class="submit-btn">제출</button>
    </div>
  `
);

let selectedAnswer = "";
let currentQuestionIndex = Number(localStorage.getItem("currentQuestionIndex")) || 0;

const selectedLanguage = localStorage.getItem("language") || "html";
const selectedLevel = localStorage.getItem("level") || "easy";

let filteredQuestions = questions.filter(function (question) {
  return question.language === selectedLanguage && question.level === selectedLevel;
});

if (filteredQuestions.length === 0) {
  filteredQuestions = questions.filter(function (question) {
    return question.level === "easy";
  });
}

if (currentQuestionIndex >= filteredQuestions.length) {
  currentQuestionIndex = 0;
  localStorage.setItem("currentQuestionIndex", currentQuestionIndex);
}

let currentQuestion = filteredQuestions[currentQuestionIndex];

const quizCount = document.querySelector("#quizCount");
const questionText = document.querySelector("#questionText");
const choiceBox = document.querySelector("#choiceBox");
const submitAnswerBtn = document.querySelector("#submitAnswerBtn");
const saveQuestionBtn = document.querySelector("#saveQuestionBtn");

function showQuestion() {
  selectedAnswer = "";
  currentQuestion = filteredQuestions[currentQuestionIndex];

  quizCount.textContent = `문제 ${currentQuestionIndex + 1} / ${filteredQuestions.length}`;
  questionText.textContent = currentQuestion.question;

  choiceBox.innerHTML = "";

  currentQuestion.choices.forEach(function (choice, index) {
    const button = document.createElement("button");
    button.className = "choice-btn";
    button.textContent = `${index + 1}. ${choice}`;

    button.addEventListener("click", function () {
      selectedAnswer = choice;

      const allButtons = document.querySelectorAll(".choice-btn");
      allButtons.forEach(function (btn) {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
    });

    choiceBox.appendChild(button);
  });
}

submitAnswerBtn.addEventListener("click", function () {
  if (selectedAnswer === "") {
    alert("답을 선택해주세요.");
    return;
  }

  const isCorrect = selectedAnswer === currentQuestion.answer;

  localStorage.setItem("lastQuestion", JSON.stringify(currentQuestion));
  localStorage.setItem("lastAnswer", selectedAnswer);
  localStorage.setItem("lastResult", isCorrect ? "correct" : "wrong");

  let solvedCount = Number(localStorage.getItem("solvedCount")) || 0;
  let correctCount = Number(localStorage.getItem("correctCount")) || 0;
  let exp = Number(localStorage.getItem("exp")) || 0;

  solvedCount++;

  if (isCorrect) {
    correctCount++;
    exp += 100;
  } else {
    exp += 30;
  }

  const correctRate = Math.round((correctCount / solvedCount) * 100);

  localStorage.setItem("solvedCount", solvedCount);
  localStorage.setItem("correctCount", correctCount);
  localStorage.setItem("correctRate", correctRate);
  localStorage.setItem("exp", exp);

  location.href = "feedback.html";
});

saveQuestionBtn.addEventListener("click", function () {
  let savedQuestions = JSON.parse(localStorage.getItem("savedQuestions")) || [];

  const alreadySaved = savedQuestions.some(function (question) {
    return question.id === currentQuestion.id;
  });

  if (alreadySaved) {
    savedQuestions = savedQuestions.filter(function (question) {
      return question.id !== currentQuestion.id;
    });

    localStorage.setItem("savedQuestions", JSON.stringify(savedQuestions));
    saveQuestionBtn.textContent = "☆";
    saveQuestionBtn.classList.remove("saved");
  } else {
    savedQuestions.push(currentQuestion);
    localStorage.setItem("savedQuestions", JSON.stringify(savedQuestions));
    saveQuestionBtn.textContent = "★";
    saveQuestionBtn.classList.add("saved");
  }
});

showQuestion();