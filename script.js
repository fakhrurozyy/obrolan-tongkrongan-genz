const categories = [
  {
    id: "relationship",
    name: "Relationship & Situationship",
    icon: "❤️",
    description: "Topik soal gebetan, mantan, red flag, effort, dan hubungan modern.",
    topics: [
      { level: "easy", text: "Menurutmu first date yang ideal itu seperti apa?" },
      { level: "easy", text: "Lebih suka orang yang ekspresif atau kalem saat pendekatan?" },
      { level: "easy", text: "Apa green flag sederhana yang sering diremehkan?" },
      { level: "medium", text: "Pernah suka sama orang yang sebenarnya tidak cocok denganmu?" },
      { level: "medium", text: "Lebih sakit di-ghosting atau ditolak langsung?" },
      { level: "medium", text: "Menurutmu effort dalam hubungan harus terlihat atau cukup dirasakan?" },
      { level: "deep", text: "Apa pola hubungan yang ingin kamu ubah dari dirimu sendiri?" },
      { level: "deep", text: "Hal apa yang paling kamu takutkan saat mulai percaya pada seseorang?" },
      { level: "chaos", text: "Balikan sama mantan atau baca semua chat lamamu di depan tongkrongan?" },
      { level: "chaos", text: "Pasangan sempurna tapi playlist musiknya selalu kamu benci, lanjut atau tidak?" },
      { level: "chaos", text: "Dighosting 3 hari atau dibalas cepat tapi cuma 'wkwk'?" }
    ]
  },
  {
    id: "friendship",
    name: "Friendship & Circle",
    icon: "👥",
    description: "Topik tentang teman dekat, circle, loyalitas, dan rasa sendirian.",
    topics: [
      { level: "easy", text: "Circle kecil tapi dekat atau banyak kenalan tapi tidak terlalu dekat?" },
      { level: "easy", text: "Teman seperti apa yang bikin kamu nyaman jadi diri sendiri?" },
      { level: "easy", text: "Aktivitas paling sederhana yang seru kalau dilakukan bareng teman?" },
      { level: "medium", text: "Pernah merasa sendirian padahal sedang bersama banyak orang?" },
      { level: "medium", text: "Apa alasan paling masuk akal untuk menjauh dari seorang teman?" },
      { level: "medium", text: "Menurutmu teman harus selalu ada atau cukup hadir saat penting?" },
      { level: "deep", text: "Siapa teman yang paling banyak mengubah cara pandangmu?" },
      { level: "deep", text: "Apa hal yang belum pernah kamu bilang ke teman dekatmu?" },
      { level: "chaos", text: "Semua temanmu tahu isi notes HP-mu atau semua story close friends-mu bocor?" },
      { level: "chaos", text: "Satu circle liburan gratis, tapi satu orang harus jadi panitia semua urusan. Siapa?" },
      { level: "chaos", text: "Teman telat 2 jam tapi traktir, dimaafkan atau tetap kesal?" }
    ]
  },
  {
    id: "money",
    name: "Money & Survival",
    icon: "💸",
    description: "Topik uang, gaya hidup, impulsive buying, dan realita bertahan hidup.",
    topics: [
      { level: "easy", text: "Kalau dapat 500 ribu hari ini, kamu pakai untuk apa?" },
      { level: "easy", text: "Pengeluaran kecil apa yang ternyata paling sering menguras uangmu?" },
      { level: "easy", text: "Makanan murah yang menurutmu tidak pernah gagal?" },
      { level: "medium", text: "Menurutmu gaji ideal umur 25 itu berapa?" },
      { level: "medium", text: "Pilih kerja passion tapi gaji kecil atau kerja biasa tapi gaji aman?" },
      { level: "medium", text: "Apa pembelian paling bodoh yang pernah kamu lakukan?" },
      { level: "deep", text: "Apa ketakutan terbesarmu soal uang dan masa depan?" },
      { level: "deep", text: "Kapan kamu pertama kali merasa harus benar-benar mandiri secara finansial?" },
      { level: "chaos", text: "Dapat 100 juta tapi harus habis dalam 24 jam, kamu beli apa?" },
      { level: "chaos", text: "Kaya tapi tidak terkenal atau terkenal tapi dompet pas-pasan?" },
      { level: "chaos", text: "Gratis kopi seumur hidup atau gratis makan malam seumur hidup?" }
    ]
  },
  {
    id: "career",
    name: "Career & Future",
    icon: "🚀",
    description: "Topik karier, kuliah, kerja, mimpi, burnout, dan masa depan.",
    topics: [
      { level: "easy", text: "Pekerjaan impianmu waktu kecil apa?" },
      { level: "easy", text: "Lebih suka WFH, WFO, atau hybrid?" },
      { level: "easy", text: "Skill apa yang paling ingin kamu kuasai tahun ini?" },
      { level: "medium", text: "Apa hal yang bikin kamu paling cemas soal masa depan?" },
      { level: "medium", text: "Kalau gagal total 3 tahun ke depan, apa plan B-mu?" },
      { level: "medium", text: "Menurutmu kuliah masih relevan untuk karier sekarang?" },
      { level: "deep", text: "Apa definisi sukses yang benar-benar kamu pilih sendiri, bukan ikut orang lain?" },
      { level: "deep", text: "Apa mimpi yang kamu pendam karena takut dianggap tidak realistis?" },
      { level: "chaos", text: "Kerja gaji besar tapi bos toxic atau gaji sedang tapi hidup tenang?" },
      { level: "chaos", text: "Kalau AI mengambil pekerjaanmu besok, kamu jualan apa?" },
      { level: "chaos", text: "Jadi CEO umur 25 tapi stres terus atau santai tapi karier biasa saja?" }
    ]
  },
  {
    id: "ai",
    name: "AI & Internet Era",
    icon: "🤖",
    description: "Topik tentang AI, internet, social media, dan hidup digital.",
    topics: [
      { level: "easy", text: "Aplikasi apa yang paling sering kamu buka tanpa sadar?" },
      { level: "easy", text: "AI paling sering kamu pakai untuk apa?" },
      { level: "easy", text: "Lebih susah hidup tanpa internet atau tanpa musik?" },
      { level: "medium", text: "Menurutmu AI bikin manusia lebih produktif atau lebih malas?" },
      { level: "medium", text: "Apa hal paling aneh yang pernah kamu tanyakan ke AI?" },
      { level: "medium", text: "Social media lebih banyak membantu atau merusak hidupmu?" },
      { level: "deep", text: "Apakah kamu merasa versi online-mu berbeda dari dirimu yang asli?" },
      { level: "deep", text: "Apa yang paling kamu takutkan dari masa depan internet?" },
      { level: "chaos", text: "Semua search history-mu bocor atau semua draft caption-mu bocor?" },
      { level: "chaos", text: "Punya AI pribadi yang jujur brutal atau AI yang selalu menenangkanmu?" },
      { level: "chaos", text: "Hidup tanpa TikTok atau tanpa YouTube selama setahun?" }
    ]
  },
  {
    id: "deep",
    name: "Deep Talk",
    icon: "🌙",
    description: "Topik reflektif untuk obrolan yang lebih jujur dan bermakna.",
    topics: [
      { level: "easy", text: "Apa hal kecil yang akhir-akhir ini membuatmu bersyukur?" },
      { level: "easy", text: "Tempat seperti apa yang bikin kamu merasa tenang?" },
      { level: "easy", text: "Kalau bisa istirahat penuh sehari, kamu mau ngapain?" },
      { level: "medium", text: "Apa hal yang sedang kamu pelajari tentang dirimu sendiri?" },
      { level: "medium", text: "Apa satu kebiasaan yang ingin kamu tinggalkan?" },
      { level: "medium", text: "Kapan terakhir kali kamu merasa benar-benar bangga pada diri sendiri?" },
      { level: "deep", text: "Apa luka lama yang masih memengaruhi caramu mengambil keputusan?" },
      { level: "deep", text: "Apa yang kamu harap orang lain lebih pahami tentang dirimu?" },
      { level: "deep", text: "Apa hal yang belum selesai dalam hidupmu, tapi kamu terus pura-pura baik-baik saja?" },
      { level: "chaos", text: "Kalau semua orang bisa membaca satu emosi terbesarmu hari ini, apa yang akan terlihat?" },
      { level: "chaos", text: "Jujur ke semua orang selama seminggu atau tidak boleh bicara selama seminggu?" }
    ]
  },
  {
    id: "chaos",
    name: "Chaos Mode",
    icon: "😈",
    description: "Topik absurd, lucu, dan debat receh untuk memecah suasana.",
    topics: [
      { level: "easy", text: "Makanan yang menurutmu overrated tapi banyak orang suka?" },
      { level: "easy", text: "Kebiasaan random apa yang kamu punya tapi jarang disadari orang?" },
      { level: "easy", text: "Kalau jadi meme, kamu jadi meme tentang apa?" },
      { level: "medium", text: "Lebih malu jatuh di tempat ramai atau salah kirim chat ke grup keluarga?" },
      { level: "medium", text: "Satu hal receh yang langsung bikin mood kamu rusak?" },
      { level: "medium", text: "Kalau semua orang punya rating seperti aplikasi, ratingmu berapa?" },
      { level: "chaos", text: "Semua chatmu bocor atau semua foto galerimu bocor?" },
      { level: "chaos", text: "Tidak bisa bohong selamanya atau semua orang tahu saat kamu bohong?" },
      { level: "chaos", text: "Makan nasi tanpa lauk sebulan atau minum kopi tanpa gula seumur hidup?" },
      { level: "chaos", text: "Jadi viral karena prestasi atau viral karena kejadian memalukan tapi dapat uang?" },
      { level: "chaos", text: "Bangun tidur jadi karakter terakhir yang kamu tonton. Aman atau kacau?" }
    ]
  },
  {
    id: "hottake",
    name: "Hot Take",
    icon: "🔥",
    description: "Topik opini tajam untuk debat santai tanpa harus terlalu serius.",
    topics: [
      { level: "easy", text: "Makanan pedas itu nikmat atau cuma ajang pamer tahan sakit?" },
      { level: "easy", text: "Nonton film di bioskop masih worth it atau tidak?" },
      { level: "easy", text: "Lebih penting vibes tempat nongkrong atau rasa makanannya?" },
      { level: "medium", text: "Cowok dan cewek bisa benar-benar berteman tanpa rasa?" },
      { level: "medium", text: "Kuliah penting karena ilmu atau karena relasi dan ijazah?" },
      { level: "medium", text: "Cinta bisa kalah sama uang?" },
      { level: "deep", text: "Apakah ambisi besar selalu mengorbankan ketenangan hidup?" },
      { level: "deep", text: "Apakah semua orang harus punya tujuan hidup yang jelas?" },
      { level: "chaos", text: "Orang yang bales chat lama itu sibuk atau memang tidak tertarik?" },
      { level: "chaos", text: "Lebih red flag: terlalu sering posting pasangan atau tidak pernah posting sama sekali?" },
      { level: "chaos", text: "Lagu viral berarti lagu bagus atau cuma algoritma menang?" }
    ]
  },
  {
    id: "music",
    name: "Music & Vibes",
    icon: "🎵",
    description: "Topik musik Indonesia, global hits, nostalgia, mood, dan playlist hidup.",
    topics: [
      { level: "easy", text: "Lagu apa yang paling sering kamu putar minggu ini?" },
      { level: "easy", text: "Lagu Indonesia yang paling menggambarkan hidupmu sekarang apa?" },
      { level: "easy", text: "Kalau hidupmu punya soundtrack hari ini, lagu apa yang diputar?" },
      { level: "medium", text: "Artis Indonesia yang menurutmu paling punya lirik relate?" },
      { level: "medium", text: "Lagu luar negeri apa yang diam-diam kamu suka karena TikTok?" },
      { level: "medium", text: "Musik era 2010-an lebih enak atau musik sekarang?" },
      { level: "deep", text: "Lagu apa yang langsung mengingatkanmu ke seseorang?" },
      { level: "deep", text: "Album atau lagu apa yang pernah menemani masa sulitmu?" },
      { level: "chaos", text: "Harus dengar satu lagu viral TikTok seumur hidup atau tidak boleh dengar musik sebulan?" },
      { level: "chaos", text: "Playlist-mu dibuka publik sekarang. Kamu percaya diri atau panik?" },
      { level: "chaos", text: "Konser gratis artis favorit tapi harus pergi dengan mantan. Berangkat atau tidak?" }
    ]
  },
  {
    id: "entertainment",
    name: "Entertainment & Pop Culture",
    icon: "🎬",
    description: "Topik film, series, anime, game, YouTube, TikTok, dan budaya internet.",
    topics: [
      { level: "easy", text: "Film atau series terakhir yang benar-benar kamu nikmati?" },
      { level: "easy", text: "Creator Indonesia yang paling sering kamu tonton siapa?" },
      { level: "easy", text: "Game masa kecil yang paling berkesan buatmu?" },
      { level: "medium", text: "Karakter fiksi yang menurutmu paling relate dengan dirimu?" },
      { level: "medium", text: "Anime, film, atau series yang menurutmu overrated?" },
      { level: "medium", text: "Lebih suka konten panjang di YouTube atau video pendek di TikTok?" },
      { level: "deep", text: "Cerita fiksi apa yang pernah mengubah cara pandangmu?" },
      { level: "deep", text: "Kalau hidupmu dijadikan film, genrenya apa?" },
      { level: "chaos", text: "Masuk dunia film terakhir yang kamu tonton atau game terakhir yang kamu mainkan?" },
      { level: "chaos", text: "Semua orang tahu tontonan guilty pleasure-mu atau semua orang tahu search history YouTube-mu?" },
      { level: "chaos", text: "Jadi karakter utama tapi hidup penuh masalah atau jadi karakter sampingan tapi hidup aman?" }
    ]
  },
  {
    id: "life",
    name: "Life & Daily Stories",
    icon: "🌍",
    description: "Topik ringan tentang keseharian, kebiasaan, makanan, dan cerita random.",
    topics: [
      { level: "easy", text: "Hal paling random yang terjadi minggu ini apa?" },
      { level: "easy", text: "Makanan yang bisa kamu makan setiap hari tanpa bosan?" },
      { level: "easy", text: "Tempat nongkrong ideal menurutmu seperti apa?" },
      { level: "medium", text: "Kebiasaan kecil apa yang membuat hidupmu sedikit lebih rapi?" },
      { level: "medium", text: "Apa hal sederhana yang paling sering kamu tunda?" },
      { level: "medium", text: "Kalau bisa mengulang satu hari tahun ini, hari apa yang kamu pilih?" },
      { level: "deep", text: "Apa perubahan kecil yang diam-diam membuat hidupmu lebih baik?" },
      { level: "deep", text: "Apa hal yang kamu rindukan dari versi dirimu yang dulu?" },
      { level: "chaos", text: "Bangun tidur dengan rambut selalu bagus atau outfit selalu cocok?" },
      { level: "chaos", text: "Tidak pernah antre lagi atau tidak pernah kena macet lagi?" },
      { level: "chaos", text: "Bisa teleport ke warung favorit atau selalu dapat diskon 50% di semua kopi?" }
    ]
  }
];

