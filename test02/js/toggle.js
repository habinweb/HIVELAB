function DeliveryInfo() {
  const infoBtn = document.querySelector(".info-btn");
  const closeBtn = document.querySelector(".close-btn");
  const detailBox = document.querySelector(".arrival-detail-box");

  infoBtn.addEventListener("click", () => {
    detailBox.classList.remove("close");
    detailBox.classList.add("open");
    infoBtn.setAttribute("aria-expanded", "true");
  });

  closeBtn.addEventListener("click", () => {
    detailBox.classList.remove("open");
    detailBox.classList.add("close");
    infoBtn.setAttribute("aria-expanded", "false");
  });
}

function ChanceToggle() {
  const toggleBtn = document.querySelector(".toggle-btn");
  const toggleText = document.querySelector(".toggle-text");
  const toggleBtnImg = document.querySelector(".toggle-btn-img");
  const chanceDetail = document.querySelector(".chance-box__date-box");

  toggleBtn.addEventListener("click", () => {
    if (chanceDetail.classList.contains("open")) {
      chanceDetail.classList.remove("open");
      toggleText.textContent = "펼치기";
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtnImg.classList.remove("open");
    } else {
      chanceDetail.classList.add("open");
      toggleText.textContent = "접기";
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtnImg.classList.add("open");
    }
  });
}

DeliveryInfo();
ChanceToggle();
