const startDate = new Date("2025-06-20");

function updateCounter() {

    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("counter").innerHTML =
        `${days} Days ${hours} Hours ${mins} Minutes ${secs} Seconds`;
}

setInterval(updateCounter, 1000);
updateCounter();

document.getElementById("loveBtn").addEventListener("click", () => {
    document.getElementById("letter").style.display = "flex";
});

function closeLetter() {
    document.getElementById("letter").style.display = "none";
}

window.closeLetter = closeLetter;

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration =
        (Math.random() * 3 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);