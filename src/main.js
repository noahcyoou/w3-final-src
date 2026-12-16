import "./style.css";
import heroImg from "./assets/hero.png";
import { gsapAnimations } from "./gsap.js";
import "./contact.js";
import "@google/model-viewer";

gsapAnimations();

const interrupteur = document.querySelector(".theme-controller");

// Au chargement, on vérifie le contenu du localStorage
// et on coche le theme controller selon la condition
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
