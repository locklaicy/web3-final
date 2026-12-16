import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);
gsap.registerPlugin(DrawSVGPlugin);

export function gsapAnimations() {
  // INDEX

  // Animation titre hero
  const txt = SplitText.create("#hero-title", { type: "chars" });

  gsap.from(txt.chars, {
    y: -100,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(2)",
    stagger: 0.05,
  });

  // Animation path epee

  gsap.fromTo(
    "#epee",
    { drawSVG: "0%", visibility: "visible" },
    { drawSVG: "100%", duration: 3, ease: "power1.inOut" },
  );

  // JEU

  // Concept & Univers

  gsap.from("#card-hero", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: "#card-hero",
      start: "top 50%",
    },
  });

  // Parcours

  let animationCarte = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: {
    trigger: "#groupeNiv",
    start: "top 60%",
    end: "bottom bottom", 
    scrub: 1,
  }
});

animationCarte.from("#niv1", { x: -300, autoAlpha: 0, })
animationCarte.from("#niv2", { scale: 0.5, autoAlpha: 0, }, ) 
animationCarte.from("#niv3", { rotation: 360, autoAlpha: 0, })
}
