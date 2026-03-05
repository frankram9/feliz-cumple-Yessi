const phrases = [
 "FELIZ CUMPLEAÑOS MI NIÑA HERMOSA",
 "FELIZ CUMPLEAÑOS A LA MUJER MÁS MARAVILLOSA",
 "ERES INCREÍBLE",
 "CONTIGO EL TIEMPO SE DETIENE ❤️",
 "TU SONRISA ILUMINA MI VIDA 😍",
 "ERES EL SOL QUE ILUMINÓ MI OSCURIDAD 💜",
 "CONTIGO TODO ES MAGIA 🪄"
];

const messagesContainer = document.getElementById("messages");

document.body.addEventListener("click", showMessage);
document.body.addEventListener("touchstart", showMessage);

function showMessage() {
    const msg = document.createElement("div");
    msg.classList.add("message");

    const text = phrases[Math.floor(Math.random() * phrases.length)];
    msg.textContent = text;

    messagesContainer.appendChild(msg);

    /* dura 10 segundos */
    setTimeout(() => {
        msg.remove();
    }, 10000);
}