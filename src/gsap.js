import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

gsap.registerPlugin(
  ScrollTrigger,
  DrawSVGPlugin,
  MotionPathPlugin,
  MorphSVGPlugin,
);

export function gsapAnimations() {
  //barre de progression
  if (document.querySelector("#trace-progres")) {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tlProgres = gsap.timeline({
          scrollTrigger: {
            trigger: "#cartes",
            start: "top center",
            end: "bottom center",
            scrub: 1,
            markers: true, // à retirer à la fin
          },
        });

        tlProgres
          .fromTo(
            "#trace-progres",
            { drawSVG: "0%", visibility: "visible" },
            { drawSVG: "100%", ease: "none" },
            0,
          )
          .to(
            "#fusee",
            {
              ease: "none",
              motionPath: {
                path: "#trace-progres",
                align: "#trace-progres",
                alignOrigin: [0.5, 0.5],
                autoRotate: 90,
              },
            },
            0,
          );

        gsap.to("#flamme", {
          morphSVG: "#flamme-grande",
          duration: 0.2,
          ease: "none",
          repeat: -1,
          yoyo: true,
        });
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

  // cards accueil
  const accueilCards = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-lancement",
      start: "top 100%",
      end: "clamp(bottom 70%)",
      scrub: true,
      markers: true,
    },
  });

  accueilCards
    .from("#card-information", { y: 50, opacity: 0, duration: 1, ease: "none" })
    .from("#card-plateformes", { y: 50, opacity: 0, duration: 1, ease: "none" })
    .from("#card-widget", { y: 50, opacity: 0, duration: 1, ease: "none" });
}