const levelLabels = {
  easy: "Easy",
  medium: "Medium",
  deep: "Deep",
  chaos: "Chaos"
};

const categorySelect = document.getElementById("categorySelect");
const levelSelect = document.getElementById("levelSelect");
const timerSelect = document.getElementById("timerSelect");
const topicCategory = document.getElementById("topicCategory");
const topicLevel = document.getElementById("topicLevel");
const topicText = document.getElementById("topicText");
const copyStatus = document.getElementById("copyStatus");
const timerDisplay = document.getElementById("timerDisplay");
const categoryGrid = document.getElementById("categoryGrid");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

let currentTopic = "";
let timerSeconds = 60;
let remainingSeconds = 60;
let timerInterval = null;

function init() {
  fillCategoryOptions();
  renderCategoryCards();
  updateTimerFromSelect();
  bindEvents();
}

function fillCategoryOptions() {
  categorySelect.innerHTML = `
    <option value="all">Semua Kategori</option>
    ${categories.map(category => `<option value="${category.id}">${category.icon} ${category.name}</option>`).join("")}
  `;
}

function renderCategoryCards() {
  categoryGrid.innerHTML = categories.map(category => `
    <article class="category-card">
      <div class="icon">${category.icon}</div>
      <h3>${category.name}</h3>
      <p>${category.description}</p>
    </article>
  `).join("");
}

