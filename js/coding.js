createLayout(
  {
    html: "coding.html",
    js: "coding.js"
  },
  `
    <div class="coding-test-area">
      <div class="coding-question">
        <h2>문제</h2>
        <p class="coding-title">두 수의 합 출력하기</p>

        <h3>설명</h3>
        <p>변수 a와 b에 저장된 두 숫자의 합을 출력하는 코드를 작성하세요.</p>

        <h3>조건</h3>
        <ul>
          <li>a와 b 변수를 사용해야 합니다.</li>
          <li>console.log()를 사용하여 결과를 출력해야 합니다.</li>
        </ul>

        <h3>예시</h3>
        <pre>a = 3, b = 5
출력: 8</pre>
      </div>

      <div class="coding-editor-area">
        <h2>코드 작성</h2>
        <textarea id="codeEditor" class="code-editor">
let a = 3;
let b = 5;

// 여기에 코드를 작성하세요
</textarea>

        <button id="codeSubmitBtn" class="code-submit-btn">제출</button>

      </div>
    </div>
  `
);

const codeSubmitBtn = document.querySelector("#codeSubmitBtn");
const codeEditor = document.querySelector("#codeEditor");
const codeResult = document.querySelector("#codeResult");
const saveQuestionBtn = document.querySelector("#saveQuestionBtn");

codeSubmitBtn.addEventListener("click", function () {
  const code = codeEditor.value;

  if (code.trim() === "") {
    codeResult.textContent = "코드를 입력해주세요.";
    return;
  }

  const isCorrect = code.includes("console.log(a+b)");

  const codingQuestion = {
    id: "coding-1",
    type: "coding",
    question: "두 수의 합 출력하기",
    answer: "console.log(a + b)",
    explanation: "a와 b 변수에 저장된 값을 더한 뒤 console.log()를 사용하여 출력하면 됩니다.",
    keyword: "console.log, 변수, 덧셈"
  };

  localStorage.setItem("lastQuestion", JSON.stringify(codingQuestion));
  localStorage.setItem("lastAnswer", code);
  localStorage.setItem("lastResult", isCorrect ? "correct" : "wrong");

  location.href = "feedback.html";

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

});