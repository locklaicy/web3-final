import './style.css'
import { gsapAnimations } from "./gsap.js"
import '@fontsource/metamorphous';
import '@google/model-viewer'
import "./contact.js";
import sonClic from "./assets/audio/click.mp3"

gsapAnimations()

const interrupteur = document.querySelector(".theme-controller")

if (localStorage.getItem('theme') === 'dark') {
  interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'dark')
  } else {
    localStorage.setItem('theme', 'light')
  }
})

const btnMusique = document.querySelector("#music-controller")
const musique = document.querySelector("#musique")

btnMusique.addEventListener("change", () => {
  if (btnMusique.checked) {
    musique.play()
  } else {
    musique.pause()
  }
})

const sonBtn = document.querySelectorAll(".btn")

sonBtn.forEach((button) => {
  button.addEventListener("click", () => {
    new Audio(sonClic).play()
  })
})
