createLayout(
  {
    html: "index.html",
    js: "index.js"
  },
  `
    <div class="main-buttons">
      <button id="nicknameBtn">닉네임 설정하기</button>
      <button onclick="location.href='setting.html'">프로그래밍 언어 학습하기</button>
      <button onclick="location.href='coding.html'">코딩 테스트 문제 풀기</button>
    </div>
  `
);

document.querySelector("#nicknameBtn").addEventListener("click", function () {
  const nickname = prompt("닉네임을 입력해주세요.");

  if (nickname === null || nickname.trim() === "") {
    alert("닉네임이 입력되지 않았습니다.");
    return;
  }

  localStorage.setItem("nickname", nickname);
  alert(nickname + "님, 환영합니다!");
});