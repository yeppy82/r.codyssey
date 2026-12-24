const button = document.querySelector("#change-button");
const introText = document.querySelector("#intro-text");

button.addEventListener("click", function() {

    if (introText.textContent === "저를 소개하는 공간입니다.") {

        introText.textContent = "반갑습니다! 저의 포트폴리오에 오신 것을 환영합니다.";
        button.textContent = "처음 문장으로 돌아가기";

    } else {

        introText.textContent = "저를 소개하는 공간입니다.";
        button.textContent = "인사말 바꾸기";

    }
    }); 

    // 클릭 카운터 기능
    const countText = document.querySelector("#count");
    const countButton = document.querySelector("#count-button");
    const resetButton = document.querySelector("#reset-button");

    // 저장된 클릭 횟수를 불러오기
    let count = Number(localStorage.getItem("count")) || 0;

// 화면에 저장된 숫자 표시
countText.textContent = count;
    // 숫자 올리기 버튼
    countButton.addEventListener("click", function() {
     count = count + 1;
    countText.textContent = count;

    // 브라우저에 숫자 저장
    localStorage.setItem("count", count);   
    });

    // 초기화 버튼
    resetButton.addEventListener("click", function() {
        count = 0;
        countText.textContent = count;
        localStorage.setItem("count", 0);
    });
    // 작품 영역 마우스 이벤트
    const workCard = document.querySelector(".work-card");
    const workMessage = document.querySelector("#work-message");

    workCard.addEventListener("mouseenter", function() {
        workMessage.textContent = "작품을 자세히 살펴보세요!";
    });

    workCard.addEventListener("mouseleave", function() {
        workMessage.textContent = "작품 영역에 마우스를 올려보세요.";
    });
    // 문의하기 폼 유효성 검사
    const contactForm = document.querySelector("#contact-form");
    const nameInput = document.querySelector("#name");
    const formResult = document.querySelector("#form-result");
contactForm.addEventListener("submit", function(event) {

    // 페이지가 새로고침되는 것을 방지
    event.preventDefault();
    
    // 입력한 내용 가져오기
    const name = nameInput.value.trim();2
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

       // 이름 검사
    if (name === "") {
        formResult.textContent = "이름을 입력해 주세요.";
        return;
    }

    // 이메일 검사
   // 이메일 형식 검사
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formResult.textContent = "올바른 이메일 주소를 입력해 주세요.";
        return;
    }

    // 문의 내용 검사
    if (message === "") {
        formResult.textContent = "문의 내용을 입력해 주세요.";
        return;
    }

    // 모든 입력이 정상일 때
    formResult.textContent = "문의 내용이 정상적으로 입력되었습니다!";

    contactForm.reset();

});

    // 다크모드 설정 불러오기
    const darkModeButton = document.querySelector("#dark-mode-button");

    let isDarkMode = localStorage.getItem("darkMode") === "true";

    // 저장된 설정 화면에 적용
    if (isDarkMode) {
        document.body.classList.add("dark-mode");
        darkModeButton.textContent = "☀️ 라이트모드";
    }

    // 다크모드 버튼 클릭
    darkModeButton.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        isDarkMode = document.body.classList.contains("dark-mode");

        // 선택한 모드 저장
        localStorage.setItem("darkMode", isDarkMode);

        if (isDarkMode) {
            darkModeButton.textContent = "☀️ 라이트모드";
        } else {
            darkModeButton.textContent = "🌙 다크모드";
        }

    });
    // GitHub 프로필 정보 가져오기
const githubInfo = document.querySelector("#github-info");

async function getGithubInfo() {

    try {
        // GitHub 서버에 정보 요청
        const response = await fetch(
            "https://api.github.com/users/yeppy82"
        );

        // 응답이 정상인지 확인
        if (!response.ok) {
            throw new Error("GitHub 정보를 가져오지 못했습니다.");
        }

        // 받은 데이터를 JavaScript 객체로 변환
        const data = await response.json();

        // 화면에 정보 표시
        githubInfo.innerHTML = `
            <h3>${data.name || data.login}</h3>
            <p>GitHub 아이디: ${data.login}</p>
            <p>공개 저장소: ${data.public_repos}개</p>
            <p>팔로워: ${data.followers}명</p>
            <p>소개: ${data.bio || "등록된 소개가 없습니다."}</p>
            <a href="${data.html_url}" target="_blank">
                GitHub 프로필 방문하기
            </a>
        `;

    } catch (error) {
        githubInfo.textContent =
            "GitHub 정보를 불러오지 못했습니다. 다시 시도해 주세요.";
        console.error(error);
    }
}

// 함수 실행
getGithubInfo();
    // GitHub 저장소 목록 가져오기
async function getGithubRepos() {

    try {
        const response = await fetch(
            "https://api.github.com/users/yeppy82/repos"
        );

        if (!response.ok) {
            throw new Error("저장소 정보를 가져오지 못했습니다.");
        }

        const repos = await response.json();

        // 저장소 목록을 표시할 공간 만들기
        const repoList = document.createElement("div");

        repoList.innerHTML = "<h3>나의 GitHub 저장소</h3>";

       repos.forEach(function(repo) {

    const repoItem = document.createElement("div");

    repoItem.className = "repo-card";

    repoItem.innerHTML = `
        <h4>
            <a href="${repo.html_url}" target="_blank">
                ${repo.name}
            </a>
        </h4>

        <p>${repo.description || "프로젝트 설명이 없습니다."}</p>

        <small>
            ⭐ ${repo.stargazers_count}
            | 언어: ${repo.language || "미지정"}
        </small>
    `;

    repoList.appendChild(repoItem);

});

        githubInfo.appendChild(repoList);

    } catch (error) {
        console.error(error);
    }
}

// 저장소 목록 함수 실행
getGithubRepos();