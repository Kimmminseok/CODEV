createLayout(
  {
    html: "feedback.html",
    js: "feedback.js"
  },
  `
    <div class="feedback-area">
      <h2 id="resultText"></h2>

      <div class="feedback-card">
        <p class="feedback-label">문제</p>
        <p id="feedbackQuestion"></p>

        <p class="feedback-label">내가 선택한 답</p>
        <p id="myAnswer"></p>

        <p class="feedback-label">정답</p>
        <p id="correctAnswer"></p>

        <p class="feedback-label">설명</p>
        <p id="explanation"></p>

        <div id="keywordWrap">
          <p class="feedback-label">핵심 키워드</p>
          <p id="keyword"></p>
        </div>
      </div>

      <button id="nextQuestionBtn" class="next-btn">다음 문제</button>
    </div>
  `
);

const lastQuestion = JSON.parse(localStorage.getItem("lastQuestion"));
const lastAnswer = localStorage.getItem("lastAnswer");
const lastResult = localStorage.getItem("lastResult");

const resultText = document.querySelector("#resultText");
const feedbackQuestion = document.querySelector("#feedbackQuestion");
const myAnswer = document.querySelector("#myAnswer");
const correctAnswer = document.querySelector("#correctAnswer");
const explanation = document.querySelector("#explanation");
const keyword = document.querySelector("#keyword");
const keywordWrap = document.querySelector("#keywordWrap");
const nextQuestionBtn = document.querySelector("#nextQuestionBtn");


if (!lastQuestion) {
  resultText.textContent = "풀이한 문제가 없습니다.";
  nextQuestionBtn.textContent = "문제 풀러 가기";

  nextQuestionBtn.addEventListener("click", function () {
    location.href = "quiz.html";
  });
} else {
  resultText.textContent = lastResult === "correct" ? "정답입니다!" : "오답입니다.";

  feedbackQuestion.textContent = lastQuestion.question;

  if (lastQuestion.type === "coding") {
    myAnswer.textContent = "작성한 코드";
  const codeBox = document.createElement("pre");
  codeBox.className = "feedback-code";
  codeBox.textContent = lastAnswer;
    myAnswer.after(codeBox);
  } else {
      myAnswer.textContent = lastAnswer;
  }

  correctAnswer.textContent = lastQuestion.answer;
  explanation.textContent = lastQuestion.explanation;
  keyword.textContent = lastQuestion.keyword;
  keywordWrap.style.display = lastQuestion.type === "coding" ? "none" : "block";

  nextQuestionBtn.addEventListener("click", function () {
    let currentQuestionIndex = Number(localStorage.getItem("currentQuestionIndex")) || 0;
    currentQuestionIndex++;
    localStorage.setItem("currentQuestionIndex", currentQuestionIndex);

    location.href = "quiz.html";
  });
}