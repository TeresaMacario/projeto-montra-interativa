
(() => {
  const backdrop = document.getElementById("modalBackdrop");
  const closeButton = document.getElementById("modalClose");
  const doneButton = document.getElementById("modalDone");

  const startButton = document.getElementById("startAR");
  const closeARButton = document.getElementById("closeAR");
  const arContainer = document.getElementById("arContainer");
  const arFrame = document.getElementById("arFrame");
  const normalShowcase = document.getElementById("normalShowcase");
  const arStatus = document.getElementById("arStatus");

  let lastTrigger = null;

  function openTopic(key, trigger) {
    const topic = window.MONTRA_TOPICS[key];
    if (!topic) return;

    lastTrigger = trigger || document.activeElement;

    document.getElementById("modalIndex").textContent =
      `${topic.index} / ÁREA DE APRENDIZAGEM`;
    document.getElementById("modalCategory").textContent = topic.category;
    document.getElementById("modalTitle").textContent = topic.title;
    document.getElementById("modalIntro").textContent = topic.intro;
    document.getElementById("modalTip").textContent = topic.tip;

    const good = document.getElementById("modalGood");
    const avoid = document.getElementById("modalAvoid");

    good.replaceChildren(...topic.good.map(item => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }));

    avoid.replaceChildren(...topic.avoid.map(item => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }));

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeTopic() {
    backdrop.hidden = true;
    document.body.style.overflow = "";

    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-topic]").forEach(button => {
    button.addEventListener("click", () => {
      openTopic(button.dataset.topic, button);
    });
  });

  closeButton.addEventListener("click", closeTopic);
  doneButton.addEventListener("click", closeTopic);

  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeTopic();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !backdrop.hidden) {
      closeTopic();
    }
  });

  function startAR() {
    startButton.disabled = true;
    arStatus.textContent = "A preparar a experiência e a câmara...";

    arContainer.hidden = false;
    normalShowcase.hidden = true;

    arFrame.src = "ar.html";
  }

  function stopAR() {
    arFrame.src = "about:blank";

    arContainer.hidden = true;
    normalShowcase.hidden = false;

    startButton.disabled = false;
    arStatus.textContent = "A experiência está pronta a iniciar.";
  }

  startButton.addEventListener("click", startAR);
  closeARButton.addEventListener("click", stopAR);
})();
