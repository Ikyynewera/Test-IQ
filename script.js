// Bintang Background
const starsContainer = document.getElementById("stars");
for (let i = 0; i < 80; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";
  star.style.animationDuration = (Math.random() * 3 + 2) + "s";
  starsContainer.appendChild(star);
}

let currentQuestion = 0;
let iqScore = 0;
let isLocked = false;
let currentTab = 'animal';

// --- DATA LENGKAP ---
const animalIQ = [
  { name: "Orangutan", iq: 95 }, { name: "Simpanse", iq: 90 }, { name: "Lumba-lumba", iq: 85 },
  { name: "Gorila", iq: 80 }, { name: "Gajah", iq: 75 }, { name: "Gurita", iq: 70 },
  { name: "Burung Gagak", iq: 68 }, { name: "Kakatua", iq: 62 }, { name: "Babi", iq: 58 },
  { name: "Anjing", iq: 52 }, { name: "Kucing", iq: 47 }, { name: "Kuda", iq: 43 },
  { name: "Serigala", iq: 40 }, { name: "Singa", iq: 34 }, { name: "Sapi", iq: 28 },
  { name: "Ayam", iq: 23 }, { name: "Ikan Hiu", iq: 20 }, { name: "Siput", iq: 5 }
];

const humanIQ = [
  { name: "Sangat Tinggi (Genius)", iq: "140+", desc: "Kapasitas intelektual luar biasa." },
  { name: "Tinggi (Superior)", iq: "120-139", desc: "Penalaran sangat baik." },
  { name: "Di Atas Rata-rata", iq: "110-119", desc: "Sedikit lebih tinggi dari umum." },
  { name: "Normal (Rata-rata)", iq: "90-109", desc: "Mayoritas populasi dunia." },
  { name: "Di Bawah Rata-rata", iq: "80-89", desc: "Kemampuan belajar cukup." },
  { name: "Batas Ambang", iq: "70-79", desc: "Butuh bantuan tugas kompleks." },
  { name: "Rendah", iq: "< 70", desc: "Dukungan khusus intelektual." }
];

