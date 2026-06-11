function setNickname() {
  const nickname = prompt("닉네임을 입력해주세요.");

  if (nickname === null || nickname.trim() === "") {
    alert("닉네임이 입력되지 않았습니다.");
    return;
  }

  localStorage.setItem("nickname", nickname);
  alert(nickname + "님, 환영합니다!");
}

function createLayout(pageInfo, contentHtml) {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <header class="header">
      <h1 class="logo" onclick="location.href='index.html'">
        <span class="logo-co">CO</span><span class="logo-dev">DEV</span>
      </h1>
      <button class="menu-btn" onclick="location.href='mypage.html'" aria-label="마이페이지">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>

    <main class="main-page">
      <section class="editor-wrap">
        <aside class="editor-sidebar">
          <button onclick="location.href='index.html'" title="메인">🏠</button>
          <button onclick="location.href='setting.html'" title="학습설정">⚙️</button>
          <button onclick="location.href='quiz.html'" title="문제풀이">📝</button>
          <button onclick="location.href='coding.html'" title="코딩테스트">💻</button>
          <button onclick="location.href='mypage.html'" title="마이페이지">🪪</button>
        </aside>

        <section class="editor-main">
          <div class="tab-menu">
            <span class="tab active">
              <span class="html-icon">&lt;&gt;</span> ${pageInfo.html}
            </span>
            <span class="tab">
              <span class="js-icon">JS</span> ${pageInfo.js}
            </span>
            <span class="tab">
              <span class="css-icon">#</span> style.css
            </span>
          </div>

          <section class="vscode-box">
            ${contentHtml}
          </section>
        </section>
      </section>
    </main>
  `;
}