const openBtn = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const music = document.getElementById("bgMusic");
const musicStatus = document.getElementById("musicStatus");

const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

openBtn.addEventListener("click", function () {

    // Putar musik ketika tombol ditekan
    music.currentTime = 0;

    music.play()
        .then(() => {
            musicStatus.textContent = "🎵 Musik sedang diputar ❤️";
        })
        .catch((error) => {
            musicStatus.textContent =
                "Musik gagal diputar. Periksa file musik.mpeg";
            console.error(error);
        });

    // Buka surat
    envelope.classList.add("hidden");
    openBtn.classList.add("hidden");
    letter.classList.remove("hidden");

    createHearts();
});

surpriseBtn.addEventListener("click", function () {
    surprise.classList.remove("hidden");
    surpriseBtn.textContent = "I LOVE YOU ❤️";
});

function createHearts() {
    const heartsContainer = document.getElementById("hearts");

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("div");

        heart.className = "heart";
        heart.textContent = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 4) + "s";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }
}