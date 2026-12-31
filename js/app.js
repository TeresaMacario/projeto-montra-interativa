
(() => {
  const backdrop = document.getElementById("modalBackdrop");
  const closeButton = document.getElementById("modalClose");
  const doneButton = document.getElementById("modalDone");
  const startButton = document.getElementById("startAR");
  const closeARButton = document.getElementById("closeAR");
  const arContainer = document.getElementById("arContainer");
  const normalShowcase = document.getElementById("normalShowcase");
  const arStatus = document.getElementById("arStatus");
  const scene = document.querySelector("a-scene");
  const nftTarget = document.querySelector("a-nft");

  let lastTrigger = null;
  let arStarted = false;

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

  // Pontos da montra tradicional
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

  // Eventos de reconhecimento da fotografia
  if (nftTarget) {
    nftTarget.addEventListener("markerFound", () => {
      arStatus.textContent =
        "Montra reconhecida! A imagem foi detetada pela câmara.";
    });

    nftTarget.addEventListener("markerLost", () => {
      arStatus.textContent =
        "Imagem não detetada. Volta a apontar para a fotografia da montra.";
    });
  }

  // Carregamento dos marcadores NFT
  window.addEventListener("arjs-nft-loaded", () => {
    arStatus.textContent =
      "Marcador carregado. Aponta a câmara para a fotografia original.";
  });

  // Estado da câmara
  window.addEventListener("camera-init", () => {
    arStarted = true;
    arStatus.textContent =
      "Câmara ativa. Aponta para a fotografia original da montra.";
  });

  window.addEventListener("camera-error", () => {
    arStatus.textContent =
      "Não foi possível aceder à câmara. Verifica as permissões do navegador.";
    startButton.disabled = false;
  });

  function startAR() {
    if (!scene || !nftTarget) {
      arStatus.textContent =
        "Não foi possível carregar a experiência AR.";
      return;
    }

    startButton.disabled = true;
    arStatus.textContent = "A preparar a experiência e a câmara...";

    arContainer.hidden = false;
    normalShowcase.hidden = true;

    // Dá tempo ao navegador para apresentar a cena
    requestAnimationFrame(() => {
      if (scene.resize) scene.resize();
    });

    // O AR.js inicia a câmara automaticamente
    // quando a cena é apresentada.
  }

  function stopAR() {
    const video = document.querySelector("#arContainer video");

    if (video && video.srcObject) {
      video.srcObject.getTracks().forEach(track => track.stop());
      video.srcObject = null;
    }

    arStarted = false;
    arContainer.hidden = true;
    normalShowcase.hidden = false;
    startButton.disabled = false;

    arStatus.textContent =
      "A experiência está pronta a iniciar.";
  }

  startButton.addEventListener("click", startAR);
  closeARButton.addEventListener("click", stopAR);

})();
