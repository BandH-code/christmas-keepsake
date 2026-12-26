// ==========================================
// 1. EDITABLE PASSWORDS & PRIVATE LETTERS
// ==========================================
const VAULT_DATA = {
  sis: {
    code: "SEP14QUEEN",
    title: "To My Dearest Sister,",
    paragraphs: [
      "Happy holidays to one of the strongest, most generous people I know. Watching you step into motherhood this year and into this season as a fiancée and a mama while still holding space for everyone else has been nothing short of inspiring. You carry so much behind the scenes, often without asking for credit, and I want to make sure you hear how deeply appreciated you are.",
      "You carry so much grace, warmth, and strength, and you make everything around you shine 😊. This festive season, please give yourself permission to slow down. Set down the mental checklist for a few hours, put your feet up, and relax. You deserve rest that isn't just a pause between tasks, and you deserve joy that belongs to you alone.",
      "Here is to a new year filled with good sleep whenever you can get it 🤣🤣, family that catches you when you're tired, and dreams of your own that get just as much care as everyone else's.",
      "Love always, Merry Christmas ❣️"
    ]
  },
  bro: {
    code: "RING1009",
    title: "To My Bro,",
    paragraphs: [
      "Wishing you a really good, grounding festive season. Thank you for the quiet and loud ways you anchor your home for the late-night shifts, the errands, the patience, and the way you keep both my sister and your son smiling even when everyone is running on fumes. Being a new dad changes the rhythm of everything, and you've met it with heart.",
      "More than anything, watching you step up as a partner and a dad has been incredible. The joy, patience, and love you bring into their lives shows in every single smile.",
      "I hope you get some genuine downtime over this break. No to-do lists, no pressure to fix every problem at once just good food and a proper reset before the new calendar kicks in. Here's to good health, strong shoulders, a few well-earned laughs, and another year of building a life you're proud of. Thank you for taking such amazing care of my sister and my favorite little guy.",
      "Cheers, Merry Christmas ❣️"
    ]
  },
  son: {
    code: "CRIB2504", // Mom has "CRIB", Dad has "2504"
    title: "To Our Little Champ,",
    paragraphs: [
      "Happy first big holidays, little man! Right now you're still tiny, bundled up in winter coats and throwing legendary '2 AM crib parties,' so Mom and Dad are going to read this to you.",
      "This year has been such a gift just watching you grow. I hope your festive season is filled with soft blankets, warm baths, gentle music, safe adventures, and arms that never get tired of holding you.",
      "As you grow up, I hope you always know how wildly loved you are not just by your amazing parents, who already wrap their whole world around your smile, but by me too. Keep bringing the chaos, the giggles, and the magic. Merry Christmas, little superstar! ❣️"
    ]
  }
};

// ==========================================
// 2. STORYBOOK PAGES (UPDATED SWAPS & QUOTES)
// ==========================================
const PHOTOS = [
  { src: "assets/pic1.jpeg", quote: "Mom & little champ ♥", note: "Bundled up and glowing in the cold." },
  { src: "assets/pic2.jpeg", quote: "Dad & little champ ♥", note: "Lifting your whole world toward the sky." },
  { src: "assets/pic3.jpeg", quote: "Pure winter royalty 👑", note: "Zero mud in sight, just cozy smiles." },
  { src: "assets/pic4.jpeg", quote: "Mama’s brave heart ♥", note: "Still looking iconic in sub-zero air." },
  { src: "assets/pic5.jpeg", quote: "Big hugs, tiny boots 🤍", note: "A hug that melts December." },
  { src: "assets/pic6.jpeg", quote: "Side by side in the frost ❄️", note: "The warmest trio in any blizzard." },
  { src: "assets/pic7.jpeg", quote: "Dad’s proudest badge ♥", note: "Carry-on mode: activated." },
  { src: "assets/pic8.jpeg", quote: "Three smiles, one selfie 📸", note: "No filter needed when you’re this iconic." },
  { src: "assets/pic9.jpeg", quote: "Quiet magic in the snow 🌨️", note: "Peace, warmth, and togetherness." },
  { src: "assets/pic10.jpeg", quote: "Golden hour ✨", note: "Sunbeams + little champ = perfection." },
  { src: "assets/pic11.jpeg", quote: "Mama’s mini shadow ♥", note: "Wrapped in warmth, giggles, and pure love." },
  { src: "assets/pic12.jpeg", quote: "2 AM crib energy 🍼", note: "The boss of the whole house." },
  { src: "assets/pic13.jpeg", quote: "The promise that started it 💍", note: "A sparkle that changed everything." },
  { src: "assets/pic14.jpeg", quote: "Chief & little sidekick ✨", note: "Adventures start right here." },
  { src: "assets/pic15.jpeg", quote: "Where forever began ✨", note: "Surrounded by love and celebration." },
  { src: "assets/pic16.jpeg", quote: "Two hearts, one rhythm ♥", note: "Sweetness in every snapshot." }
];