function getFilteredTopics(forceAll = false) {
  const selectedCategory = forceAll ? "all" : categorySelect.value;
  const selectedLevel = forceAll ? "all" : levelSelect.value;

  const sourceCategories = selectedCategory === "all"
    ? categories
    : categories.filter(category => category.id === selectedCategory);

  let topicPool = [];

  sourceCategories.forEach(category => {
    category.topics.forEach(topic => {
      if (selectedLevel === "all" || topic.level === selectedLevel) {
        topicPool.push({
          ...topic,
          categoryName: category.name,
          categoryIcon: category.icon
        });
      }
    });
  });

  return topicPool;
}

function generateTopic(forceAll = false) {
  const topicPool = getFilteredTopics(forceAll);

  if (!topicPool.length) {
    topicText.textContent = "Belum ada topik untuk kombinasi kategori dan level ini.";
    topicCategory.textContent = "Kosong";
    topicLevel.textContent = "-";
    return;
  }

  const randomIndex = Math.floor(Math.random() * topicPool.length);
  const topic = topicPool[randomIndex];

  currentTopic = topic.text;
  topicText.textContent = topic.text;
  topicCategory.textContent = `${topic.categoryIcon} ${topic.categoryName}`;
  topicLevel.textContent = levelLabels[topic.level] || topic.level;
  copyStatus.textContent = "";
}

