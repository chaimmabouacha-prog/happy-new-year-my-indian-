// The special message
const message = `You know how special you are to me, so you're definitely one of the first people I want to wish a happy new year!

I wish you a beautiful year full of happiness, success, and all the things you dream of. I hope all your wishes come true... maybe even finding a partner this year! 😭😂

I hope you never stop smiling and laughing just like I know you. You're honestly the funniest person I've ever met!

Stay the same, my Indian. Wishing you nothing but happiness! 🤍`;

const welcome = document.getElementById("welcome");
const letter = document.getElementById("letter");
const messageText = document.getElementById("messageText");
const signature = document.getElementById("signature");

let fireworksTimer;

// YES button
document.getElementById("yesBtn").addEventListener("click", function () {

    const envelope = document.querySelector(".envelope");

    envelope.classList.add("opening");

    startFireworks();

    setTimeout(function () {

        welcome.classList.add("hidden");
        letter.classList.remove("hidden");

        messageText.textContent = "";
        signature.classList.add("hidden");

        startTyping();

    }, 1000);

});


// NO button does absolutely nothing
let yesScale = 1;

document.getElementById("noBtn").addEventListener("click", function () {

    yesScale += 0.25;

    document.getElementById("yesBtn").style.transform =
        `scale(${yesScale})`;

});

// Typing animation
function startTyping() {
    let i = 0;

    const typing = setInterval(function () {
        messageText.textContent += message.charAt(i);
        i++;

        if (i >= message.length) {
            clearInterval(typing);
            signature.classList.remove("hidden");
        }
    }, 35);
}

// Create bubbles
function createBubbles() {
    const bubbles = document.getElementById("bubbles");

    for (let i = 0; i < 45; i++) {
        const bubble = document.createElement("span");

        const size = 8 + Math.random() * 35;

        bubble.className = "bubble";
        bubble.style.width = size + "px";
        bubble.style.height = size + "px";
        bubble.style.left = Math.random() * 100 + "vw";
        bubble.style.animationDuration = (6 + Math.random() * 12) + "s";
        bubble.style.animationDelay = Math.random() * 12 + "s";

        bubbles.appendChild(bubble);
    }
}

createBubbles();

// Fireworks
function startFireworks() {
    if (fireworksTimer) {
        clearInterval(fireworksTimer);
    }

    createFirework();

    fireworksTimer = setInterval(createFirework, 700);
}

function createFirework() {
    const fireworks = document.getElementById("fireworks");

    const x = 10 + Math.random() * 80;
    const y = 10 + Math.random() * 70;

    const colors = ["#ffffff", "#9edcff", "#4da6ff", "#d9efff", "#ffd700"];

    for (let i = 0; i < 24; i++) {
        const spark = document.createElement("span");

        spark.className = "spark";
        spark.style.left = x + "vw";
        spark.style.top = y + "vh";
        spark.style.background = colors[Math.floor(Math.random() * colors.length)];
        spark.style.boxShadow = "0 0 10px white";

        fireworks.appendChild(spark);

        const angle = Math.random() * Math.PI * 2;
        const distance = 30 + Math.random() * 65;

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        spark.animate([
            {
                transform: "translate(0, 0) scale(1)",
                opacity: 1
            },
            {
                transform: `translate(${dx}px, ${dy}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1200,
            easing: "ease-out"
        });

        setTimeout(() => spark.remove(), 1300);
    }
}

// Open Again button
document.getElementById("againBtn").addEventListener("click", function () {
    if (fireworksTimer) {
        clearInterval(fireworksTimer);
    }

    letter.classList.add("hidden");
    welcome.classList.remove("hidden");

    messageText.textContent = "";
    signature.classList.add("hidden");
});