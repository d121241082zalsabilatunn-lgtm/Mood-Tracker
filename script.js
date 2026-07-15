// Database 30 Pertanyaan Harian
const dailyQuestions = [
    "Apa lagu yang paling menggambarkan suasana hatimu hari ini?",
    "Beri rating harimu dari 1–10. Kenapa?",
    "Kalau mood kamu hari ini adalah cuaca, cuacanya apa?",
    "Sebutkan satu emoji yang paling menggambarkan dirimu hari ini. Kenapa?",
    "Kalau hari ini punya judul film, judulnya apa?",
    "Kalau boleh coba satu makanan mahal gratis, kamu mau coba apa?",
    "Kalau hari ini kamu jadi makanan, kamu bakal jadi apa?",
    "Makanan apa yang selalu bisa memperbaiki mood kamu?",
    "Kalau cuma boleh makan satu menu seumur hidup, kamu pilih apa?",
    "Es krim rasa apa yang menggambarkan kepribadianmu?",
    "Kalau besok bisa liburan ke mana aja, kamu mau ke negara mana?",
    "Kalau punya tiket konser gratis, konser siapa yang mau kamu datangi?",
    "Kalau bisa punya satu superpower, kamu pilih apa?",
    "Kalau hidupmu jadi film Disney/Pixar, film apa yang paling mirip?",
    "Kalau bisa ngobrol dengan tokoh terkenal selama 10 menit, siapa?",
    "Apa satu hal yang kamu syukuri hari ini?",
    "Apa yang paling membuatmu tersenyum minggu ini?",
    "Apa satu hal kecil yang membuat harimu lebih baik hari ini?",
    "Apa hal yang sedang kamu nantikan minggu ini?",
    "Apa pencapaian kecil yang paling kamu banggakan akhir-akhir ini?",
    "Morning person atau night owl?",
    "Pantai atau gunung?",
    "Kopi atau teh?",
    "Nonton film atau baca buku?",
    "Traveling sendiri atau bareng teman?",
    "Kalau kamu jadi karakter kartun sehari, kamu mau jadi siapa?",
    "Kalau hidupmu punya soundtrack, lagu apa yang langsung kepikiran?",
    "Kalau hari ini kamu menang undian Rp100 juta, hal pertama yang kamu lakukan apa?",
    "Kalau bisa tukar hidup dengan siapa pun selama sehari, kamu pilih siapa?",
    "Satu kata yang ingin kamu jadikan 'tema' untuk hari ini apa? Kenapa?"
];

let userName = "";
let selectedMood = "";
let selectedEmoji = "";
let moodDescription = "";
let currentQuestion = "";
let factReason = "";

const screens = document.querySelectorAll('.screen');

// Fungsi Navigasi Halaman (Didaftarkan ke window agar bisa diakses oleh onclick di HTML)
window.showScreen = function(screenId) {
    screens.forEach(screen => {
        screen.classList.remove('active');
        if (screen.id === screenId) {
            screen.classList.add('active');
        }
    });
}

// Navigasi Welcome -> Confirm
document.getElementById('start-btn').addEventListener('click', () => {
    showScreen('screen-confirm');
});

// Konfirmasi YES / NO
document.getElementById('btn-yes').addEventListener('click', () => {
    const nameInput = document.getElementById('user-name').value.trim();
    if (nameInput === "") {
        alert("Please enter your name first! 😊");
        return;
    }
    userName = nameInput;
    showScreen('screen-mood');
});

document.getElementById('btn-no').addEventListener('click', () => {
    alert("No worries! Come back whenever you're ready.");
    document.getElementById('user-name').value = "";
    showScreen('screen-welcome');
});

// Memilih Emoji Mood
const moodCards = document.querySelectorAll('.mood-card');
moodCards.forEach(card => {
    card.addEventListener('click', () => {
        moodCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedMood = card.getAttribute('data-mood');
        selectedEmoji = card.querySelector('.emoji').textContent;
    });
});

// Mood -> Check-In (Mengambil pertanyaan harian secara dinamis berdasarkan tanggal)
document.getElementById('next-to-checkin').addEventListener('click', () => {
    if (!selectedMood) {
        alert("Please select how you are feeling first! 😊");
        return;
    }
    moodDescription = document.getElementById('mood-desc').value.trim();
    
    // Logika mengambil indeks pertanyaan berdasarkan tanggal hari ini (1 s.d 31)
    // Menggunakan modulus (%) 30 agar aman jika ada tanggal 31
    const todayDate = new Date().getDate();
    const questionIndex = (todayDate - 1) % dailyQuestions.length; 
    currentQuestion = dailyQuestions[questionIndex];
    
    document.getElementById('daily-fact').innerText = currentQuestion;

    showScreen('screen-checkin');
});

// Simpan Data & Masuk ke Halaman Thank You
document.getElementById('submit-all').addEventListener('click', () => {
    factReason = document.getElementById('fact-reason').value.trim();
    if (factReason === "") {
        alert("Please share your thoughts or answer the question first! 😊");
        return;
    }

    const timestamp = new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });

    // Menyimpan data harian ke localStorage
    const todayCheckIn = {
        name: userName,
        mood: selectedMood,
        emoji: selectedEmoji,
        moodDescription: moodDescription || "No notes",
        question: currentQuestion,
        answer: factReason,
        time: timestamp
    };

    let history = JSON.parse(localStorage.getItem('userCheckInHistory')) || [];
    history.push(todayCheckIn);
    localStorage.setItem('userCheckInHistory', JSON.stringify(history));

    // Menampilkan hasil ringkasan ke layar terakhir
    document.getElementById('thank-you-title').innerText = `Thank You, ${userName}! 🎉`;
    document.getElementById('summary-name').innerText = userName;
    document.getElementById('summary-mood').innerText = `${selectedEmoji} ${selectedMood}`;
    document.getElementById('summary-note').innerText = moodDescription || "-";
    document.getElementById('summary-question').innerText = currentQuestion;
    document.getElementById('summary-fact').innerText = factReason;

    showScreen('screen-thankyou');
});

// Reset Form saat kembali ke depan (Back to Front)
document.getElementById('restart-btn').addEventListener('click', () => {
    document.getElementById('user-name').value = "";
    document.getElementById('mood-desc').value = "";
    document.getElementById('fact-reason').value = "";
    moodCards.forEach(c => c.classList.remove('selected'));
    
    userName = "";
    selectedMood = "";
    selectedEmoji = "";
    moodDescription = "";
    currentQuestion = "";
    factReason = "";

    showScreen('screen-welcome');
});