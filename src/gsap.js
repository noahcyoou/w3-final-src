import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {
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
}
