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

    // 처음 클릭 횟수는 0
    let count = 0;

    // 숫자 올리기 버튼
    countButton.addEventListener("click", function() {
        count = count + 1;
        countText.textContent = count;
    });

    // 초기화 버튼
    resetButton.addEventListener("click", function() {
        count = 0;
        countText.textContent = count;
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