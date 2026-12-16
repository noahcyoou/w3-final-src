import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {
  //barre de progression

  if (document.querySelector("#barre-progres")) {
    gsap.fromTo(
      "#barre-progres",
      { scaleY: 0, transformOrigin: "center top" },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#cartes",
          start: "top center",
          end: "bottom center",
          scrub: 1,
          markers: true, // à retirer à la fin
        },
      },
    );
  }

  //modele 3D
  const vitrine = document.querySelector("#vitrine");

  if (vitrine) {
    const camera = { theta: 0 };

    gsap.to(camera, {
      theta: 360,
      duration: 6,
      ease: "none",
      repeat: -1,
      onUpdate: () => {
        vitrine.cameraOrbit = `${camera.theta}deg 75deg 105%`;
      },
    });
  }
}
