const marketSections = document.querySelectorAll(".market-sec");

marketSections.forEach((section) => {
  const tabs = section.querySelectorAll(".tab-button");
  const contents = section.querySelectorAll(".product-inner");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;

      tabs.forEach((t) => t.classList.remove("active"));
      contents.forEach((content) => content.classList.remove("active"));

      tab.classList.add("active");

      const activeContent = section.querySelector(
        `.product-inner[data-content="${target}"]`,
      );

      if (activeContent) {
        activeContent.classList.add("active");
      }
    });
  });
});
