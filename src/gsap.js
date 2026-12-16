import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"



gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(SplitText)
gsap.registerPlugin(DrawSVGPlugin)

export function gsapAnimations() {

  // INDEX

  // Animation titre hero
  const txt = SplitText.create("#hero-title", { type: "chars" })

  gsap.from(txt.chars, {
    y: -100,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(2)",
    stagger: 0.05
  })

  // Animation path epee

  gsap.fromTo(
    "#epee",
    { drawSVG: "0%", visibility: "visible" },
    { drawSVG: "100%", duration: 3, ease: "power1.inOut" },
  );

  // JEU

  // Carousel

  gsap.to(".carousel", {
  xPercent: -75, 
  ease: "none", 
  scrollTrigger: {
    trigger: "#carousel",
    start: "top top",
    end: "+=3333", 
    pin: true,
    scrub: 1,
  },
});
}