const questions = [
  { q: "Soal 1: apakah ada sesuatu sebelum kejadian bigbang?", answers: ["A: ada", "B: tentu saja ada", "C: tidak ada bukti kuat", "D: hanya orang bodoh yang memikirkan itu"], correct: 2, plus: 10, minus: 5 },
  { q: "Soal 2: apa yang bener dari soal berikut ini\nJika kita ingin bundir apakah ada orang yang menolong kita?", answers: ["A: mungkin", "B: gak mungkin", "C: pasti ada karna orang Indonesia baik", "D: sholat dapat memperbaiki hidup mu"], correct: 3, plus: 9, minus: 4 },
  { q: "Soal 3: kenapa orang orang suka menindas yang lemah?", answers: ["A: karna enak", "B: karna di Indonesia peraturan gak berlaku", "C: sekolah mana itu", "D: bukan orang tapi setan"], correct: 1, plus: 7, minus: 3 },
  { q: "Soal 4: kenapa bumi berputar tapi kita tidak bisa merasakan nya?", answers: ["A: karna adanya gravitasi", "B: karna angin", "C: sungguh kuasa tuhan", "D: sholat 5 waktu"], correct: 0, plus: 12, minus: 6 },
  { q: "Soal 5: kenapa kita menyukai orang yang bahkan gak tau siapa di hatinya?", answers: ["A: Versi ideal di kepala", "B: Sensasi ketidakpastian", "C: Pengalaman masa lalu", "D: bukan lu yang dia mau"], correct: 3, plus: 11, minus: 7 },
  { q: "Soal 6: kapan planet mars ada cincinnya?", answers: ["A: kemarin", "B: abad ke 45", "C: 40-70 jta tahun lagi", "D: gak mungkin"], correct: 2, plus: 8, minus: 4 },
  { q: "Soal 7: kenapa orang bermaksiat padahal tau dosa?", answers: ["A: Nafsu", "B: Lalai", "C: Dopamine hit", "D: jangan urusin orang"], correct: 3, plus: 9, minus: 6 },
  { q: "Soal 8: kenapa cowo ingin mendapatkan nya padahal mustahil?", answers: ["A: Hal langka", "B: Membuktikan ego", "C: karna dia cantik", "D: lebih baik coba dulu"], correct: 3, plus: 10, minus: 6 },
  { q: "Soal 9: apa arti dari Islam secara bahasa?", answers: ["A: perang", "B: damai dan berserah diri", "C: kaya", "D: untuk Arab saja"], correct: 1, plus: 8, minus: 4 },
  { q: "Soal 10: apa yang paling utama setelah syahadat?", answers: ["A: tidur", "B: sholat lima waktu", "C: puasa tiap hari", "D: jadi terkenal"], correct: 1, plus: 9, minus: 4 },
  { q: "Soal 11: kenapa seseorang bisa kehilangan rasa cinta?", answers: ["A: cinta abadi", "B: perasaan bisa berubah oleh waktu", "C: jahat", "D: dunia tidak adil"], correct: 1, plus: 10, minus: 5 },
  { q: "Soal 12: apa yang paling penting dalam hubungan?", answers: ["A: komunikasi & percaya", "B: uang", "C: followers", "D: pamer"], correct: 0, plus: 11, minus: 6 },
  { q: "Soal 13: kenapa orang sering cemburu tanpa alasan?", answers: ["A: kurang percaya diri", "B: pasangan selingkuh", "C: cinta sakit", "D: bukti bodoh"], correct: 0, plus: 10, minus: 5 },
  { q: "Soal 14: apa tanda hubungan sehat?", answers: ["A: bertengkar terus", "B: menghargai & jujur", "C: satu harus nurut", "D: mengatur"], correct: 1, plus: 12, minus: 6 },
  { q: "Soal 15: kenapa bertahan di hubungan menyakitkan?", answers: ["A: takut sendiri", "B: menikmati sakit", "C: harus menderita", "D: tidak ada pilihan"], correct: 0, plus: 11, minus: 6 },
  { q: "Soal 16: kenapa langit biru di siang hari?", answers: ["A: pantulan laut", "B: hamburan cahaya di atmosfer", "C: awan biru", "D: mata rusak"], correct: 1, plus: 12, minus: 7 },
  { q: "Soal 17: penyebab utama gempa bumi?", answers: ["A: pohon tumbang", "B: lempeng tektonik", "C: hujan", "D: petir"], correct: 1, plus: 11, minus: 6 },
  { q: "Soal 18: kenapa manusia tak bisa hidup di angkasa tanpa alat?", answers: ["A: tak ada oksigen", "B: matahari dekat", "C: bintang terang", "D: tarikan bulan"], correct: 0, plus: 12, minus: 7 },
  { q: "Soal 19: penyebab pelangi?", answers: ["A: pembiasan cahaya", "B: awan warna", "C: hujan bawa warna", "D: cahaya bulan"], correct: 0, plus: 10, minus: 5 },
  { q: "Soal 20: fakta Black Hole?", answers: ["A: portal", "B: bercahaya", "C: gravitasi sangat kuat", "D: mitos"], correct: 2, plus: 13, minus: 8 },
  { q: "Soal 21: fluida non-Newtonian?", answers: ["A: viskositas tetap", "B: viskositas berubah sesuai gaya", "C: selalu padat", "D: tak punya massa"], correct: 1, plus: 14, minus: 7 },
  { q: "Soal 22: contoh shear thickening?", answers: ["A: air", "B: minyak", "C: oobleck", "D: alkohol"], correct: 2, plus: 15, minus: 8 },
  { q: "Soal 23: kenapa oobleck keras saat dipukul?", answers: ["A: jadi es", "B: molekul hilang", "C: partikel mengunci", "D: magnet"], correct: 2, plus: 16, minus: 9 },
  { q: "Soal 24: apa itu shear thinning?", answers: ["A: makin kental", "B: makin encer saat ditekan", "C: diam", "D: jadi gas"], correct: 1, plus: 15, minus: 8 },
  { q: "Soal 25: slime (viskoelastis)?", answers: ["A: elastis saja", "B: cair saja", "C: sifat cair/padat tergantung gaya", "D: tak berubah"], correct: 2, plus: 16, minus: 9 },
  { q: "Soal 26: 3x + 5 = 20, x?", answers: ["A: 3", "B: 4", "C: 5", "D: 6"], correct: 2, plus: 10, minus: 5 },
  { q: "Soal 27: 2(5 + 3) - 4?", answers: ["A: 12", "B: 16", "C: 20", "D: 24"], correct: 0, plus: 11, minus: 6 },
  { q: "Soal 28: Segitiga alas 10, tinggi 6. Luas?", answers: ["A: 16", "B: 30", "C: 60", "D: 120"], correct: 1, plus: 12, minus: 6 },
  { q: "Soal 29: 40% dari 250?", answers: ["A: 80", "B: 90", "C: 100", "D: 110"], correct: 2, plus: 12, minus: 7 },
  { q: "Soal 30: Angka dibagi 4 hasilnya 12?", answers: ["A: 36", "B: 40", "C: 44", "D: 48"], correct: 3, plus: 13, minus: 7 }
];