function copyTopic() {
  if (!currentTopic) {
    copyStatus.textContent = "Generate topik dulu sebelum disalin.";
    return;
  }

  navigator.clipboard.writeText(currentTopic)
    .then(() => {
      copyStatus.textContent = "Topik berhasil disalin.";
      setTimeout(() => copyStatus.textContent = "", 1800);
    })
    .catch(() => {
      copyStatus.textContent = "Gagal menyalin. Salin manual dari teks topik.";
    });
}

function resetTopic() {
  currentTopic = "";
  topicText.textContent = "Klik tombol Generate untuk mulai membuka obrolan.";
  topicCategory.textContent = "Kategori";
  topicLevel.textContent = "Level";
  copyStatus.textContent = "";
}

function updateTimerFromSelect() {
  timerSeconds = Number(timerSelect.value);
  remainingSeconds = timerSeconds;
  renderTimer();
}

function renderTimer() {
  const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, "0");
  const seconds = (remainingSeconds % 60).toString().padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

function startTimer() {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerDisplay.textContent = "Waktu Habis";
      return;
    }

    remainingSeconds -= 1;
    renderTimer();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  updateTimerFromSelect();
}

function bindEvents() {
  document.getElementById("generateBtn").addEventListener("click", () => generateTopic(false));
  document.getElementById("nextBtn").addEventListener("click", () => generateTopic(false));
  document.getElementById("randomBtn").addEventListener("click", () => generateTopic(true));
  document.getElementById("copyBtn").addEventListener("click", copyTopic);
  document.getElementById("resetBtn").addEventListener("click", resetTopic);

  timerSelect.addEventListener("change", updateTimerFromSelect);
  document.getElementById("startTimerBtn").addEventListener("click", startTimer);
  document.getElementById("pauseTimerBtn").addEventListener("click", pauseTimer);
  document.getElementById("resetTimerBtn").addEventListener("click", resetTimer);

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });
}

init();
