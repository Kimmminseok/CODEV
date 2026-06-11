createLayout(
  {
    html: "mypage.html",
    js: "mypage.js"
  },
  `
    <div class="mypage-area">
      <div class="profile-box">
        <div class="profile-icon">👤</div>
        <div>
          <h2 id="mypageNickname">사용자님</h2>
          <p>CODEV 학습자</p>
        </div>
      </div>

      <div class="status-box">
        <div class="status-item">
          <div class="status-title">
            <span>EXP</span>
            <span id="expText">0 / 1000</span>
          </div>
          <div class="progress-bar">
            <div id="expBar" class="progress-fill exp-fill"></div>
          </div>
        </div>

        <div class="status-item">
          <div class="status-title">
            <span>정답률</span>
            <span id="rateText">0%</span>
          </div>
          <div class="progress-bar">
            <div id="rateBar" class="progress-fill rate-fill"></div>
          </div>
        </div>
      </div>

      <div class="saved-box">
        <h3>저장한 문제 다시 풀기</h3>
        <div id="savedQuestionList" class="saved-question-list"></div>
      </div>
    </div>
  `
);

const nickname = localStorage.getItem("nickname") || "사용자";
const exp = Number(localStorage.getItem("exp")) || 0;
const correctRate = Number(localStorage.getItem("correctRate")) || 0;
const savedQuestions = JSON.parse(localStorage.getItem("savedQuestions")) || [];

const mypageNickname = document.querySelector("#mypageNickname");
const expText = document.querySelector("#expText");
const rateText = document.querySelector("#rateText");
const expBar = document.querySelector("#expBar");
const rateBar = document.querySelector("#rateBar");
const savedQuestionList = document.querySelector("#savedQuestionList");

mypageNickname.textContent = nickname + "님";

const maxExp = 1000;
const expPercent = Math.min((exp / maxExp) * 100, 100);

expText.textContent = exp + " / " + maxExp;
rateText.textContent = correctRate + "%";

expBar.style.width = expPercent + "%";
rateBar.style.width = correctRate + "%";

if (savedQuestions.length === 0) {
  savedQuestionList.innerHTML = `<p class="empty-text">저장한 문제가 없습니다.</p>`;
} else {
  savedQuestionList.innerHTML = "";

  savedQuestions.forEach(function (question) {
    const item = document.createElement("button");
    item.className = "saved-question-item";
    item.textContent = question.question;

    item.addEventListener("click", function () {
      localStorage.setItem("language", question.language);
      localStorage.setItem("level", question.level);
      localStorage.setItem("currentQuestionIndex", 0);
      location.href = "quiz.html";
    });

    savedQuestionList.appendChild(item);
  });
}