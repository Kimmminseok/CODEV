const nickname = localStorage.getItem("nickname");

createLayout(
  {
    html: "setting.html",
    js: "setting.js"
  },
  `
    <div class="setting-form">
      <h2 id="welcomeText">학습 설정</h2>

      <label for="language">학습할 언어를 선택해주세요</label>
      <select id="language">
        <option value="html">HTML</option>
        <option value="css">CSS</option>
        <option value="javascript">JavaScript</option>
      </select>

      <label for="level">난이도를 선택해주세요</label>
      <select id="level">
        <option value="easy">쉬움</option>
        <option value="normal">보통</option>
        <option value="hard">어려움</option>
      </select>

      <label for="job">직업을 선택해주세요</label>
      <select id="job">
        <option value="student">학생</option>
        <option value="none">무직</option>
        <option value="developer">개발자</option>
        <option value="etc">기타</option>
      </select>

      <label for="goal">희망 직종을 입력해주세요</label>
      <input type="text" id="goal" placeholder="예: 프론트엔드 개발자">

      <button class="start-btn" id="startBtn">시작하기</button>
    </div>
  `
);

const welcomeText = document.querySelector("#welcomeText");

if (nickname) {
  welcomeText.textContent = nickname + "님, 학습 설정";
}

document.querySelector("#startBtn").addEventListener("click", function () {
  const language = document.querySelector("#language").value;
  const level = document.querySelector("#level").value;
  const job = document.querySelector("#job").value;
  const goal = document.querySelector("#goal").value;

  localStorage.setItem("language", language);
  localStorage.setItem("level", level);
  localStorage.setItem("job", job);
  localStorage.setItem("goal", goal);

  location.href = "quiz.html";
});