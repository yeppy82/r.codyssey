
const button = document.querySelector("#change-button");
const introText = document.querySelector("#intro-text");

button.addEventListener("click", function() {
    introText.textContent = "반갑습니다! 저의 포트폴리오에 오신 것을 환영합니다.";
});