// ==========================================
// 3. AUTOPLAY MUSIC (SOFT VOLUME) & ENVELOPE
// ==========================================
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const vinylDisc = document.getElementById("vinyl-disc");
const vinylLabel = document.getElementById("vinyl-label");
const waxSealBtn = document.getElementById("wax-seal-btn");
const envelopeScene = document.getElementById("envelope-scene");
const envelopeShell = document.getElementById("envelope-shell");
const envelopeScreen = document.getElementById("envelope-screen");
const mainExperience = document.getElementById("main-experience");

bgMusic.volume = 0.28;
let isPlaying = false;

function setMusicState(play) {
  bgMusic.volume = 0.28;
  if (play) {
    bgMusic.play().then(() => {
      isPlaying = true;
      vinylDisc.classList.add("spinning");
      vinylLabel.textContent = "Mistletoe • Soft";
    }).catch(() => {
      isPlaying = false;
    });
  } else {
    bgMusic.pause();
    isPlaying = false;
    vinylDisc.classList.remove("spinning");
    vinylLabel.textContent = "Play Music";
  }
}

window.addEventListener("DOMContentLoaded", () => {
  setMusicState(true);
});

document.addEventListener("pointerdown", () => {
  if (!isPlaying) setMusicState(true);
}, { once: true });

