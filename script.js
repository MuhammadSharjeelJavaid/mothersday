(function () {
  const body = document.body;
  const opening = document.getElementById("opening");
  const beginBtn = document.getElementById("beginBtn");
  const main = document.getElementById("main");
  const audio = document.getElementById("bgm");
  const audioHint = document.getElementById("audioHint");
  const audioToast = document.getElementById("audioToast");
  const musicToggle = document.getElementById("musicToggle");
  const flowersBtn = document.getElementById("flowersBtn");
  const flowerMessage = document.getElementById("flowerMessage");
  const petalLayer = document.getElementById("petalLayer");

  let hasBegun = false;
  let musicAvailable = true;

  function prepareImages() {
    document.querySelectorAll(".image-shell img").forEach((img) => {
      img.addEventListener("error", () => {
        const shell = img.closest(".image-shell");
        if (shell) shell.classList.add("is-missing");
      });
    });
  }

  async function startMusic() {
    audio.volume = 0.35;
    audio.loop = true;

    try {
      await audio.play();
      musicAvailable = true;
      musicToggle.hidden = false;
      musicToggle.classList.remove("is-muted");
      musicToggle.setAttribute("aria-label", "Pause music");
      musicToggle.setAttribute("aria-pressed", "true");
      audioHint.textContent = "";
    } catch (error) {
      musicAvailable = false;
      musicToggle.hidden = true;
      audioHint.textContent = "Music will begin after you tap the screen.";
      audioToast.textContent = "Music will begin after you tap the screen.";
      audioToast.hidden = false;
      window.setTimeout(() => {
        audioToast.hidden = true;
      }, 5200);
    }
  }

  function revealSite() {
    if (hasBegun) return;
    hasBegun = true;

    startMusic();
    opening.classList.add("is-hidden");
    body.classList.remove("is-locked");
    main.removeAttribute("aria-hidden");

    window.setTimeout(() => {
      opening.setAttribute("aria-hidden", "true");
    }, 900);
  }

  function toggleMusic() {
    if (!musicAvailable) return;

    if (audio.paused) {
      audio.play().then(() => {
        musicToggle.classList.remove("is-muted");
        musicToggle.setAttribute("aria-label", "Pause music");
        musicToggle.setAttribute("aria-pressed", "true");
      }).catch(() => {
        musicAvailable = false;
        musicToggle.hidden = true;
      });
    } else {
      audio.pause();
      musicToggle.classList.add("is-muted");
      musicToggle.setAttribute("aria-label", "Play music");
      musicToggle.setAttribute("aria-pressed", "false");
    }
  }

  function setupRevealAnimations() {
    const items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    });

    items.forEach((item) => observer.observe(item));
  }

  function sendFlowers() {
    flowerMessage.textContent = "Flowers for the woman who made our lives bloom.";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    for (let i = 0; i < 42; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--fall-x", `${Math.random() * 180 - 90}px`);
      petal.style.setProperty("--fall-time", `${3.5 + Math.random() * 2.5}s`);
      petal.style.animationDelay = `${Math.random() * 0.9}s`;
      petal.style.opacity = `${0.55 + Math.random() * 0.45}`;
      petalLayer.appendChild(petal);
      window.setTimeout(() => petal.remove(), 7000);
    }
  }

  prepareImages();
  setupRevealAnimations();

  beginBtn.addEventListener("click", revealSite);
  opening.addEventListener("click", revealSite);
  opening.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      revealSite();
    }
  });
  musicToggle.addEventListener("click", toggleMusic);
  flowersBtn.addEventListener("click", sendFlowers);
}());
