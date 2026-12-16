import emailjs from "@emailjs/browser"

const formulaire = document.querySelector("#formulaire-contact")

if (formulaire) {
  // Initialisation
  emailjs.init({ publicKey: "nZKPIlHcavJWQYksE" })

  const SERVICE_ID = "locklaicy"
  const TEMPLATE_ID = "template_contact"

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector("#retour-envoi")

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault() // évite le rechargement de la page
    bouton.disabled = true // évite les envois en double

    const templateParams = {
      mon_sujet: formulaire.sujet.value,     // <input name="sujet">
      mon_message: formulaire.message.value, // <textarea name="message">
      email: formulaire.courriel.value,      // <input name="courriel">
    }

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        // ✅ Succès
        retour.className = "alert alert-success"
        retour.textContent = "Merci pour le super message, il sera lu et chaleuresement accueilli <3"
        formulaire.reset()
        // + son, animation 🤷
      })
      .catch(() => {
        // ❌ Erreur
        retour.className = "alert alert-error"
        retour.textContent = "Oupsi doopsy, on dirait que ça n'a pas fonctionné. #Flop..."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}