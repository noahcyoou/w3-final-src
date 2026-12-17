import "./style.css";
import heroImg from "./assets/hero.png";
import { gsapAnimations } from "./gsap.js";
import "./contact.js";
import "@google/model-viewer";

gsapAnimations();

// thème
const interrupteur = document.querySelector(".theme-controller");

if (localStorage.getItem("theme") === "dark") {
  interrupteur.checked = true;
}

// Au changement, on sauvegarde
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// Audio
const interrupteurSon = document.querySelector(".mute-toggle");
const media = document.querySelector("#musique");

if (media) {
  media.volume = 0.5;

  if (localStorage.getItem("son") === "muet") {
    media.muted = true;
  }

  document.addEventListener(
    "click",
    () => {
      const position = localStorage.getItem("position-musique");
      if (position !== null) {
        media.currentTime = Number(position);
      }
      media.play();
    },
    { once: true },
  );

  media.addEventListener("timeupdate", () => {
    localStorage.setItem("position-musique", media.currentTime);
  });
}

// bouton mute
if (interrupteurSon) {
  if (localStorage.getItem("son") === "muet") {
    interrupteurSon.checked = true;
  }

  interrupteurSon.addEventListener("change", () => {
    if (interrupteurSon.checked) {
      localStorage.setItem("son", "muet");
      if (media) {
        media.muted = true;
      }
    } else {
      localStorage.setItem("son", "actif");
      if (media) {
        media.muted = false;
      }
    }
  });
}

// effet sonore sur le bouton de thème et le bouton mute
const effet = document.querySelector("#effet-sonore");

if (effet) {
  effet.volume = 0.7;

  [interrupteur, interrupteurSon].forEach((bouton) => {
    if (bouton) {
      bouton.addEventListener("change", () => {
        effet.muted = localStorage.getItem("son") === "muet";
        effet.currentTime = 0;
        effet.play();
      });
    }
  });
}
