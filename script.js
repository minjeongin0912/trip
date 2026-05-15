// 모바일 메뉴 토글
const menuBtn = document.querySelector(".menu-btn");
const gnb = document.querySelector(".gnb");

if (menuBtn && gnb) {
  menuBtn.addEventListener("click", () => {
    const isOpen = gnb.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  gnb.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      gnb.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 구독 폼 기본 동작
const subscribeForm = document.querySelector(".subscribe-form");

if (subscribeForm) {
  subscribeForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailInput = subscribeForm.querySelector("input[type='email']");

    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    alert("구독 신청이 완료되었습니다. 다음 여행 편지를 기다려 주세요!");
    subscribeForm.reset();
  });
}
