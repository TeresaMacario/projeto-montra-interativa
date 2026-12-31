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

  let lastTrigger = null;
  let arStarted = false;
  let markersCreated = false;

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

  // Marcadores da versão tradicional da montra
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
    if (event.key === "Escape" && !backdrop.hidden) closeTopic();
  });

  // Posições dos marcadores na imagem reconhecida
  const arMarkers = [
    { topic: "lighting", label: "01", x: -0.245, y: 0.336 },
    { topic: "lighting", label: "01", x: -0.015, y: 0.336 },
    { topic: "lighting", label: "01", x: 0.225, y: 0.336 },
    { topic: "leftbag", label: "02", x: -0.22, y: -0.04 },
    { topic: "centerbag", label: "03", x: -0.01, y: 0.088 },
    { topic: "rightbag", label: "04", x: 0.22, y: -0.064 },
    { topic: "shelves", label: "05", x: -0.01, y: -0.128 },
    { topic: "panels", label: "06", x: 0.34, y: 0.016 },
    { topic: "colours", label: "07", x: -0.35, y: 0.04 }
  ];

  function createARMarkers() {
    if (markersCreated) return;

    const target = document.querySelector(
      "[mindar-image-target='targetIndex: 0']"
    );

    if (!target) {
      console.error("Não foi encontrado o alvo da imagem.");
      return;
    }

    arMarkers.forEach(marker => {
      const point = document.createElement("a-entity");

      point.setAttribute("position", {
        x: marker.x,
        y: marker.y,
        z: 0.035
      });

      point.setAttribute("geometry", {
        primitive: "sphere",
        radius: 0.045
      });

      point.setAttribute("material", {
        color: "#a66a3f",
        metalness: 0.1,
        roughness: 0.5
      });

      point.setAttribute("class", "ar-hotspot");
      point.setAttribute("data-topic", marker.topic);
      point.setAttribute("animation__scale", {
        property: "scale",
        from: "1 1 1",
        to: "1.18 1.18 1.18",
        dur: 1000,
        direction: "alternate",
        loop: true
      });

      point.addEventListener("click", () => {
        openTopic(marker.topic, null);
      });

      const label = document.createElement("a-text");
      label.setAttribute("value", marker.label);
      label.setAttribute("align", "center");
      label.setAttribute("color", "#ffffff");
      label.setAttribute("width", "0.35");
      label.setAttribute("position", "0 0 0.05");
      label.setAttribute("side", "double");

      point.appendChild(label);
      target.appendChild(point);
    });

    markersCreated = true;
  }

  function prepareCameraCursor() {
    const camera = scene.querySelector("a-camera");
    if (!camera || camera.querySelector("[ar-cursor]")) return;

    const cursor = document.createElement("a-entity");
    cursor.setAttribute("ar-cursor", "");
    cursor.setAttribute("cursor", {
      fuse: true,
      fuseTimeout: 800
    });
    cursor.setAttribute("raycaster", {
      objects: ".ar-hotspot",
      far: 2
    });

    camera.appendChild(cursor);
  }

  async function startAR() {
    if (!scene) {
      arStatus.textContent = "Não foi possível carregar a experiência AR.";
      return;
    }

    startButton.disabled = true;
    arStatus.textContent = "A preparar a câmara...";

    arContainer.hidden = false;
    normalShowcase.hidden = true;

    prepareCameraCursor();

    try {
      if (!scene.hasLoaded) {
        await new Promise(resolve => {
          scene.addEventListener("loaded", resolve, { once: true });
        });
      }

            const system = scene.systems["mindar-image-system"];

      if (!system) {
        throw new Error("Sistema de reconhecimento não encontrado.");
      }

      // Dá tempo ao navegador para apresentar a cena AR
      await new Promise(resolve => {
        requestAnimationFrame(() => {
          requestAnimationFrame(resolve);
        });
      });

      // Atualiza as dimensões da imagem da câmara
      if (scene.renderer) {
        scene.renderer.setSize(
          arContainer.clientWidth,
          arContainer.clientHeight
        );
      }

      await system.start();
      arStarted = true;
      arStatus.textContent =
        "Câmara ativa. Aponta para a fotografia original da montra.";

    } catch (error) {
      console.error("Erro ao iniciar a experiência AR:", error);
      arStatus.textContent =
        "Não foi possível iniciar a câmara. Verifica as permissões do navegador e tenta novamente.";
      arContainer.hidden = true;
      normalShowcase.hidden = false;
      startButton.disabled = false;
    }
  }

  async function stopAR() {
    if (arStarted && scene.systems["mindar-image-system"]) {
      try {
        await scene.systems["mindar-image-system"].stop();
      } catch (error) {
        console.warn("Não foi possível parar a câmara:", error);
      }
    }

    arStarted = false;
    arContainer.hidden = true;
    normalShowcase.hidden = false;
    startButton.disabled = false;
    arStatus.textContent = "A experiência está pronta a iniciar.";
  }

  if (startButton) {
    startButton.addEventListener("click", startAR);
  }

  if (closeARButton) {
    closeARButton.addEventListener("click", stopAR);
  }

  const target = document.querySelector(
    "[mindar-image-target='targetIndex: 0']"
  );

  if (target) {
    target.addEventListener("targetFound", () => {
      createARMarkers();
      arStatus.textContent =
        "Montra reconhecida! Explora os marcadores para descobrir os conteúdos.";
    });

    target.addEventListener("targetLost", () => {
      arStatus.textContent =
        "Imagem não detetada. Volta a apontar a câmara para a fotografia.";
    });
  }
})();
