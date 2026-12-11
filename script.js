const text = `Aku minta maaff yaa sayangkuu cintakuuuu 🥺❤️

Maaf yaa kalau aku masih sering bikin kamu kesel, kecewa, sedih, atau bahkan bikin kamu kepikiran.

Aku sadar aku masih banyak kurangnya. Kadang aku belum bisa memahami perasaan kamu dengan baik. Kadang sikap aku juga masih bikin kamu kecewa.

Tapi percayalah, aku nggak pernah punya niatan buat nyakitin kamu.

Aku nggak mau cuma jadi seseorang yang selalu minta dimengerti, tapi aku juga mau belajar memahami kamu.

Aku mau belajar lebih sabar, lebih peka, lebih dewasa, dan lebih baik dalam memperlakukan kamu.

Kalau ada yang nggak kamu suka dari aku, bilang yaa sayang. Jangan dipendam sendirian.

Aku pengen kita sama-sama memperbaiki semuanya, bukan saling menjauh ketika ada masalah.

Terima kasih sudah bertahan, sudah hadir, dan sudah menjadi bagian dari cerita hidup aku.

Aku mungkin nggak sempurna, tapi perasaan aku ke kamu sungguh-sungguh.

Jangan capek sama aku yaaa cintakuuu.

I LOVE YOUUU SAYANGKUUU! ❤️🥺`;

let index = 0;
let opened = false;

function openLetter() {
  if (opened) return;
  opened = true;

  // Musik langsung diputar saat amplop atau tombol diklik
  const music = document.getElementById("bgMusic");

  if (music) {
    music.currentTime = 0;
    music.play().catch(error => {
      console.error("Musik gagal diputar:", error);
    });
  }

  document.getElementById("intro").style.display = "none";
  document.getElementById("letter").style.display = "block";

  typeText();
}

function typeText() {
  if (index < text.length) {
    document.getElementById("message").textContent += text[index];
    index++;
    setTimeout(typeText, 35);
  }
}

function forgiveMe() {
  document.getElementById("surprise").style.display = "block";
  document.getElementById("forgive").style.display = "none";

  for (let i = 0; i < 60; i++) {
    setTimeout(createHeart, i * 50);
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = ["❤️", "💗", "💕", "💖", "🌸"][Math.floor(Math.random() * 5)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (3 + Math.random() * 4) + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 600);