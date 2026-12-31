(() => {
  const backdrop = document.getElementById("modalBackdrop");
  const closeButton = document.getElementById("modalClose");
  const doneButton = document.getElementById("modalDone");
  let lastTrigger = null;

  function openTopic(key, trigger) {
    const topic = window.MONTRA_TOPICS[key];
    if (!topic) return;
    lastTrigger = trigger || document.activeElement;
    document.getElementById("modalIndex").textContent = `${topic.index} / ÁREA DE APRENDIZAGEM`;
    document.getElementById("modalCategory").textContent = topic.category;
    document.getElementById("modalTitle").textContent = topic.title;
    document.getElementById("modalIntro").textContent = topic.intro;
    document.getElementById("modalTip").textContent = topic.tip;

    const good = document.getElementById("modalGood");
    const avoid = document.getElementById("modalAvoid");
    good.replaceChildren(...topic.good.map(item => { const li = document.createElement("li"); li.textContent = item; return li; }));
    avoid.replaceChildren(...topic.avoid.map(item => { const li = document.createElement("li"); li.textContent = item; return li; }));

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeTopic() {
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  document.querySelectorAll("[data-topic]").forEach(button => {
    button.addEventListener("click", () => openTopic(button.dataset.topic, button));
  });
  closeButton.addEventListener("click", closeTopic);
  doneButton.addEventListener("click", closeTopic);
  backdrop.addEventListener("click", event => { if (event.target === backdrop) closeTopic(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !backdrop.hidden) closeTopic(); });

  document.querySelectorAll(".answer").forEach(answer => {
    answer.addEventListener("click", () => {
      const feedback = document.getElementById("feedback");
      document.querySelectorAll(".answer").forEach(item => {
        item.classList.remove("correct", "incorrect");
        item.disabled = true;
      });
      if (answer.dataset.correct === "true") {
        answer.classList.add("correct");
        feedback.textContent = "Correto! Os focos ajudam a destacar os produtos e a orientar o olhar de quem observa a montra.";
      } else {
        answer.classList.add("incorrect");
        feedback.textContent = "Ainda não. Pensa na forma como a luz pode chamar a atenção para os produtos. A resposta correta é a opção B.";
      }
    });
  });
})();