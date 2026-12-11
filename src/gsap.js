import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"


gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(SplitText)

export function gsapAnimations() {

  // Animation titre hero
  const txt = SplitText.create("#hero-title", { type: "chars" })

  gsap.from(txt.chars, {
    y: -100,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(2)",
    stagger: 0.05     // 👈 une lettre après l'autre
  })


}