// --- LOGIKA TRANSISI ---
function animatePageShow(id) {
  const p = document.getElementById(id);
  p.style.display = "block";
  setTimeout(() => p.classList.add("page-active"), 20);
}
function animatePageHide(id, cb) {
  const p = document.getElementById(id);
  p.classList.remove("page-active");
  p.classList.add("page-exit");
  setTimeout(() => { p.style.display="none"; p.classList.remove("page-exit"); if(cb) cb(); }, 500);
}

// --- GAME FUNCTIONS ---
function startGame() { animatePageHide("homePage", () => { currentQuestion=0; iqScore=0; loadQuestion(); animatePageShow("quizPage"); }); }
function exitGame() { animatePageHide("quizPage", () => animatePageShow("homePage")); }

function loadQuestion() {
  isLocked = false;
  const q = questions[currentQuestion];
  document.getElementById("levelText").innerText = "Level " + (currentQuestion + 1);
  document.getElementById("questionText").innerText = q.q;
  const b = document.getElementById("answersBox");
  b.innerHTML = "";
  q.answers.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerText = ans;
    btn.onclick = () => { if(!isLocked) checkAnswer(i, btn); };
    b.appendChild(btn);
  });
  document.getElementById("iqText").innerText = "IQ: " + iqScore;
}

function checkAnswer(idx, btn) {
  isLocked = true;
  const q = questions[currentQuestion];
  if(idx === q.correct) { btn.classList.add("correct"); iqScore += q.plus; }
  else { btn.classList.add("wrong"); iqScore -= q.minus; }
  setTimeout(() => {
    currentQuestion++;
    if(currentQuestion < questions.length) loadQuestion();
    else alert("Tes Berakhir! IQ Anda: " + iqScore);
  }, 1000);
}

function switchTab(t) {
  currentTab = t;
  document.getElementById("tabAnimal").classList.toggle("active", t==='animal');
  document.getElementById("tabHuman").classList.toggle("active", t==='human');
  renderList(t === 'animal' ? animalIQ : humanIQ);
}

function renderList(data) {
  const l = document.getElementById("iqList");
  l.innerHTML = "";
  data.forEach(i => {
    const d = document.createElement("div");
    d.className = "animal-item";
    d.innerHTML = `<b>${i.name}</b> (${i.iq}) ${i.desc ? `<div style="font-size:11px;opacity:0.6">${i.desc}</div>`:''}`;
    l.appendChild(d);
  });
}

function openAnimalIQ() { animatePageHide("homePage", () => { animatePageShow("animalPage"); switchTab('animal'); }); }
function closeAnimalIQ() { animatePageHide("animalPage", () => animatePageShow("homePage")); }
function openSupport() { animatePageHide("homePage", () => animatePageShow("supportPage")); }
function closeSupport() { animatePageHide("supportPage", () => animatePageShow("homePage")); }
function donateNow() { window.location.href="https://saweria.co/Kyynewera"; }
function closeModal() { document.getElementById("modalBg").style.display="none"; }