waxSealBtn.addEventListener("click", () => {
  setMusicState(true);
  envelopeShell.classList.add("open");
  setTimeout(() => {
    envelopeScene.classList.add("leaving");
  }, 850);
  setTimeout(() => {
    envelopeScreen.classList.add("hidden");
    mainExperience.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1450);
});

musicToggle.addEventListener("click", () => {
  setMusicState(!isPlaying);
});

// ==========================================
// 4. SEAMLESS IN-PLACE STORYBOOK & FLIPS
// ==========================================
let currentIdx = 0;
let isTurning = false;

const bookFrame = document.getElementById("book-frame");
const bookCover = document.getElementById("book-cover");
const flipControls = document.getElementById("flipbook-controls");
const turningLeaf = document.getElementById("turning-leaf");
const bookImg = document.getElementById("book-img");
const bookQuote = document.getElementById("book-quote");
const bookSubnote = document.getElementById("book-subnote");
const bookSpreadLabel = document.getElementById("book-spread-label");

function toRoman(num) {
  const map = [
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
  ];
  let out = "";
  for (const [val, sym] of map) {
    while (num >= val) {
      out += sym;
      num -= val;
    }
  }
  return out;
}

function setBookContent(index) {
  const item = PHOTOS[index];
  bookImg.src = item.src;
  bookImg.alt = item.quote;
  bookQuote.textContent = item.quote;
  bookSubnote.textContent = item.note;
  bookSpreadLabel.textContent = `Page ${toRoman(index + 1)}`;
}

setBookContent(0);

bookCover.addEventListener("click", () => {
  bookFrame.classList.add("opened");
  flipControls.classList.remove("hidden");
});

document.getElementById("close-book-btn").addEventListener("click", () => {
  flipControls.classList.add("hidden");
  bookFrame.classList.remove("opened");
});

function flipPage(direction) {
  if (isTurning) return;
  isTurning = true;

  const animClass = direction === "next" ? "turn-next" : "turn-prev";
  turningLeaf.classList.remove("turn-next", "turn-prev");
  void turningLeaf.offsetWidth;
  turningLeaf.classList.add(animClass);

  setTimeout(() => {
    currentIdx = direction === "next"
      ? (currentIdx + 1) % PHOTOS.length
      : (currentIdx - 1 + PHOTOS.length) % PHOTOS.length;
    setBookContent(currentIdx);
  }, 220);

  setTimeout(() => {
    turningLeaf.classList.remove("turn-next", "turn-prev");
    isTurning = false;
  }, 540);
}

document.getElementById("prev-btn").addEventListener("click", () => flipPage("prev"));
document.getElementById("next-btn").addEventListener("click", () => flipPage("next"));

// ==========================================
// 5. LIVING FRAME + CENTER SLIDESHOW
// ==========================================
const collageLeft = document.getElementById("collage-left");
const collageRight = document.getElementById("collage-right");
const spotlightImg = document.getElementById("spotlight-img");
const spotlightCaption = document.getElementById("spotlight-caption");

PHOTOS.forEach((photo, i) => {
  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.quote;
  if (i < 8) collageLeft.appendChild(img);
  else collageRight.appendChild(img);
});

let spotIdx = 0;
spotlightImg.src = PHOTOS[0].src;
spotlightImg.alt = PHOTOS[0].quote;
spotlightCaption.textContent = PHOTOS[0].quote;

setInterval(() => {
  spotIdx = (spotIdx + 1) % PHOTOS.length;
  spotlightImg.classList.add("fade-swap");
  spotlightCaption.classList.add("fade-swap");

  setTimeout(() => {
    spotlightImg.src = PHOTOS[spotIdx].src;
    spotlightImg.alt = PHOTOS[spotIdx].quote;
    spotlightCaption.textContent = PHOTOS[spotIdx].quote;

    requestAnimationFrame(() => {
      spotlightImg.classList.remove("fade-swap");
      spotlightCaption.classList.remove("fade-swap");
    });
  }, 550);
}, 4200);

// ==========================================
// 6. PASSWORD VAULTS & MODAL
// ==========================================
const modal = document.getElementById("letter-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

document.querySelectorAll(".vault-card").forEach((card) => {
  const personKey = card.dataset.person;
  const input = card.querySelector(".code-input");
  const btn = card.querySelector(".unlock-btn");
  const err = card.querySelector(".error-msg");

  function attemptUnlock() {
    const entered = input.value.trim().toUpperCase().replace(/\s+/g, "");
    const entry = VAULT_DATA[personKey];

    if (entered === entry.code) {
      err.textContent = "";
      modalTitle.textContent = entry.title;
      modalBody.innerHTML = entry.paragraphs.map((p) => `<p>${p}</p>`).join("");
      modal.classList.remove("hidden");
    } else {
      err.textContent = "Not quite! Check your secret clue and try again.";
    }
  }

  btn.addEventListener("click", attemptUnlock);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") attemptUnlock();
  });
});

document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

// ==========================================
// 7. SUBTLE SNOWFALL ANIMATION
// ==========================================
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let flakes = [];

function resizeSnow() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeSnow);
resizeSnow();

for (let i = 0; i < 65; i++) {
  flakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 1,
    d: Math.random() * 0.8 + 0.3
  });
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 250, 240, 0.75)";
  ctx.beginPath();
  flakes.forEach((f) => {
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  });
  ctx.fill();
  flakes.forEach((f) => {
    f.y += f.d;
    f.x += Math.sin(f.y * 0.01) * 0.3;
    if (f.y > canvas.height) {
      f.y = -5;
      f.x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(drawSnow);
}
drawSnow();